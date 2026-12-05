import Hero from "../components/Hero";
import Doctors from "../components/Doctors";
import "./Home.css";

function Home() {
    return (
        <main>
            <Hero />
            <section className="home-doctors-section">
                <div className="doctors-heading">
                    <h2>Meet Our Specialists</h2>
                    <p>Explore sample doctor profiles across hospitals in India.</p>
                </div>
                <Doctors limit={8} />
            </section>
        </main>
    );
}

export default Home;
