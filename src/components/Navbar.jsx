import "./Navbar.css";
import {useState} from "react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <header>
            <nav>

                <div className="logo" >
                    <h1>MediBook</h1>
                </div> 

                <div className="nav-links">
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/doctors">Doctors</a></li>
                        <li><a href="/departments">Departments</a></li>
                        <li><a href="/appointments">Appointments</a></li>
                        <li><a href="/about">About</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                </div>

                <div 
                className="login-btn">
                    <button>Login</button>
                </div>

                <div className="menu-hamb"
                onClick={() => {
                    console.log("Hello World")
                }}>☰</div>

        </nav>
        </header>
    )
}

export default Navbar