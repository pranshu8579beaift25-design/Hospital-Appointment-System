// import "./Department.css"
import { useParams } from "react-router-dom"
import Doctors from "../components/Doctors"


function DepartmentPage(){
    const {department} = useParams();

    return(
        <div className="department-page">
            <div className="heading-docs">

                <h1>{department}</h1>
                <p>Find experienced {department} doctors according to your convience</p>

            </div>
            
            <Doctors department={department}/>
        </div>
    )

}

export default DepartmentPage;