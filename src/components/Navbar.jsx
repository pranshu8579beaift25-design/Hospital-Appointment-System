import "./Navbar.css";
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
    const departments = [
    "Cardiologist",
    "Neurologist",
    "Orthopedic",
    "Gynecologist",
    "General Physician",
    "Psychiatrist",
    ];
    const [menuOpen, setMenuOpen] = useState(false);
    const [showDepartment, setDepartment] = useState(false);
    return (
        <header>
            <nav>

                <div className="logo" >
                    <h1>🏥 MediBook</h1>
                </div> 

                <div className={`nav-links ${menuOpen ? "open" : ""}`}> 
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/doctors">Doctors</Link></li>

                        <li className="menu-department"
                            onMouseEnter={() => setDepartment(true)}
                            onMouseLeave={() => setDepartment(false)}
                            >
                            <span>Departments</span>

                            {showDepartment &&(
                                <ul className="department-droper">
                                
                                    {departments.map((val,index) => (
                                        <li key={index}>
                                            <Link to={`/departments/${val}`}>
                                                {val}
                                            </Link>
                                        </li>
                                    ))}
                            </ul>)}
                        </li>

                        <li><Link to="/appointment">Appointment</Link></li>                        
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                    <button className="mobile-login">Login</button>
                </div>

                <div className="login-btn">
                    <Link to="/login">Login</Link>
                </div>

                <div className="menu-hamb" onClick={() => {setMenuOpen(!menuOpen)}}>☰</div>

        </nav>
        </header>
    )
}

export default Navbar