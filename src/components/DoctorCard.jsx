import "./DoctorCard.css";
import { Link } from "react-router-dom";
import { useState } from "react";

function DoctorCard({ doctor }) {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <article className="doctor-card">
            <div className="doctor-card-header">
                <div className="doctor-card-photo">
                    {doctor.image && !imageFailed ?
                        <img src={doctor.image} alt={`${doctor.name} — illustrative portrait`} className="doctor-image" loading="lazy" onError={() => setImageFailed(true)} /> :
                        <span className="doctor-image doctor-placeholder" role="img" aria-label="Portrait unavailable">
                            <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="22" r="12" fill="currentColor"/><path d="M10 58v-6a22 22 0 0 1 44 0v6z" fill="currentColor"/></svg>
                        </span>}
                </div>
                <div className="doctor-card-identity">
                    <h3 className="doctor-name">{doctor.name}</h3>
                    <p className="specialization">{doctor.specialization}</p>
                    <p className="doctor-hospital">{doctor.hospital}</p>
                </div>
            </div>
            <div className="doctor-card-body">
                <div className="doctor-info">
                    <div><span className="doctor-rating">★ {doctor.rating}</span><small>Rating</small></div>
                    <div><strong>{doctor.experience}</strong><small>Experience</small></div>
                    <div><strong>₹{doctor.consultationFee}</strong><small>Consultation</small></div>
                </div>
                <div className="doctor-actions">
                    <Link className="doctor-view" to={`/doctor/${doctor.id}`} aria-label={`View profile of ${doctor.name}`}>View Profile</Link>
                    <Link className="doctor-appoint" to={`/book/${doctor.id}`} aria-label={`Book appointment with ${doctor.name}`}>Book Appointment</Link>
                </div>
            </div>
        </article>
    );
}

export default DoctorCard;
