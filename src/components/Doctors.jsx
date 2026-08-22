import "./Doctors.css"
import DoctorCard from "./DoctorCard"
import { useEffect, useState } from "react"

function Doctors({limit, department, search}){

    const [Data, setDoctors] = useState([]);

    useEffect(() => {
        fetch("/doctors.json").then(response => response.json()).then(Data => setDoctors(Data))
    },[])

    let totalDocs = Data;

    
    if(department){
        totalDocs = totalDocs.filter((docs) =>  docs.specialization === department)
    }
    if (search) {
    totalDocs = totalDocs.filter((doc) =>
        doc.name.toLowerCase().includes(search.toLowerCase()) ||
        doc.specialization.toLowerCase().includes(search.toLowerCase()) || 
        doc.hospital.toLocaleLowerCase().includes(search.toLowerCase()));}

    if(limit){
        totalDocs = Data.slice(0,limit);
    }

    return(
        <section className="doctors">
            {totalDocs.length > 0 ? (
                <div className="doctors-grid">
                    {totalDocs.map((doctor) =>
                        <DoctorCard key={doctor.id} doctor={doctor}/>)}
                </div>
                 ):(
                    <div className="no-results">
                        <h2>No Doctors Found</h2>
                        <p>We couldn't find any doctors matching "{search}".</p>
                    </div>
                )}


        </section>
    );
}

export default Doctors;