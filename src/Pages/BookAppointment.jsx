import { useState } from "react";
import { useParams, useNavigate, useSearchParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { availableDates, formatDate, listAppointments, saveAppointment } from "../services/patientStore";
import Data from "../data/doctors.json";
import DoctorImage from "../components/DoctorImage";

function BookingForm({ doctor, record, editing }) {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [date,setDate] = useState(record?.date || "");
    const [slot,setSlot] = useState(record?.slot || "");
    const [review,setReview] = useState(false);
    const [error,setError] = useState("");
    const dates = availableDates(doctor);
    function confirm() {
        try { saveAppointment(user.id,doctor,date,slot,record?.id || null); navigate("/dashboard"); }
        catch(e) {setError(e.message);setReview(false);}
    }
    if (editing && !record) return <main className="mb-page"><div className="mb-panel mb-stack"><h1>Appointment unavailable</h1><p>This appointment cannot be edited.</p><Link className="mb-btn" to="/dashboard">My appointments</Link></div></main>;
    return <main className="mb-page mb-service-page">
        <nav className="mb-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><Link to={editing?"/dashboard":"/doctor/"+doctor.id}>{editing?"My appointments":"Doctor profile"}</Link><span aria-hidden="true">/</span><span aria-current="page">{editing?"Reschedule":"Booking"}</span></nav>
        <div className="mb-page-head mb-service-head"><span className="mb-eyebrow">APPOINTMENTS</span><h1>{editing?"Reschedule appointment":"Book an appointment"}</h1><p>Choose a date and time for your consultation.</p></div>
        <div className="mb-service-grid">
            <form className="mb-panel mb-service-panel" onSubmit={e=>{e.preventDefault();setError("");setReview(true);}}>
                <h2>Appointment details</h2>
                <div className="mb-service-block mb-stack">
                    <h3>Patient information</h3>
                    <div className="mb-form-grid"><label className="mb-field">Patient name<input value={user.name} readOnly/></label><label className="mb-field">Email address<input value={user.email} readOnly/></label></div>
                </div>
                <div className="mb-service-block mb-stack">
                    <h3>Appointment schedule</h3>
                    <label className="mb-field">Appointment date<select value={date} onChange={e=>{setDate(e.target.value);setSlot("");}} required><option value="">Select a date</option>{dates.map(d=><option value={d.value} key={d.value}>{d.label}</option>)}</select></label>
                    <label className="mb-field">Time slot<select value={slot} onChange={e=>setSlot(e.target.value)} required disabled={!date}><option value="">Select a time</option>{doctor.timeSlots.map(t=><option key={t}>{t}</option>)}</select></label>
                </div>
                {error&&<p className="mb-error" role="alert">{error}</p>}
                <div className="mb-service-action"><button className="mb-btn" disabled={!date||!slot}>Review {editing?"changes":"appointment"} →</button></div>
            </form>
            <aside className="mb-panel mb-service-panel">
                <h2>Visit summary</h2>
                <div className="mb-service-block">
                    <div className="mb-profile-head mb-service-doctor"><DoctorImage doctor={doctor} className="mb-small-photo"/><div className="mb-grow"><h3>{doctor.name}</h3><p className="mb-blue">{doctor.specialization}</p><p>{doctor.hospital}</p></div></div>
                    <dl className="mb-detail-list"><div><dt>Consultation fee</dt><dd>₹{Number(doctor.consultationFee).toLocaleString("en-IN")}</dd></div><div><dt>Experience</dt><dd>{doctor.experience}</dd></div></dl>
                </div>
                <div className="mb-service-block">
                    <h3>Selected appointment</h3>
                    <dl className="mb-service-summary" aria-live="polite"><div><dt>Date</dt><dd>{date?formatDate(date):"Not selected"}</dd></div><div><dt>Time</dt><dd>{slot||"Not selected"}</dd></div></dl>
                </div>
                <div className="mb-service-action"><Link className="mb-btn mb-outline" to={"/doctor/"+doctor.id}>View doctor profile</Link></div>
            </aside>
        </div>
        <p className="mb-note mb-service-note">Appointments are saved on this device only; no hospital reservation or payment is made.</p>
        {review&&<div className="mb-modal-backdrop" onClick={()=>setReview(false)}><section className="mb-panel mb-modal" role="dialog" aria-modal="true" aria-labelledby="review-title" onClick={e=>e.stopPropagation()}><h2 id="review-title">Confirm {editing?"rescheduling":"appointment"}</h2><p>{doctor.name}<br/>{formatDate(date)}<br/>{slot}</p><p className="mb-note">This will save the appointment on your device; no hospital reservation will be made.</p><div className="mb-actions"><button className="mb-btn mb-outline" autoFocus onClick={()=>setReview(false)}>Go back</button><button className="mb-btn" onClick={confirm}>Confirm</button></div></section></div>}
    </main>;
}
export default function BookAppointment() {
    const { id }=useParams();
    const { user }=useAuth();
    const [params]=useSearchParams();
    const editId=params.get("edit");
    const doctor=Data.find(d=>d.id===Number(id));
    if (!doctor) return <main className="mb-page"><div className="mb-panel mb-stack"><h1>Doctor not found</h1><Link className="mb-btn" to="/doctors">Explore doctors</Link></div></main>;
    const record=editId?listAppointments(user.id).find(a=>a.id===editId&&a.doctorId===doctor.id&&a.status==="Confirmed"):null;
    return <BookingForm key={id+":"+editId} doctor={doctor} record={record} editing={Boolean(editId)}/>;
}
