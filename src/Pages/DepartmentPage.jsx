import { useParams, Link } from "react-router-dom";
import Doctors from "../components/Doctors";
import Data from "../data/doctors.json";
import "./DoctorsPage.css";

const info = {
    Cardiologist: ["Cardiology","Heart and cardiovascular care"],
    Neurologist: ["Neurology","Brain and nervous system care"],
    Orthopedic: ["Orthopedics","Bones, joints and mobility"],
    Gynecologist: ["Gynecology","Women's health"],
    Pediatrician: ["Pediatrics","Infant, child and adolescent care"],
    "General Physician": ["General medicine","General health and wellness"],
    Psychiatrist: ["Psychiatry","Mental health and wellbeing"]
};
const specialties = [...new Set(Data.map(d=>d.specialization))];
export default function DepartmentPage() {
    const { department } = useParams();
    if (!department) return <main className="mb-page"><div className="mb-page-head"><span className="mb-eyebrow">SPECIALTIES</span><h1>Our departments</h1><p>Explore specialties and find a doctor suited to your needs.</p></div><div className="mb-three">{specialties.map(d=><Link className="mb-panel mb-stack mb-department-card" key={d} to={"/departments/"+encodeURIComponent(d)}><span className="mb-department-icon" aria-hidden="true"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/><rect x="2" y="2" width="20" height="20" rx="5"/></svg></span><div><h2>{info[d]?.[0] || d}</h2><p>{info[d]?.[1] || "Specialist consultation"}</p></div><span className="mb-department-link">{Data.filter(x=>x.specialization===d).length} doctors · Explore →</span></Link>)}</div></main>;
    if (!specialties.includes(department)) return <main className="mb-page mb-stack"><h1>Department not found</h1><Link className="mb-btn" to="/departments">Explore departments</Link></main>;
    return <main className="comb-docs"><div className="heading-docs"><Link className="mb-back" to="/departments">← All departments</Link><h1>{info[department]?.[0] || department}</h1><p>{info[department]?.[1] || "Explore specialists in this department."}</p></div><Doctors department={department}/></main>;
}
