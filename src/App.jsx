import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import DoctorProfile from "./Pages/DoctorProfile";
import Footer from "./components/Footer"
import { Routes, Route } from "react-router-dom";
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
  return (
    <div>
      <ScrollToTop/>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home doctorState={doctorState} />} />
        <Route path="/doctor/:id" element={<DoctorProfile doctorState={doctorState} />} />
        <Route path="/book/:id" element={<BookAppointment doctorState={doctorState} />}/>
        <Route path="/login" element={<Login/>}/>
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