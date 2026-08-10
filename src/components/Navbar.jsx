import "./Navbar.css";
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const departments = [
        "Cardiologist",
        "Neurologist",
        "Orthopedic",
        "Dermatologist",
        "Pediatrician",
        "General Physician",
        "Gynecologist",
        "ENT Specialist"
        ];
    return (
        <header>
            <nav>

                <div className="logo" >
                    <h1>🏥 MediBook</h1>
                </div> 

                <div className={`nav-links ${menuOpen ? "open" : ""}`}> 
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/doctors">Doctors</a></li>
                        <li><a href="/departments">Departments</a></li>
                        <li><a href="/appointments">Appointments</a></li>
                        <li><a href="/about">About</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                    <button className="mobile-login">Login</button>
                </div>

                <div 
                className="login-btn">
                    <Link to="/login"><button className="login-btn">Login</button></Link>
                </div>

                <div className="menu-hamb" onClick={() => {setMenuOpen(!menuOpen)
                    console.log(menuOpen)}}>☰</div>

        </nav>
        </header>
    )
}

export default Navbar