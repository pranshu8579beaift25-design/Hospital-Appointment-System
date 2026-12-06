import { Link, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { listAppointments, formatDate } from "../services/patientStore";
import Data from "../data/doctors.json";
import DoctorImage from "../components/DoctorImage";

export default function BookingSuccess() {
    const { id }=useParams();
    const { user }=useAuth();
    const record=listAppointments(user.id).find(a=>a.id===id&&a.status==="Confirmed");
    const doctor=record&&Data.find(d=>d.id===record.doctorId);
    if (!doctor) return <main className="mb-page"><div className="mb-panel mb-stack"><h1>Appointment unavailable</h1><p>This appointment could not be found in your account.</p><Link className="mb-btn" to="/dashboard">My appointments</Link></div></main>;
    return <main className="mb-page mb-service-page">
        <ol className="mb-booking-steps" aria-label="Booking progress"><li className="complete"><span>1</span>Schedule</li><li className="complete"><span>2</span>Review &amp; confirm</li><li className="current" aria-current="step"><span>3</span>Complete</li></ol>
        <section className="mb-panel mb-booking-success">
            <div className="mb-success-mark" aria-hidden="true"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6"/></svg></div>
            <h1>Appointment saved!</h1>
            <p>Your appointment is saved to your MediBook account on this device.</p>
            <div className="mb-success-details mb-stack">
                <div className="mb-profile-head mb-service-doctor"><DoctorImage doctor={doctor} className="mb-small-photo"/><div className="mb-grow"><h3>{doctor.name}</h3><p className="mb-blue">{doctor.specialization}</p><p>{doctor.hospital}</p></div></div>
                <dl className="mb-service-summary"><div><dt>Appointment reference</dt><dd>{record.id}</dd></div><div><dt>Patient</dt><dd>{user.name}</dd></div><div><dt>Date</dt><dd>{formatDate(record.date)}</dd></div><div><dt>Time</dt><dd>{record.slot}</dd></div><div><dt>Consultation fee</dt><dd>₹{Number(doctor.consultationFee).toLocaleString("en-IN")}</dd></div></dl>
            </div>
            <p className="mb-note">Local confirmation only. No hospital reservation or payment has been made.</p>
            <div className="mb-actions mb-success-actions"><Link className="mb-btn" to="/dashboard">View my appointments</Link><Link className="mb-btn mb-outline" to="/doctors">Explore more doctors</Link></div>
        </section>
    </main>;
}
