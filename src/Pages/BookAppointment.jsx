import "./BookAppointment.css";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function BookAppointment({ doctorState }){

    const {id} = useParams();
    
    const navigate = useNavigate();

    
    const [appointmentDay, setAppointmentDay] = useState("");
    const [appointmentSlot, setAppointmentSlot] = useState("");
    const [showConfirmation, setShowConfirmation] = useState(false)
    const [booked, setBooked] = useState(false);
    
    const { Data, loading, error } = doctorState;
    const doctor = Data.find((doc) =>Number(id) === doc.id);

    if (loading) return <p className="doctor-api-status" role="status">Loading doctor...</p>;
    if (error) return <p className="doctor-api-status" role="alert">{error}</p>;

    if (!doctor) {
        return <h2>Sorry! Appointment Failed. Doctor Not Found</h2>;
    }

    return(

        <div className="appointment-section">
            <h1 className="met-form">APPOINTMENT FORM</h1>
            <p>Demo only. Use sample details; no real appointments are booked.</p>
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


            <form
                className="appointment-form"
                onSubmit={(e) => {
                    e.preventDefault();

                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    });

                    setShowConfirmation(true);
                }}
>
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
                    <label>Appointment Day</label>
                    <select required value={appointmentDay} onChange={e=> setAppointmentDay(e.target.value)}>
                        <option value="" disabled>Select Day</option>
                        {doctor.availableDays.map((day,index) => (
                            <option key={index} value={day}>{day}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Appointment Slot</label>
                    <select required value={appointmentSlot} onChange={e => setAppointmentSlot(e.target.value)}>
                        <option value="" disabled>Select Time</option>
                        {doctor.timeSlots.map((val,index) => (
                            <option key={index} value={val}>{val}</option>
                        ))}
                    </select>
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

                <div className="appointment-instructions">

                    <h3>📌 Appointment Instructions</h3>
                        <ul>
                            <li>Consultation fee will be paid at the hospital billing counter.</li>
                            <li>Please arrive at least <strong>15 minutes before</strong> your appointment.</li>
                            <li>Carry a valid <strong>ID proof</strong> for verification.</li>
                            <li>Collect your appointment slip from the hospital reception before meeting the doctor.</li>
                        </ul>
                </div>

                <div className="out-button">
                    <button className="appointment-btn">Book Appointment</button>
                </div>

            </form>
            {showConfirmation && (
    <div className="confirmation-overlay">

        <div className="confirmation-box">

            {!booked ? (
                <>
                    <h2>Confirm Appointment</h2>

                    <p>
                        Are you sure you want to confirm your appointment
                        with <strong>{doctor.name}</strong>?
                    </p>

                    <p>
                        <strong>Day:</strong> Coming {appointmentDay}
                    </p>

                    <p>
                        <strong>Time:</strong> {appointmentSlot}
                    </p>

                    <div className="confirmation-buttons">

                        <button
                            type="button"
                            onClick={() => setShowConfirmation(false)}
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setBooked(true);

                                setTimeout(() => {
                                    navigate("/");
                                }, 2500);
                            }}
                        >
                            Confirm Booking
                        </button>

                    </div>
                </>
            ) : (
                <div className="conf-page">
                    <h2>✓ Booking Confirmed</h2>

                    <p>
                        Your sample appointment with{" "}
                        <strong>{doctor.name}</strong> has been confirmed in this demo.
                    </p>

                    <p>Redirecting to Home...</p>
                </div>
            )}

        </div>

    </div>
)}
            
        </div>

    );

}

export default BookAppointment;


