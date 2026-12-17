import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import DoctorProfile from "./Pages/DoctorProfile";
import Footer from "./components/Footer"
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { readDemoSession, endDemoSession } from "./utils/demoAuth";
import BookAppointment from "./Pages/BookAppointment";
import Login from "./Pages/Login"
import Doctors from "./Pages/DoctorsPage"
import DepartmentPage from "./Pages/DepartmentPage";
import About from "./Pages/About"
import Contact from "./Pages/Contact"
import ScrollToTop from "./components/scrollToTop";
import PagenotFound from "./Pages/pagenotfound"

import useDoctors from "./hooks/useDoctors";

function App() {
  const doctorState = useDoctors();
  const [demoUser, setDemoUser] = useState(readDemoSession);
  const location = useLocation();

  function handleLogout() {
    try {
      endDemoSession();
      setDemoUser(null);
    } catch {
      alert("Could not clear the demo session. Please check browser storage.");
    }
  }
  return (
    <div>
      <ScrollToTop/>
      <Navbar demoUser={demoUser} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<Home doctorState={doctorState} />} />
        <Route path="/doctor/:id" element={<DoctorProfile doctorState={doctorState} />} />
        <Route path="/book/:id" element={demoUser ? <BookAppointment doctorState={doctorState} /> : <Navigate to="/login" replace state={{ from: location.pathname }} />} />
        <Route path="/login" element={<Login key="login" onLogin={setDemoUser} />} />
        <Route path="/signup" element={<Login key="signup" signup onLogin={setDemoUser} />} />
        <Route path="/doctors" element={<Doctors doctorState={doctorState} />}/>
        <Route path="/departments/:department" element={<DepartmentPage doctorState={doctorState} />}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}></Route>
        <Route path="*" element={<PagenotFound/>}></Route>
      </Routes>
      
    <Footer/>
    </div>
  );
}

export default App;