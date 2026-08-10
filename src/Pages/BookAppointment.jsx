import "./BookAppointment.css";
import Data from "../data/doctors.json"
import { useParams } from "react-router-dom";

function BookAppointment(){

    const {id} = useParams();

    const doctor = Data.find((doc) =>Number(id) === doc.id);

    if (!doctor) {
        return <h2>Sorry! Appointment Failed. Doctor Not Found</h2>;
    }

    return(

        <div className="appointment-section">

            <h1>Appointment Booking</h1>

            <h2>{doctor.name}</h2>
            
        </div>

    );

}

export default BookAppointment;


