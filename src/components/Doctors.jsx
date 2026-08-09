import "./Doctors.css"
import DoctorCard from "./DoctorCard";
import Data from "../data/doctors.json"

function Doctors(){
    return(
        <section className="doctors">

            <div className="doctors-heading">
                <h2>Meet our Specialist</h2>

                <p>Choose from experienced doctors across India's leading hospitals.</p>

            </div>

            <div className="doctors-grid">
                {Data.slice(0,8).map((doctor) =>
                     <DoctorCard key={doctor.id} doctor={doctor}/>)}
            </div>

        </section>
    )
}

export default Doctors;