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
    return <main className="mb-page">
        <Link className="mb-back" to={editing?"/dashboard":"/doctor/"+doctor.id}>← {editing?"My appointments":"Doctor profile"}</Link>
        <div className="mb-page-head"><h1>{editing?"Reschedule appointment":"Book an appointment"}</h1><p>Choose an available date and time for your consultation.</p></div>
        <div className="mb-columns">
            <form className="mb-panel mb-stack" onSubmit={e=>{e.preventDefault();setError("");setReview(true);}}>
                <h2>Appointment details</h2>
                <div className="mb-form-grid"><label className="mb-field">Patient name<input value={user.name} readOnly/></label><label className="mb-field">Email address<input value={user.email} readOnly/></label></div>
                <label className="mb-field">Appointment date<select value={date} onChange={e=>{setDate(e.target.value);setSlot("");}} required><option value="">Select a date</option>{dates.map(d=><option value={d.value} key={d.value}>{d.label}</option>)}</select></label>
                <label className="mb-field">Time slot<select value={slot} onChange={e=>setSlot(e.target.value)} required disabled={!date}><option value="">Select a time</option>{doctor.timeSlots.map(t=><option key={t}>{t}</option>)}</select></label>
                {error&&<p className="mb-error" role="alert">{error}</p>}
                <p className="mb-note">This is a simulated booking saved in your browser. Do not enter real medical or personal information. No payment or hospital reservation is made.</p>
                <button className="mb-btn" disabled={!date||!slot}>Review {editing?"changes":"appointment"} →</button>
            </form>
            <aside className="mb-panel mb-stack"><h2>Visit summary</h2><div className="mb-profile-head"><DoctorImage doctor={doctor} className="mb-small-photo"/><div><h3>{doctor.name}</h3><p className="mb-blue">{doctor.specialization}</p><p>{doctor.hospital}</p></div></div><dl className="mb-detail-list"><div><dt>Consultation fee</dt><dd>₹{doctor.consultationFee}</dd></div><div><dt>Experience</dt><dd>{doctor.experience}</dd></div></dl><h3>Selected appointment</h3><p>{date?formatDate(date):"Choose a date"}<br/>{slot||"Choose a time slot"}</p><p className="mb-note">Available times shown are sample schedule data.</p></aside>
        </div>
        {review&&<div className="mb-modal-backdrop" onClick={()=>setReview(false)}><section className="mb-panel mb-modal" role="dialog" aria-modal="true" aria-labelledby="review-title" onClick={e=>e.stopPropagation()}><h2 id="review-title">Confirm {editing?"rescheduling":"appointment"}</h2><p>{doctor.name}<br/>{formatDate(date)}<br/>{slot}</p><p className="mb-note">This will save the appointment locally in your demo account.</p><div className="mb-actions"><button className="mb-btn mb-outline" autoFocus onClick={()=>setReview(false)}>Go back</button><button className="mb-btn" onClick={confirm}>Confirm</button></div></section></div>}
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
