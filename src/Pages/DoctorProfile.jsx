import { useParams, Link } from "react-router-dom";
import Data from "../data/doctors.json";
import DoctorImage from "../components/DoctorImage";

export default function DoctorProfile() {
    const { id }=useParams();
    const doctor=Data.find(d=>d.id===Number(id));
    if (!doctor) return <main className="mb-page"><div className="mb-panel mb-stack"><h1>Doctor not found</h1><Link className="mb-btn" to="/doctors">Explore doctors</Link></div></main>;
    return <main className="mb-page">
        <Link to="/doctors" className="mb-back">← All doctors</Link>
        <div className="mb-columns">
            <div className="mb-stack">
                <section className="mb-panel mb-stack">
                    <div className="mb-profile-head"><DoctorImage key={doctor.id} doctor={doctor} className="mb-photo"/><div className="mb-grow"><span className="mb-eyebrow">DOCTOR PROFILE</span><h1>{doctor.name}</h1><div className="mb-blue">{doctor.specialization}</div><p>{doctor.hospital} · {doctor.location}</p><p>★ {doctor.rating} · {doctor.experience} experience</p></div></div>
                    <dl className="mb-detail-list"><div><dt>Qualification</dt><dd>{doctor.qualification}</dd></div><div><dt>Experience</dt><dd>{doctor.experience}</dd></div></dl>
                </section>
                <section className="mb-panel mb-stack"><h2>About the doctor</h2><p>{doctor.bio}</p><h3>Hospital location</h3><p>{doctor.address}</p></section>
            </div>
            <aside className="mb-panel mb-stack"><h2>Consultation & availability</h2><div><p className="mb-note">Consultation fee</p><h2>₹{doctor.consultationFee}</h2></div><h3>Available days</h3><div className="mb-chip-list">{doctor.availableDays.map(day=><span className="mb-chip" key={day}>{day}</span>)}</div><h3>Consultation timings</h3><div className="mb-chip-list">{doctor.timeSlots.map(t=><span className="mb-chip" key={t}>{t}</span>)}</div><Link to={"/book/"+doctor.id} className="mb-btn">Book Appointment →</Link><p className="mb-note">Profile information is illustrative. Availability is not connected to a hospital booking system.</p></aside>
        </div>
    </main>;
}
