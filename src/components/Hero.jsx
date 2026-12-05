import "./Hero.css";
import HeroImage from "../assets/med3.svg";
import { Link } from "react-router-dom";

function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <span className="hero-label">YOUR HEALTH, YOUR PRIORITY</span>
                <h1>Find the right doctor.<br/><span>Book with ease.</span></h1>
                <p>Explore specialists across hospitals, compare consultation options and choose a convenient appointment.</p>
                <Link to="/doctors" className="hero-btn">Explore Doctors →</Link>
                <small className="hero-note">Academic project · Demo appointments only</small>
            </div>
            <div className="hero-image">
                <img src={HeroImage} alt="Healthcare appointment illustration" />
            </div>
        </section>
    );
}

export default Hero;
