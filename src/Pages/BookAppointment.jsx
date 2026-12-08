import { useState } from "react";
import { useParams, useNavigate, useSearchParams, useLocation, Navigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { availableDates, bookedTimeSlots, formatDate, isPastAppointment, listAppointments, saveAppointment } from "../services/patientStore";
import Data from "../data/doctors.json";
import DoctorImage from "../components/DoctorImage";

function BookingForm({ doctor, record, editing, initialDate, initialSlot, initialReview }) {
    const { user } = useAuth();
    const navigate = useNavigate();
    const dates = availableDates(doctor);
    const [date,setDate] = useState(() => dates.some(d=>d.value===initialDate)?initialDate:"");
    const [slot,setSlot] = useState(() => dates.some(d=>d.value===initialDate)&&doctor.timeSlots.includes(initialSlot)?initialSlot:"");
    const [review,setReview] = useState(initialReview);
    const [error,setError] = useState("");
    const occupied = new Set(date?bookedTimeSlots(doctor.id,date,record?.id):[]);
    const valid = dates.some(d=>d.value===date)&&doctor.timeSlots.includes(slot)&&!occupied.has(slot);
    const reviewing = review&&valid;
    function chooseDate(value) { setDate(value);setSlot("");setReview(false);setError(""); }
    function chooseSlot(value) { setSlot(value);setReview(false);setError(""); }
    function continueWithAccount(path) {
        if (!valid) {setError("Choose an available date and time.");return;}
        const params = new URLSearchParams({date,slot,review:"1"});
        navigate(path,{state:{from:"/book/"+doctor.id+"?"+params.toString()}});
    }
    function confirm() {
        if (!user) {continueWithAccount("/login");return;}
        if (!valid) {setError("Choose an available date and time.");setReview(false);return;}
        try {
            const saved=saveAppointment(user.id,doctor,date,slot,record?.id||null);
            navigate("/booking-success/"+saved.id,{replace:true});
        } catch(e) {setError(e.message);setReview(false);}
    }
    if (editing&&!record) return <main className="mb-page"><div className="mb-panel mb-stack"><h1>Appointment unavailable</h1><p>This appointment cannot be edited.</p><Link className="mb-btn" to="/dashboard">My appointments</Link></div></main>;
    return <main className="mb-page mb-service-page mb-booking-page">
        <nav className="mb-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><Link to={editing?"/dashboard":"/doctor/"+doctor.id}>{editing?"My appointments":"Doctor profile"}</Link><span aria-hidden="true">/</span><span aria-current="page">{editing?"Reschedule":"Booking"}</span></nav>
        <div className="mb-page-head mb-service-head"><span className="mb-eyebrow">APPOINTMENTS</span><h1>{editing?"Reschedule appointment":"Book an appointment"}</h1><p>{reviewing?"Review your selected consultation before confirming.":"Choose a convenient date and time for your consultation."}</p></div>
        <ol className="mb-booking-steps" aria-label="Booking progress">
            <li className={reviewing?"complete":"current"} aria-current={!reviewing?"step":undefined}><span>1</span>Schedule</li>
            <li className={reviewing?"current":""} aria-current={reviewing?"step":undefined}><span>2</span>Review &amp; confirm</li>
            <li><span>3</span>Complete</li>
        </ol>
        <div className="mb-service-grid">
            <form className="mb-panel mb-service-panel" onSubmit={e=>{e.preventDefault();setError("");if(valid)setReview(true);}}>
                <h2>{reviewing?"Review appointment":"Appointment details"}</h2>
                {reviewing?<div className="mb-service-block mb-stack">
                    <h3>Your selected schedule</h3>
                    <dl className="mb-service-summary"><div><dt>Date</dt><dd>{formatDate(date)}</dd></div><div><dt>Time</dt><dd>{slot}</dd></div><div><dt>Consultation fee</dt><dd>₹{Number(doctor.consultationFee).toLocaleString("en-IN")}</dd></div></dl>
                    <button type="button" className="mb-btn mb-outline" onClick={()=>{setReview(false);setError("");}}>Change date or time</button>
                </div>:<div className="mb-service-block mb-stack">
                    <h3>Appointment schedule</h3>
                    <label className="mb-field">Appointment date<select value={date} onChange={e=>chooseDate(e.target.value)} required><option value="">Select a date</option>{dates.map(d=><option value={d.value} key={d.value}>{d.label}</option>)}</select></label>
                    <fieldset className="mb-slot-field"><legend>Time slot</legend>
                        <p className="mb-note">{date?"Choose an available time below.":"Select a date to see time slots."}</p>
                        <div className="mb-slot-grid">{doctor.timeSlots.map(t=><button key={t} type="button" className={"mb-slot"+(slot===t&&!occupied.has(t)?" selected":"")} aria-pressed={slot===t&&!occupied.has(t)} disabled={!date||occupied.has(t)} onClick={()=>chooseSlot(t)}>{t}{occupied.has(t)&&<small>Booked</small>}</button>)}</div>
                        {date&&doctor.timeSlots.every(t=>occupied.has(t))&&<p className="mb-note">All slots are booked on this device for this date. Choose another date.</p>}
                    </fieldset>
                    {slot&&occupied.has(slot)&&<p className="mb-error" role="alert">Your selected slot is no longer available on this device. Please choose another.</p>}
                </div>}
                <div className="mb-service-block mb-stack">
                    <h3>Patient information</h3>
                    {user?<div className="mb-form-grid"><label className="mb-field">Patient name<input value={user.name} readOnly/></label><label className="mb-field">Email address<input value={user.email} readOnly/></label></div>:<p className="mb-note">{reviewing?"Sign in or create an account to confirm your selected appointment.":"You can select your schedule first. Sign in when you are ready to confirm."}</p>}
                </div>
                {error&&<p className="mb-error" role="alert">{error}</p>}
                <div className="mb-service-action mb-booking-actions">
                    {reviewing?user?<><p className="mb-note">Save locally only. No hospital reservation is made.</p><button type="button" className="mb-btn mb-booking-btn" onClick={confirm}>Confirm {editing?"changes":"appointment"} →</button></>:<><button type="button" className="mb-btn mb-booking-btn" onClick={()=>continueWithAccount("/login")}>Sign in to continue →</button><button type="button" className="mb-btn mb-outline" onClick={()=>continueWithAccount("/signup")}>Create an account</button></>:<button type="submit" className="mb-btn mb-booking-btn" disabled={!valid}>Review {editing?"changes":"appointment"} →</button>}
                </div>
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
        <p className="mb-note mb-service-note">Local booking only · No hospital reservation or payment. Availability is based on this browser.</p>
    </main>;
}
export default function BookAppointment() {
    const { id }=useParams();
    const { user }=useAuth();
    const location=useLocation();
    const [params]=useSearchParams();
    const editId=params.get("edit");
    const doctor=Data.find(d=>d.id===Number(id));
    if (!doctor) return <main className="mb-page"><div className="mb-panel mb-stack"><h1>Doctor not found</h1><Link className="mb-btn" to="/doctors">Explore doctors</Link></div></main>;
    if (editId&&!user) return <Navigate to="/login" replace state={{from:location.pathname+location.search}}/>;
    const record=editId?listAppointments(user.id).find(a=>a.id===editId&&a.doctorId===doctor.id&&a.status==="Confirmed"&&!isPastAppointment(a.date)):null;
    const initialDate=record?.date||params.get("date")||"";
    const initialSlot=record?.slot||params.get("slot")||"";
    return <BookingForm key={id+":"+location.search} doctor={doctor} record={record} editing={Boolean(editId)} initialDate={initialDate} initialSlot={initialSlot} initialReview={!editId&&params.get("review")==="1"}/>;
}
