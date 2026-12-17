import "./Doctors.css"
import DoctorCard from "./DoctorCard"

function Doctors({limit, department, search, doctorState}){

    const { Data, loading, error } = doctorState;

    if (loading) return <p className="doctor-api-status" role="status">Loading doctors...</p>;
    if (error) return <p className="doctor-api-status" role="alert">{error}</p>;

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
        totalDocs = totalDocs.slice(0,limit);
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