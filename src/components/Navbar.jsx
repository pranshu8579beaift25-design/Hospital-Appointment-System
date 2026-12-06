import "./Navbar.css";
import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Data from "../data/doctors.json";

const departments = [...new Set(Data.map(d=>d.specialization))];
export default function Navbar() {
    const {user,logout}=useAuth();
    const [menuOpen,setMenuOpen]=useState(false);
    const [departmentsOpen,setDepartmentsOpen]=useState(false);
    const [search,setSearch]=useState("");
    const navRef=useRef(null);
    const navigate=useNavigate();
    function closeMenus(){setMenuOpen(false);setDepartmentsOpen(false);}
    function submit(e){e.preventDefault();navigate("/doctors"+(search.trim()?"?search="+encodeURIComponent(search.trim()):""));closeMenus();}
    useEffect(()=>{
        function outside(e){if(!navRef.current?.contains(e.target)){setMenuOpen(false);setDepartmentsOpen(false);}}
        function escape(e){if(e.key==="Escape"){setMenuOpen(false);setDepartmentsOpen(false);}}
        document.addEventListener("pointerdown",outside);document.addEventListener("keydown",escape);
        return ()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",escape);};
    },[]);
    return <header className="mb-header"><nav className="mb-nav" ref={navRef} aria-label="Main navigation">
        <Link className="mb-brand" to="/" onClick={closeMenus}><span className="mb-brand-icon" aria-hidden="true">+</span>MediBook</Link>
        <button className="mb-menu-button" type="button" aria-expanded={menuOpen} aria-controls="main-menu" aria-label="Toggle navigation" onClick={()=>setMenuOpen(v=>!v)}>☰</button>
        <div id="main-menu" className={"mb-nav-content "+(menuOpen?"is-open":"")}>
            <div className="mb-nav-links">
                <NavLink end to="/" onClick={closeMenus}>Home</NavLink>
                <NavLink to="/doctors" onClick={closeMenus}>Doctors</NavLink>
                <div className="mb-department-menu">
                    <button className="mb-nav-text" type="button" aria-expanded={departmentsOpen} aria-controls="department-menu" onClick={()=>setDepartmentsOpen(v=>!v)}>Departments <span aria-hidden="true">⌄</span></button>
                    {departmentsOpen&&<div className="mb-dropdown" id="department-menu">{departments.map(d=><Link key={d} to={"/departments/"+encodeURIComponent(d)} onClick={closeMenus}>{d}</Link>)}</div>}
                </div>
                <NavLink to="/about" onClick={closeMenus}>About</NavLink>
                <NavLink to="/contact" onClick={closeMenus}>Contact</NavLink>
            </div>
            <form className="mb-nav-search" onSubmit={submit}><input aria-label="Search doctors" type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search doctors…"/><button type="submit" aria-label="Search"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg></button></form>
            <div className="mb-nav-account">{user?<><Link className="mb-btn mb-outline" to="/dashboard" onClick={closeMenus}>My appointments</Link><button className="mb-signout" onClick={()=>{logout();closeMenus();navigate("/");}}>Logout</button></>:<><Link className="mb-btn mb-outline" to="/signup" onClick={closeMenus}>Sign up</Link><Link className="mb-btn" to="/login" onClick={closeMenus}>Login</Link></>}</div>
        </div>
    </nav></header>;
}
