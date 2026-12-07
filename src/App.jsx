import "./styles.css";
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

function App() {
  return (
    <div>
      <ScrollToTop/>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctor/:id" element={<DoctorProfile />} />
        <Route path="/book/:id" element={<BookAppointment/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/doctors" element={<Doctors/>}/>
        <Route path="/departments/:department" element={<DepartmentPage/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}></Route>
        <Route path="*" element={<PagenotFound/>}></Route>
      </Routes>
      
    <Footer/>
    </div>
  );
}

export default App;