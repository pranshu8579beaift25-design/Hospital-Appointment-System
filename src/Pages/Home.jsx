import Hero from "../components/Hero";
import Doctors from "../components/Doctors";
import "./Home.css";

function Home({ doctorState }) {
  return (
    <>
      <Hero />

      <div className="home-doctors-section">

        <div className="doctors-heading">
          <h2>Meet our Specialist</h2>

          <p>
            Choose from experienced doctors across India's leading hospitals.
          </p>
        </div>

        <Doctors doctorState={doctorState} limit={8} />

      </div>
    </>
  );
}

export default Home;