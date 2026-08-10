import "./BookAppointment.css";
import Data from "../data/doctors.json"
import { useParams } from "react-router-dom";
import {useEffect} from "react"
function BookAppointment(){

    const {id} = useParams();

    const doctor = Data.find((doc) =>Number(id) === doc.id);

    if (!doctor) {
        return <h2>Sorry! Appointment Failed. Doctor Not Found</h2>;
    }

    useEffect(()=> {
        window.scrollTo({
            top : 0,
            behavior : "smooth"
        })
    })

    return(

        <div className="appointment-section">
            <h1 className="met-form">APPOINTMENT FORM</h1>
            <div className="doc-info">
                <div className="appointment-image">
                    <img src={doctor.image} alt={doctor.name} className="appointment-doctor-image"/>
                </div>

                <div className="appointment-doctor-info">
                    <h1>{doctor.name}</h1>
                    <h3>{doctor.specialization}</h3>
                    <p className="doctor-hospital">{doctor.hospital} 📍 {doctor.location}</p>
                    <p className="doctor-rating"><strong>Rating : </strong>⭐️{doctor.rating}</p>
                </div>

            </div>


            <form className="appointment-form">

                <div className="form-group">
                    <label>Patient Name</label>
                    <input type="text" placeholder="Enter your Name" required />
                </div>

                <div className="form-group">
                    <label>Age</label>
                    <input type="text" placeholder="Enter your Age" required/>
                </div>

                <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="Enter phone number" required/>
                </div>

                <div className="form-group">
                    <label>Email Id</label>
                    <input type="email" placeholder="Enter your Email" required/>
                </div>

                <div className="form-group">
                    <label>Apointment Date</label>
                    <input type="date"/>
                </div>

                <div className="form-group">
                    <label>Gender</label>
                    <select>
                        <option>Select Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Reason for Visit</label>
                    <textarea rows="4" placeholder="Describe your problem"></textarea>
                </div>

                <div className="out-button">
                    <button className="appointment-btn">Book Appointment</button>
                </div>

            </form>
            
        </div>

    );

}

export default BookAppointment;


