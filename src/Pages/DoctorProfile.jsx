import "./DoctorProfile.css";
import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";

function DoctorProfile({ doctorState }) {

    const { id } = useParams();

    const { Data, loading, error } = doctorState;
    const doctor = Data.find((doc) => doc.id === Number(id));

    useEffect(() => {
    window.scrollTo({
        top : 0,
        behavior : "smooth"}
    )}, [id])

    if (loading) return <p className="doctor-api-status" role="status">Loading doctor...</p>;
    if (error) return <p className="doctor-api-status" role="alert">{error}</p>;

    if (!doctor) {
        return <h2>Doctor Not Found</h2>;
    }

    let days = doctor.availableDays.join(", ");
    let time = doctor.timeSlots.join(", ")

    return (

        <div className="doctor-profile-container">

            <div className="profile">

                <div className="profile-image-section">

                    <img src={doctor.image} alt={doctor.name} className="profile-image"/>

                </div>

                <div className="profile-info">
                    <h1>{doctor.name}</h1>

                    <h3>{doctor.specialization}</h3>

                    <p className="rating"><strong>Ratings : </strong>⭐ {doctor.rating}</p>

                    <p className="hospital">{doctor.hospital} 📍{doctor.location}</p>

                    <p className="availability">Availbale Days : 🟢 {days}</p>

                    <p className="time-slots">Available Time Slots : ⏱ {time}</p>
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