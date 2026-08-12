import "./DoctorCard.css"
import { Link } from "react-router-dom";

function DoctorCard({doctor}){
    return(
        <Link  to={`/doctor/${doctor.id}`}>
            <section className="doctor-card">
                <img
                    src={doctor.image} alt={doctor.name}className="doctor-image"/>

                <h3 className="doctor-name">{doctor.name}</h3>
                
                <p className="specialization">{doctor.specialization}</p>

                <p className="doctor-hospital">{doctor.hospital}</p>
    

                {/* <div className="doctor-info">
                    <span>⭐️{doctor.ratting}</span>
                    <span>{doctor.experience}</span>
                </div> */}


                <Link to={`/book/${doctor.id}`}>
                    <button className="doctor-appoint"> Book Appointment</button>
                </Link>
            </section>
        </Link>
    )
}

export default DoctorCard;