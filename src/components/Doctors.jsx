import "./Doctors.css";
import DoctorCard from "./DoctorCard";
import { useEffect, useState } from "react";

function Doctors({ limit, department, search }) {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        fetch(import.meta.env.BASE_URL + "doctors.json", { signal: controller.signal })
            .then(response => {
                if (!response.ok) throw new Error("Could not load doctors.");
                return response.json();
            })
            .then(data => {
                setDoctors(data);
                setLoading(false);
            })
            .catch(error => {
                if (error.name !== "AbortError") {
                    setError("Unable to load doctors. Please try again.");
                    setLoading(false);
                }
            });
        return () => controller.abort();
    }, [attempt]);

    const term = (search || "").trim().toLowerCase();
    let totalDocs = doctors.filter(doctor =>
        (!department || doctor.specialization === department) &&
        (!term || [doctor.name, doctor.specialization, doctor.hospital]
            .some(value => value.toLowerCase().includes(term)))
    );
    if (limit) totalDocs = totalDocs.slice(0, limit);

    return (
        <section className="doctors" aria-label="Doctor directory">
            {loading ? <p className="no-results" role="status">Loading doctors...</p> :
                error ? <div className="no-results" role="alert">
                    <p>{error}</p>
                    <button className="doctor-appoint" onClick={() => {
                        setError("");
                        setLoading(true);
                        setAttempt(value => value + 1);
                    }}>Try again</button>
                </div> :
                totalDocs.length ? <div className="doctors-grid">
                    {totalDocs.map(doctor => <DoctorCard key={doctor.id} doctor={doctor} />)}
                </div> : <div className="no-results">
                    <h2>No Doctors Found</h2>
                    <p>Try another search or specialty.</p>
                </div>}
        </section>
    );
}

export default Doctors;
