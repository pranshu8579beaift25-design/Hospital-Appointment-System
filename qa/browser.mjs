import assert from "node:assert/strict";
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const base="http://127.0.0.1:4173";
const doctors=JSON.parse(readFileSync(new URL("../src/data/doctors.json",import.meta.url)));
const browser=await chromium.launch({channel:"chrome",headless:true});
const context=await browser.newContext({viewport:{width:1280,height:900}});
const page=await context.newPage();
page.setDefaultTimeout(12000);
const errors=[],failures=[];
page.on("pageerror",error=>errors.push(error.message));
// External portrait availability is outside this project. Verify fallback behavior
// deterministically and check all bundled portraits separately.
await context.route("**/*",route=>route.request().url().startsWith(base)?route.continue():route.abort());
async function go(path,selector){await page.goto(base+path,{waitUntil:"domcontentloaded"});await page.locator(selector).first().waitFor();}
async function check(name,fn){try{await fn();console.log("PASS",name)}catch(e){failures.push(name+": "+e.message);console.error("FAIL",name,e.message)}}
async function visible(text){await page.getByText(text,{exact:true}).first().waitFor();}
try{
await check("home, directory, search, sort, specialty, reset and pagination",async()=>{
  await go("/",".doctor-card");assert.equal(await page.locator(".doctor-card").count(),6);
  await page.getByRole("link",{name:"View All Doctors"}).click();
  await page.locator(".doctor-card").first().waitFor();
  assert.equal(await page.locator(".doctor-card").count(),9);
  await page.getByRole("button",{name:"Next",exact:true}).click();await visible("Page 2 of 6");
  await page.getByRole("button",{name:"Previous",exact:true}).click();await visible("Page 1 of 6");
  await page.getByLabel("Search doctors",{exact:true}).last().fill(doctors[0].name);
  await page.locator(".doctor-card").first().waitFor();
  assert.equal(await page.locator(".doctor-card").count(),1);
  await page.getByRole("button",{name:"Reset",exact:true}).click();
  await page.getByLabel("Specialty",{exact:true}).selectOption("Cardiologist");
  assert.equal(await page.locator(".doctor-card").count(),8);
  await page.getByLabel("Sort by").selectOption("fee");
  const fees=await page.locator(".doctor-card .doctor-info > div:last-child strong").allTextContents();
  assert.deepEqual(fees.map(x=>Number(x.replace(/\D/g,""))),fees.map(x=>Number(x.replace(/\D/g,""))).sort((a,b)=>a-b));
  await page.getByLabel("Search doctors",{exact:true}).last().fill("zz-no-doctor");await visible("No doctors found");
  await page.getByRole("button",{name:"Reset",exact:true}).click();
  assert.equal(await page.locator(".doctor-card").count(),9);
});
await check("all 7 department routes",async()=>{
  await go("/departments",".mb-department-card");
  assert.equal(await page.locator(".mb-department-card").count(),7);
  for(const specialty of new Set(doctors.map(d=>d.specialization))){
    await go("/departments/"+encodeURIComponent(specialty),".doctor-card");
    assert.equal(await page.locator(".doctor-card").count(),doctors.filter(d=>d.specialization===specialty).length);
  }
});
await check("all 50 doctor profiles and bundled portraits",async()=>{
  for(const d of doctors){
    await go("/doctor/"+d.id,".dp-overview");
    assert.equal(await page.locator(".dp-identity h1").textContent(),d.name);
    assert.ok(await page.getByRole("link",{name:/Book Appointment/}).isVisible());
    if(d.image.startsWith("/")){
      await page.waitForFunction(()=>{const i=document.querySelector(".dp-portrait");return i?.tagName==="IMG"&&i.complete&&i.naturalWidth>0;});
    }else await page.locator(".dp-portrait.mb-portrait-fallback").waitFor();
  }
});
await check("not-found routes, protected dashboard and account",async()=>{
  await go("/not-a-real-page","h1");await visible("Page not found");
  await go("/doctor/999","h1");await visible("Doctor not found");
  await go("/book/999","h1");await visible("Doctor not found");
  await go("/departments/invalid","h1");await visible("Department not found");
  await go("/dashboard",".mb-auth-form");assert.ok(page.url().includes("/login"));
  await go("/account",".mb-auth-form");assert.ok(page.url().includes("/login"));
});
await check("logged-out booking, signup, preserved slot and confirmation",async()=>{
  await go("/book/"+doctors[0].id,".mb-slot");
  const slot=page.locator(".mb-slot").first();assert.ok(await slot.isDisabled());
  await page.getByLabel("Appointment date").selectOption({index:1});
  await slot.click();const chosen=await slot.textContent();
  await page.getByRole("button",{name:/Review appointment/}).click();await visible("Review appointment");
  await page.getByRole("button",{name:"Create an account"}).click();
  await page.locator(".mb-auth-form").waitFor();
  await page.getByLabel("Full name").fill("QA Test Patient");
  await page.getByLabel("Email address").fill("qa@example.test");
  await page.locator('input[name="password"]').fill("QA-test-8492");
  await page.getByLabel("Confirm password").fill("not-matching");
  await page.getByRole("button",{name:"Create account",exact:true}).click();await visible("Passwords do not match.");
  await page.getByLabel("Confirm password").fill("QA-test-8492");
  await page.getByRole("button",{name:"Show password",exact:true}).click();assert.equal(await page.locator('input[name="password"]').getAttribute("type"),"text");
  await page.getByRole("button",{name:"Create account",exact:true}).click();
  await page.getByRole("button",{name:/Confirm appointment/}).waitFor();
  assert.ok((await page.locator(".mb-service-summary").first().textContent()).includes(chosen));
  assert.equal(await page.getByLabel("Patient name").inputValue(),"QA Test Patient");
  await page.getByRole("button",{name:/Confirm appointment/}).click();await visible("Appointment saved!");
  assert.ok((await page.locator(".mb-success-details").textContent()).includes(chosen));
  await page.getByRole("link",{name:"View my appointments"}).click();await page.locator(".mb-appointment-row").waitFor();
  assert.equal(await page.locator(".mb-appointment-row").count(),1);
});
await check("reschedule, cancellation, filters and removal",async()=>{
  await go("/dashboard",".mb-appointment-row");
  await page.getByRole("link",{name:"Reschedule"}).click();
  await page.getByLabel("Appointment date").selectOption({index:2});
  await page.locator(".mb-slot:not(:disabled)").first().click();
  await page.getByRole("button",{name:/Review changes/}).click();
  await page.getByRole("button",{name:/Confirm changes/}).click();await visible("Appointment saved!");
  await page.getByRole("link",{name:"View my appointments"}).click();
  await page.getByRole("button",{name:"Cancel",exact:true}).click();
  await page.getByRole("button",{name:"Keep appointment"}).click();
  await page.getByRole("button",{name:"Cancel",exact:true}).click();
  await page.getByRole("button",{name:"Confirm",exact:true}).click();
  await page.getByRole("button",{name:"Cancelled",exact:true}).click();await page.locator(".mb-appointment-row").waitFor();
  await page.getByRole("button",{name:"Remove",exact:true}).click();
  await page.getByRole("button",{name:"Confirm",exact:true}).click();await visible("No appointments here yet");
});
await check("contact, about and support draft",async()=>{
  await go("/about","h1");await visible("What we do");
  await go("/contact","textarea");
  await page.getByLabel("Subject").fill("QA test");await page.getByLabel("Message").fill("Test draft only.");
  await page.getByRole("button",{name:"Save request"}).click();await visible("Draft saved on this device. Not sent.");
  assert.ok(await page.evaluate(()=>sessionStorage.getItem("medibook.contact.preview")));
});
await check("account, logout, wrong password and remembered login",async()=>{
  await go("/account",".mb-profile-head");assert.ok((await page.locator(".mb-profile-head").textContent()).includes("qa@example.test"));
  await page.getByRole("button",{name:"Sign out",exact:true}).click();await page.locator(".hero").waitFor();
  await go("/login",".mb-auth-form");
  await page.getByLabel("Email address").fill("qa@example.test");await page.locator('input[name="password"]').fill("wrong");
  await page.getByRole("button",{name:"Sign in",exact:true}).click();await visible("Incorrect email or password. Try again.");
  await page.locator('input[name="password"]').fill("QA-test-8492");
  await page.getByLabel("Keep me signed in on this device").check();
  await page.getByRole("button",{name:"Sign in",exact:true}).click();await page.locator(".mb-stat-grid").waitFor();
  await page.reload();await page.locator(".mb-stat-grid").waitFor();
});
await check("mobile, tablet and desktop horizontal overflow",async()=>{
  for(const width of [320,375,768,1280]){
    await page.setViewportSize({width,height:850});
    for(const [path,selector] of [["/",".hero"],["/doctors",".doctor-card"],["/departments",".mb-department-card"],["/doctor/"+doctors[0].id,".dp-overview"],["/book/"+doctors[0].id,".mb-slot"],["/dashboard",".mb-stat-grid"],["/account",".mb-profile-head"],["/contact","textarea"],["/about","h1"]]){
      await go(path,selector);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+"px "+path+" overflows");
    }
  }
});
}finally{await browser.close()}
assert.deepEqual(errors,[],"Uncaught browser exceptions");
assert.deepEqual(failures,[],"Browser QA failures");
