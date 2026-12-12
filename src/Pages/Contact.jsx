import { useState } from "react";
import { Link } from "react-router-dom";
const questions = [
    ["How do I book?", "Choose a doctor, select a date and time, review your appointment, and then sign in to confirm."],
    ["Can I reschedule?", "Open My Appointments and select Reschedule."],
    ["Can I cancel an appointment?", "Open My Appointments and choose Cancel."]
];
export default function Contact() {
    const [sent,setSent]=useState(false);
    const [error,setError]=useState("");
    function submit(e) {
        e.preventDefault();
        setSent(false);
        try {
            const form=new FormData(e.currentTarget);
            const subject=String(form.get("subject")||"").trim();
            const message=String(form.get("message")||"").trim();
            if(!subject||!message){setError("Enter a subject and message.");return;}
            sessionStorage.setItem("medibook.contact.preview",JSON.stringify({subject,message,createdAt:Date.now()}));
            e.currentTarget.reset();setSent(true);setError("");
        } catch {setError("Unable to save your draft.");}
    }
    return <main className="mb-page mb-service-page">
        <nav className="mb-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact</span></nav>
        <div className="mb-page-head mb-service-head"><span className="mb-eyebrow">SUPPORT</span><h1>How can we help?</h1><p>Find assistance with the MediBook patient portal.</p></div>
        <div className="mb-service-grid">
            <form className="mb-panel mb-service-panel" onSubmit={submit} onChange={()=>{if(sent)setSent(false);if(error)setError("");}}>
                <h2>Write a support request</h2>
                <div className="mb-service-block mb-stack"><label className="mb-field">Subject<input name="subject" required maxLength={100} placeholder="Appointment question"/></label><label className="mb-field">Message<textarea name="message" rows="5" required maxLength={1000} placeholder="How can we help?"/></label></div>
                {sent&&<p className="mb-success" role="status">Draft saved on this device. Not sent.</p>}{error&&<p className="mb-error" role="alert">{error}</p>}
                <div className="mb-service-action"><button className="mb-btn">Save request</button></div>
            </form>
            <aside className="mb-panel mb-service-panel"><h2>Quick help</h2>{questions.map(([q,a])=><div className="mb-service-block" key={q}><h3>{q}</h3><p>{a}</p></div>)}<div className="mb-service-action"><Link className="mb-btn mb-outline" to="/doctors">Explore doctors</Link></div></aside>
        </div>
        <p className="mb-note mb-service-note">Local drafts only · Not sent. Avoid personal or medical details.</p>
    </main>;
}
