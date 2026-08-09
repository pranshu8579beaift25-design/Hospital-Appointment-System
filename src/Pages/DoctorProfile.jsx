import Data from "../data/doctors.json"
import "./DoctorProfile.css"
import { useParams } from "react-router-dom";

function DoctorProfile() {

    const { id } = useParams();

    const doctor = Data.find((doc) => Number(id) === doc.id);

    if(!doctor){
      return <h2>Doctor Not Found</h2>
    }

    return (
      <div className="doctor-profile-container">

        <div className="doctor-profile-card">

          <div className="doctor-left">
            <img src={doctor.image} alt={doctor.name} className="profile-image"/>
          </div>

          <div className="doctor-right">
            <h1>{doctor.name}</h1>

            <p className="specialization"> {doctor.specialization}</p>

            <p><strong>Hospital:</strong> {doctor.hospital}</p>

            <p>  <strong>Location:</strong> {doctor.location}</p>

            <p className="rating"><strong>Ratings:</strong>⭐ {doctor.rating}</p>
            
            <p><strong>Experience:</strong> {doctor.experience}</p>

            <p><strong>Qualification:</strong> {doctor.qualification}</p>

            <p><strong>Consultation Fee:</strong> ₹{doctor.consultationFee}</p>

            <p><strong>Available:</strong>🟢 {doctor.availability}</p>
            <div className="about-doctor">
              <h2>About Doctor</h2>
              <p>{doctor.bio}</p>
            </div>
            <button className="book-btn">Book Appointment</button>
          
          </div>
        </div>
      </div>);
}



export default DoctorProfile;