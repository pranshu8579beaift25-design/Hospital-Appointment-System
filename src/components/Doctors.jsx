import "./Doctors.css"
import DoctorCard from "./DoctorCard";
import Data from "../data/doctors.json"

function Doctors({limit, department}){

    let totalDocs=Data;
    
    if(department){
        totalDocs = Data.filter((docs) =>  docs.specialization === department)
    }
    if(limit){
        totalDocs = Data.slice(0,limit);
    }

    return(
        <section className="doctors">

            <div className="doctors-grid">
                {totalDocs.map((doctor) =>
                     <DoctorCard key={doctor.id} doctor={doctor}/>)}
            </div>

        </section>
    )
}

export default Doctors;