import { Link } from "react-router-dom";
import HeroImage from "../assets/med3.svg";
export default function About() {
    return <main className="mb-page mb-stack">
        <div className="mb-panel mb-profile-head"><div className="mb-grow mb-stack"><span className="mb-eyebrow">ABOUT MEDIBOOK</span><div className="mb-page-head"><h1>Healthcare appointments, simplified.</h1><p>One place to explore doctors, compare specialties and organize your visits.</p></div><div><Link className="mb-btn" to="/doctors">Find a doctor →</Link></div></div><img src={HeroImage} alt="Healthcare illustration" style={{width:"min(34%, 260px)",minWidth:100}}/></div>
        <section className="mb-panel mb-stack"><h2>What we do</h2><p>MediBook brings doctor profiles, specialties and appointment planning together in one easy-to-use place. Explore the directory, compare consultation options and keep track of your appointments through your account.</p></section>
        <section className="mb-three">{[["01","Find a specialist","Explore doctors by name, department, experience and consultation fee."],["02","Choose a time","Browse consultation dates and choose a convenient time."],["03","Manage your visits","Review, reschedule or cancel saved appointments in your patient portal."]].map(([n,h,p])=><article className="mb-panel mb-stack" key={n}><span className="mb-eyebrow">{n}</span><h2>{h}</h2><p>{p}</p></article>)}</section>
        <section className="mb-panel mb-split"><div><h2>Need help?</h2><p>Learn how the platform works.</p></div><Link className="mb-btn mb-outline" to="/contact">Contact us</Link></section>
    </main>;
}
