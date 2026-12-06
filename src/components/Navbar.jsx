import "./Navbar.css";
import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AccountIcon({ type = "user" }) {
    const paths = {
        user: <><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20v-2a7.5 7.5 0 0 1 15 0v2"/></>,
        calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></>,
        login: <><path d="M10 17l5-5-5-5M15 12H3M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/></>,
        logout: <><path d="M14 17l5-5-5-5M19 12H7M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5"/></>,
        add: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M19 8v6M16 11h6"/></>
    };
    return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>;
}

export default function Navbar() {
    const { user, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);
    const [search, setSearch] = useState("");
    const navRef = useRef(null);
    const accountRef = useRef(null);
    const accountButton = useRef(null);
    const navigate = useNavigate();
    function closeMenus() { setMenuOpen(false); setAccountOpen(false); }
    function submit(e) { e.preventDefault(); navigate("/doctors" + (search.trim() ? "?search=" + encodeURIComponent(search.trim()) : "")); closeMenus(); }
    useEffect(() => {
        function outside(e) {
            if (!navRef.current?.contains(e.target)) setMenuOpen(false);
            if (!accountRef.current?.contains(e.target)) setAccountOpen(false);
        }
        function escape(e) {
            if (e.key === "Escape") {
                setMenuOpen(false); setAccountOpen(false);
                if (accountRef.current?.contains(document.activeElement)) accountButton.current?.focus();
            }
        }
        document.addEventListener("pointerdown", outside);
        document.addEventListener("keydown", escape);
        return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
    }, []);
    return <header className="mb-header"><nav className="mb-nav" ref={navRef} aria-label="Main navigation">
        <Link className="mb-brand" to="/" onClick={closeMenus}><span className="mb-brand-icon" aria-hidden="true">+</span>MediBook</Link>
        <div id="main-menu" className={"mb-nav-content " + (menuOpen ? "is-open" : "")}>
            <div className="mb-nav-links">
                <NavLink end to="/" onClick={closeMenus}>Home</NavLink>
                <NavLink to="/doctors" onClick={closeMenus}>Doctors</NavLink>
                <NavLink to="/departments" onClick={closeMenus}>Departments</NavLink>
                <NavLink to="/about" onClick={closeMenus}>About</NavLink>
                <NavLink to="/contact" onClick={closeMenus}>Contact</NavLink>
            </div>
            <form className="mb-nav-search" onSubmit={submit}><input aria-label="Search doctors" type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search doctors…"/><button type="submit" aria-label="Search"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg></button></form>
        </div>
        <div className="mb-nav-tools">
            <button className="mb-menu-button" type="button" aria-expanded={menuOpen} aria-controls="main-menu" aria-label="Toggle navigation" onClick={()=>{setMenuOpen(v=>!v);setAccountOpen(false);}}><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
            <div className="mb-account" ref={accountRef} onPointerEnter={e=>{if(e.pointerType==="mouse")setAccountOpen(true);}} onPointerLeave={e=>{if(e.pointerType==="mouse"&&!e.currentTarget.contains(document.activeElement))setAccountOpen(false);}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setAccountOpen(false);}}>
                <button ref={accountButton} className="mb-account-trigger" type="button" aria-label="Account options" aria-expanded={accountOpen} aria-controls="account-panel" onClick={e=>{if(e.detail===0 || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) setAccountOpen(v=>!v); else setAccountOpen(true);setMenuOpen(false);}}><span className="mb-account-avatar">{user ? user.name.trim().charAt(0).toUpperCase() : <AccountIcon/>}</span><span className="mb-account-label">{user ? user.name.trim().split(/\s+/)[0] : "Account"}</span></button>
                {accountOpen && <div className="mb-account-popover" id="account-panel">
                    <div className="mb-account-panel-head"><strong>{user ? user.name : "Welcome to MediBook"}</strong><span>{user ? user.email : "Manage your account and visits"}</span></div>
                    <div className="mb-account-items">
                        {user ? <><Link to="/account" onClick={closeMenus}><AccountIcon/>My account</Link><Link to="/dashboard" onClick={closeMenus}><AccountIcon type="calendar"/>My appointments</Link><div className="mb-account-divider"/><button className="mb-account-signout" onClick={()=>{logout();closeMenus();navigate("/",{replace:true});}}><AccountIcon type="logout"/>Sign out</button></> : <><Link to="/login" onClick={closeMenus}><AccountIcon type="login"/>Sign in</Link><Link to="/signup" onClick={closeMenus}><AccountIcon type="add"/>Create account</Link><div className="mb-account-divider"/><Link to="/dashboard" onClick={closeMenus}><AccountIcon type="calendar"/>My appointments</Link></>}
                    </div>
                </div>}
            </div>
        </div>
    </nav></header>;
}
