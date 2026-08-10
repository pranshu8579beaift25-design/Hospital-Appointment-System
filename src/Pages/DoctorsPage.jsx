import "./DoctorsPage.css";
import Doctors from "../components/Doctors";

function DoctorsPage() {

    return (

        <div className="comb-docs">
            <div className="heading-docs">
                <h1>All Doctors</h1>
                <p>Choose from experienced doctors across India's leading hospitals.</p>
            </div>

            <div className="doc-section">
                <Doctors />
            </div>

        </div>

    );

}

export default DoctorsPage;