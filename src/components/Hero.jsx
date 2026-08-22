import "./Hero.css";
import HeroImage from "../assets/med3.svg";
import { Link } from "react-router-dom";

function Hero() {
    return (
        <section className="hero">

            <div className="hero-content">
                <h1>Book Your Health Appointment Easily Across Hospitals</h1>

                <p> Compare specialists from trusted hospitals,check availability, and book appointmentswithin minutes. </p>

                <button><Link to="/doctors" className="hero-btn">Explore Doctors</Link></button>
            </div>

            <div className="hero-image">
                <img src={HeroImage} alt="Doctor Illustration" />       
            </div>

        </section>
    );
}

export default Hero;