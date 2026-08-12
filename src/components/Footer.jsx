import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h2>MediBook</h2>
        <p>Book appointments with trusted doctors quickly and easily.</p>
      </div>

      <div className="outer">
        <div className="footer-links">
          <a href="/">Home</a>
          <a href="doctors">Doctors</a>
          <a href="about">About</a>
          <a href="contact">Contact</a>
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
