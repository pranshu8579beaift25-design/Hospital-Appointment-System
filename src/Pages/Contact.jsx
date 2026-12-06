import { useState } from "react";
import { Link } from "react-router-dom";
export default function Contact() {
    const [sent,setSent]=useState(false);
    const [error,setError]=useState("");
    function submit(e) {
        e.preventDefault();
        try {
            const form=new FormData(e.currentTarget);
            const subject=String(form.get("subject")||"").trim();
            const message=String(form.get("message")||"").trim();
            if(!subject||!message){setError("Enter a subject and message.");return;}
            sessionStorage.setItem("medibook.contact.preview",JSON.stringify({subject,message,createdAt:Date.now()}));
            e.currentTarget.reset();setSent(true);setError("");
        } catch {setError("Unable to save the request in this browser.");}
    }
    return <main className="mb-page">
        <div className="mb-page-head"><span className="mb-eyebrow">SUPPORT</span><h1>How can we help?</h1><p>Find assistance with the MediBook patient portal.</p></div>
        <div className="mb-columns">
            <form className="mb-panel mb-stack" onSubmit={submit}><h2>Send us a message</h2><label className="mb-field">Subject<input name="subject" required maxLength={100} placeholder="Appointment question"/></label><label className="mb-field">Message<textarea name="message" rows="5" required maxLength={1000} placeholder="Tell us about your experience using the demo"/></label><p className="mb-note">Use fictional details only. Messages are saved in this tab for demonstration and are not sent to a support team.</p>{sent&&<p className="mb-success" role="status">Your demo request has been saved in this tab. No message was sent.</p>}{error&&<p className="mb-error" role="alert">{error}</p>}<button className="mb-btn">Save request</button></form>
            <aside className="mb-panel mb-stack"><h2>Quick help</h2>{[["How do I book?","Choose a doctor and sign in to select a date and time."],["Can I reschedule?","Open My Appointments and select Reschedule."],["Where is my data?","Demo accounts and appointments are stored in your current browser."]].map(([q,a])=><div key={q}><h3>{q}</h3><p>{a}</p></div>)}<Link className="mb-btn mb-outline" to="/doctors">Explore doctors</Link></aside>
        </div>
    </main>;
}
