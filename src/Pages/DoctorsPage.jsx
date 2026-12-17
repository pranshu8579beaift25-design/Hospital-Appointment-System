import "./DoctorsPage.css";
import Doctors from "../components/Doctors";
import { useSearchParams } from "react-router-dom";

function DoctorsPage({ doctorState }) {
    const [searchParams] = useSearchParams();
    const search = searchParams.get("search") || "";
    return (

        <div className="comb-docs">
               {search ? (
                    <>
                        <h1>Search Results</h1>
                        <p>
                            Showing doctors matching "{search}"
                        </p>
                    </>
                ) : (

            <div className="heading-docs">
                <h1>All Doctors</h1>
                <p>Choose from experienced doctors across Bengaluru's leading hospitals.</p>
            </div>
                )}

            <div className="doc-section">
                <Doctors doctorState={doctorState} search={search}/>
            </div>

        </div>

    );

}

export default DoctorsPage;