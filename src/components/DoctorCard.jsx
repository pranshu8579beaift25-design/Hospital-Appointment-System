import "./DoctorCard.css";
import { Link } from "react-router-dom";
import DoctorImage from "./DoctorImage";

function DoctorCard({ doctor }) {

    return (
        <article className="doctor-card">
            <div className="doctor-card-header">
                <div className="doctor-card-photo">
                    <DoctorImage doctor={doctor} className="doctor-image" lazy/>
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
