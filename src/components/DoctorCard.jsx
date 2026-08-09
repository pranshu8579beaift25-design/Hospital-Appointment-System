import "./DoctorCard.css"

function DoctorCard({doctor}){
    return(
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

            <button className="doctor-appoint">Book Appointment</button>
        </section>

    )
}

export default DoctorCard;