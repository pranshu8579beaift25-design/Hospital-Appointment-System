import "./Navbar.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRef, useEffect } from "react";

function Navbar({ demoUser, onLogout }) {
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
    const [search, setSearch] = useState("")
    const navigate = useNavigate();
    const menuRef = useRef(null);
    
    function searchImp(){
        if(search.trim() !== ""){
            navigate(`/doctors?search=${encodeURIComponent(search)}`)
        }
    }

    useEffect(() => {
        function handleClickOutside(event) {
            if (
                menuOpen &&
                menuRef.current &&
                !menuRef.current.contains(event.target) ) {
                setMenuOpen(false);

            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuOpen]);

    
    useEffect(() => {
    function handleScroll() {
        setMenuOpen(false);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
        window.removeEventListener("scroll", handleScroll);
    };
}, []);
    

    return (
        <header>
            <nav>
                <div className="menu-hamb" onClick={() => {setMenuOpen(!menuOpen)}}>☰</div>

                <div className="logo" >
                    <Link to="/"><h1>MediBook</h1></Link>
                </div> 

               <div ref={menuRef} className={`nav-links ${menuOpen ? "open" : ""}`} >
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

                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                    {demoUser ? <button type="button" className="mobile-login-1" onClick={() => { onLogout(); setMenuOpen(false); }}>Logout</button> : <Link to="/login" className="mobile-login-1">Login</Link>}
                </div>

                <div className="nav-actions">

                    <div className="nav-search">
                        <input type="text" placeholder="Search..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            onKeyDown={e => {
                                if(e.key === "Enter"){
                                    searchImp();
                                }
                            }}
                        />
                    </div>

                    <div className="login-btn">
                        {demoUser ? <button type="button" onClick={onLogout}>Logout</button> : <Link to="/login">Login</Link>}
                    </div>
                </div>

        </nav>
        </header>
    )
}

export default Navbar