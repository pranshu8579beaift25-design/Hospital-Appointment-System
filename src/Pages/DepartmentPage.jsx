import { useParams, Link } from "react-router-dom";
import Doctors from "../components/Doctors";
import Data from "../data/doctors.json";
export default function DepartmentPage() {
    const { department }=useParams();
    const specialties=[...new Set(Data.map(d=>d.specialization))];
    if (!specialties.includes(department)) return <main className="mb-page mb-stack"><h1>Department not found</h1><Link className="mb-btn" to="/doctors">Explore all doctors</Link></main>;
    return <main className="comb-docs"><div className="heading-docs"><Link className="mb-back" to="/doctors">← All doctors</Link><h1>{department}</h1><p>Explore specialists in this department.</p></div><Doctors department={department}/></main>;
}
