import "./DoctorProfile.css";
import { useParams, Link } from "react-router-dom";
import Data from "../data/doctors.json";
import DoctorImage from "../components/DoctorImage";

function ProfileIcon({ name }) {
    const paths = {
        location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
        calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></>,
        clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
        education: <><path d="m2 9 10-5 10 5-10 5-10-5ZM6 11v6c4 3 8 3 12 0v-6M22 9v6"/></>,
        info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>
    };
    return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function DoctorProfile() {
    const { id } = useParams();
    const doctor = Data.find(d => d.id === Number(id));
    if (!doctor) return <main className="mb-page"><div className="mb-panel mb-stack"><h1>Doctor not found</h1><Link className="mb-btn" to="/doctors">Explore doctors</Link></div></main>;

    return <main className="mb-page mb-doctor-profile">
        <div className="dp-topline">
            <nav aria-label="Breadcrumb" className="dp-breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/doctors">Doctors</Link><span aria-hidden="true">/</span><span aria-current="page">Profile</span></nav>
            <span className="dp-disclosure"><ProfileIcon name="info"/> Illustrative profile · No hospital booking</span>
        </div>

        <section className="mb-panel dp-overview" aria-label="Doctor overview">
            <div className="dp-identity">
                <DoctorImage key={doctor.id} doctor={doctor} className="dp-portrait"/>
                <div className="dp-identity-text">
                    <h1>{doctor.name}</h1>
                    <p className="dp-specialty">{doctor.specialization}</p>
                    <p className="dp-hospital"><ProfileIcon name="location"/><span>{doctor.hospital}<br/>{doctor.location}</span></p>
                </div>
            </div>
            <dl className="dp-metrics">
                <div><dt>Rating</dt><dd><span className="dp-star" aria-hidden="true">★</span> {doctor.rating}</dd></div>
                <div><dt>Experience</dt><dd>{doctor.experience}</dd></div>
                <div><dt>Consultation</dt><dd>₹{Number(doctor.consultationFee).toLocaleString("en-IN")}</dd></div>
            </dl>
        </section>

        <div className="dp-content-grid">
            <section className="mb-panel dp-detail-panel" aria-labelledby="about-doctor-heading">
                <h2 id="about-doctor-heading">Doctor information</h2>
                <div className="dp-detail-block">
                    <h3>About the doctor</h3>
                    <p>{doctor.bio}</p>
                </div>
                <div className="dp-detail-block dp-icon-block">
                    <span className="dp-icon"><ProfileIcon name="education"/></span>
                    <div><h3>Qualification</h3><p>{doctor.qualification}</p></div>
                </div>
                <div className="dp-detail-block dp-icon-block">
                    <span className="dp-icon"><ProfileIcon name="location"/></span>
                    <div><h3>Hospital location</h3><p className="dp-hospital-name">{doctor.hospital}</p><p>{doctor.address}</p></div>
                </div>
            </section>

            <section className="mb-panel dp-detail-panel dp-booking-panel" aria-labelledby="availability-heading">
                <h2 id="availability-heading">Consultation &amp; availability</h2>
                <div className="dp-detail-block">
                    <h3><ProfileIcon name="calendar"/> Available days</h3>
                    <div className="dp-chips">{doctor.availableDays.map(day => <span key={day}>{day}</span>)}</div>
                </div>
                <div className="dp-detail-block">
                    <h3><ProfileIcon name="clock"/> Consultation timings</h3>
                    <div className="dp-times">{doctor.timeSlots.map(time => <span key={time}>{time}</span>)}</div>
                </div>
                <div className="dp-booking-action">
                    <Link to={"/book/" + doctor.id} className="mb-btn">Book Appointment <span aria-hidden="true">→</span></Link>
                </div>
            </section>
        </div>
    </main>;
}
