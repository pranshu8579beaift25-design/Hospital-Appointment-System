import "./DoctorCard.css";
import { Link } from "react-router-dom";
import { useState } from "react";

function DoctorCard({ doctor }) {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <article className="doctor-card">
            <Link to={`/doctor/${doctor.id}`} aria-label={`View profile of ${doctor.name}`}>
                {doctor.image && !imageFailed ?
                    <img src={doctor.image} alt={`${doctor.name} — illustrative portrait`} className="doctor-image" loading="lazy" onError={() => setImageFailed(true)} /> :
                    <span className="doctor-image doctor-placeholder" role="img" aria-label="Portrait unavailable">+</span>}
                <h3 className="doctor-name">{doctor.name}</h3>
            </Link>
            <p className="specialization">{doctor.specialization}</p>
            <p className="doctor-hospital">{doctor.hospital}</p>
            <div className="doctor-info">
                <span>★ {doctor.rating}</span>
                <span>{doctor.experience}</span>
                <strong>₹{doctor.consultationFee}</strong>
            </div>
            <div className="doctor-actions">
                <Link className="doctor-view" to={`/doctor/${doctor.id}`}>View Profile</Link>
                <Link className="doctor-appoint" to={`/book/${doctor.id}`}>Book Appointment</Link>
            </div>
        </article>
    );
}

export default DoctorCard;
