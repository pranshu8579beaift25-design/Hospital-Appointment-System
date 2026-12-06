import Hero from "../components/Hero";
import Doctors from "../components/Doctors";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (
        <main>
            <Hero />
            <section className="home-doctors-section">
                <div className="doctors-heading">
                    <div>
                        <h2>Meet Our Specialists</h2>
                        <p>Explore doctors across different specialties and hospitals.</p>
                    </div>
                    <Link className="home-view-doctors" to="/doctors">View All Doctors →</Link>
                </div>
                <Doctors limit={6} />
            </section>
        </main>
    );
}

export default Home;
