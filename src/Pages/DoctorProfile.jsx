import "./DoctorProfile.css";
import { useParams, Link } from "react-router-dom";
import Data from "../data/doctors.json";
import { useEffect } from "react";

function DoctorProfile() {

    const { id } = useParams();

    const doctor = Data.find((doc) => doc.id === Number(id));

    useEffect(() => {
    window.scrollTo(0, 0);
    }, []);
    
    if (!doctor) {
        return <h2>Doctor Not Found</h2>;
    }

    return (

        <div className="doctor-profile-container">

            <Link to="/" className="back-btn">← Back to Doctors</Link>

            <div className="profile">

                <div className="profile-image-section">

                    <img src={doctor.image} alt={doctor.name} className="profile-image"/>

                </div>

                <div className="profile-info">
                    <h1>{doctor.name}</h1>

                    <h3>{doctor.specialization}</h3>

                    <p className="hospital">{doctor.hospital} 📍{doctor.location}</p>

                    <p className="rating"><strong>Ratings : </strong>⭐ {doctor.rating}</p>

                    <p className="availability">🟢 {doctor.availability}</p>
                </div>

            </div>

            <div className="about-section">
                <h2>About Doctor</h2>

                <p>{doctor.bio}</p>
            </div>

            <div className="info-section">
                <h2>Doctor's Information</h2>

                <div className="info-grid">

                    <div className="info-card">
                        <h4>Qualification</h4>

                        <p>{doctor.qualification}</p>
                    </div>

                    <div className="info-card">
                        <h4>Experience</h4>

                        <p>{doctor.
                        experience}</p>
                    </div>

                    <div className="info-card">
                        <h4>Consultation Fee</h4>

                        <p>₹ {doctor.consultationFee}</p>
                    </div>

                    <div className="info-card">
                        <h4>Hospital Contact</h4>

                        <p>{doctor.hospitalPhone}</p>
                    </div>

                </div>

            </div>

            <div className="button-section">
                <Link to={`/book/${doctor.id}`}>
                    <button className="book-btn"> Book Appointment</button>
                </Link>
            </div>

        </div>);
}

export default DoctorProfile;