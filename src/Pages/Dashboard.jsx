import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { listAppointments, changeAppointment, formatDate } from "../services/patientStore";
import Data from "../data/doctors.json";
import DoctorImage from "../components/DoctorImage";

export default function Dashboard() {
    const { user } = useAuth();
    const [rows, setRows] = useState(() => listAppointments(user.id));
    const [filter, setFilter] = useState("All");
    const [message, setMessage] = useState(null);
    const [error, setError] = useState("");
    const [pending, setPending] = useState(null);
    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(() => setMessage(null), 4000);
        return () => clearTimeout(timer);
    }, [message]);

    function changeFilter(tab) {
        if (tab !== filter) {
            setFilter(tab);
            setMessage(null);
            setError("");
        }
    }

    function confirmAction() {
        try {
            changeAppointment(user.id, pending.id, pending.action);
            setRows(listAppointments(user.id));
            setMessage({ text: pending.action === "cancel" ? "Appointment cancelled." : "Appointment hidden from All.", cancelled: pending.action === "cancel" });
            setError(""); setPending(null);
        } catch(e) { setMessage(null); setError(e.message); setPending(null); }
    }
    const upcoming = rows.filter(a => a.status === "Confirmed" && new Date(a.date+"T23:59:59") >= new Date()).length;
    const visible = rows.filter(a => filter === "All" ? !a.hiddenFromAll : a.status === filter).sort((a,b) => a.date.localeCompare(b.date));
    return <main className="mb-page">
        <div className="mb-page-head mb-split"><div><span className="mb-eyebrow">PATIENT PORTAL</span><h1>Hello, {user.name}</h1><p>Manage your appointments in one place.</p></div><Link className="mb-btn mb-booking-btn" to="/doctors">+ Book appointment</Link></div>
        <div className="mb-stat-grid">{[["Total appointments",rows.length],["Upcoming",upcoming],["Cancelled",rows.filter(a=>a.status==="Cancelled").length]].map(([label,value])=><div className="mb-panel mb-stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        <section className="mb-panel mb-stack">
            <div className="mb-split"><h2>My appointments</h2><div className="mb-tabs" aria-label="Filter appointments">{["All","Confirmed","Cancelled"].map(t=><button key={t} type="button" aria-pressed={filter===t} className={filter===t?"active":""} onClick={()=>changeFilter(t)}>{t}</button>)}</div></div>
            {message && <p className={message.cancelled ? "mb-cancelled-notice" : "mb-success"} role="status">{message.text}</p>}{error && <p className="mb-error" role="alert">{error}</p>}
            {visible.length === 0 ? <div className="mb-empty"><h3>{filter === "Cancelled" ? "No cancelled appointments" : filter === "Confirmed" ? "No confirmed appointments" : "No appointments to show"}</h3><p>{filter === "Cancelled" ? "Cancelled appointments will appear here." : filter === "All" && rows.some(a => a.hiddenFromAll) ? "You can find your hidden appointments under Cancelled." : "Find a specialist and choose a convenient time."}</p><Link className="mb-btn mb-outline" to="/doctors">Explore doctors</Link></div> :
                visible.map(a=>{ const d=Data.find(x=>x.id===a.doctorId); const past=new Date(a.date+"T23:59:59")<new Date(); return <article className="mb-appointment-row" key={a.id}>
                    <DoctorImage key={a.doctorId} doctor={d || {}} className="mb-small-photo"/>
                    <div className="mb-grow"><h3>{d?.name || "Doctor unavailable"}</h3><p>{d?.specialization} · {d?.hospital}</p><p>{formatDate(a.date)} · {a.slot}</p></div>
                    <div className="mb-stack mb-row-actions"><span className={"mb-status "+(a.status==="Cancelled"?"cancelled":"")}>{a.status==="Confirmed"&&past?"Past appointment":a.status}</span>
                        <div className="mb-actions">{a.status==="Confirmed"&&!past&&d&&<Link className="mb-btn mb-outline" to={"/book/"+a.doctorId+"?edit="+encodeURIComponent(a.id)}>Reschedule</Link>}
                        {a.status==="Confirmed"&&!past&&<button className="mb-btn mb-outline" onClick={()=>setPending({id:a.id,action:"cancel"})}>Cancel</button>}
                        {filter==="All"&&a.status==="Cancelled"&&!a.hiddenFromAll&&<button className="mb-btn mb-outline" onClick={()=>setPending({id:a.id,action:"archive"})}>Remove from All</button>}
                        {filter==="Cancelled"&&a.hiddenFromAll&&<span className="mb-note">Hidden from All</span>}</div>
                    </div></article>;})}
            <p className="mb-note">Local appointments · No hospital reservation.</p>
        </section>
        {pending && <div className="mb-modal-backdrop" onClick={()=>setPending(null)}><section className="mb-panel mb-modal" role="dialog" aria-modal="true" aria-labelledby="confirm-action" onClick={e=>e.stopPropagation()}><h2 id="confirm-action">{pending.action==="cancel"?"Cancel appointment?":"Remove from All?"}</h2><p>{pending.action==="cancel"?"The selected slot will be available again on this device.":"This will hide the appointment from All. You can still find it under Cancelled, and your appointment totals will stay unchanged."}</p><div className="mb-actions"><button className="mb-btn mb-outline" autoFocus onClick={()=>setPending(null)}>Keep appointment</button><button className="mb-btn" onClick={confirmAction}>Confirm</button></div></section></div>}
    </main>;
}
