import "./About.css";

function About(){
    return(

        <div className="about-page">

            <section className="about-hero">
                <h1>About MediBook</h1>

                <p>Making healthcare simple, accessible, and convenient for everyone.</p>
            </section>

            <section className="about-content">
                <h2>Who We Are</h2>

                <p>
                    MediBook is a hospital appointment booking platform developed as a
                    Frontend Engineering project using React. The application allows users
                    to browse doctors, explore departments, and book appointments through
                    an easy-to-use and responsive interface accross Bengaluru.
                </p>
            </section>

            <section className="about-cards">

                <div className="about-card">
                    <h3>🎯 Our Mission</h3>
                    <p>To simplify hospital appointment booking through an easy-to-use, responsive, and accessible web platform.</p>
                </div>

                <div className="about-card">
                    <h3>🌏 Our Vision</h3>
                    <p>To bridge the gap between patients and healthcare professionals using modern web technologies.</p>
                </div>

                <div className="about-card">
                    <h3>👍 Why Choose Us</h3>
                    <p>Browse trusted doctors, explore departments, and book appointments quickly through a clean and responsive interface.</p>
                </div>
            </section>

        </div>
    )

}

export default About;