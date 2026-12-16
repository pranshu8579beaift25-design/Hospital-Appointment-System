import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h2>MediBook</h2>
        <p>Academic demo: illustrative doctor listings and sample appointments only.</p>
      </div>

      <div className="outer">
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/doctors">Doctors</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <p>📍 Bengaluru</p>
          <p>📧 support@medibook.com</p>
          <p>📞 +91 98765 43210</p>
        </div>

        <div className="footer-bottom">
          <p>© 2026 MediBook | All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
