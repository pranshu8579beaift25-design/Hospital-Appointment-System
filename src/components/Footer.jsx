import "./Footer.css";
import { Link } from "react-router-dom";
export default function Footer() {
    return <footer className="footer"><div className="mb-footer-inner">
        <div className="mb-footer-brand"><Link to="/">MediBook</Link><p>Find the right doctor. Book with ease.</p></div>
        <div><h3>Explore</h3><Link to="/doctors">Find doctors</Link><Link to="/about">About us</Link><Link to="/contact">Contact & support</Link></div>
        <div><h3>Patient account</h3><Link to="/dashboard">My appointments</Link><Link to="/login">Sign in</Link><Link to="/signup">Create account</Link></div>
    </div><div className="mb-footer-bottom"><span>© 2026 MediBook</span><span>Made for a simpler appointment experience.</span></div></footer>;
}
