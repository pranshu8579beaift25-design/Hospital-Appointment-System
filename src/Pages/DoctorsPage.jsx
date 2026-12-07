import "./DoctorsPage.css";
import Doctors from "../components/Doctors";
import { useSearchParams } from "react-router-dom";

export default function DoctorsPage() {
    const [params]=useSearchParams();
    const search=params.get("search")||"";
    return <main className="comb-docs">
        <div className="heading-docs"><span className="mb-eyebrow">DOCTOR DIRECTORY</span><h1>Find your specialist</h1><p>Compare doctor profiles by specialty, experience and consultation fee.</p></div>
        <Doctors key={search} search={search} directory/>
    </main>;
}
