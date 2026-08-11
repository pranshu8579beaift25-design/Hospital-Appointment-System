import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import DoctorProfile from "./Pages/DoctorProfile";
import Footer from "./components/Footer"
import { Routes, Route } from "react-router-dom";
import BookAppointment from "./Pages/BookAppointment";
import Login from "./Pages/Login"
import Doctors from "./Pages/DoctorsPage"
import DepartmentPage from "./Pages/DepartmentPage";

function App() {
  return (
    <div>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctor/:id" element={<DoctorProfile />} />
        <Route path="/book/:id" element={<BookAppointment/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/doctors" element={<Doctors/>}/>
        <Route path="/departments/:department" element={<DepartmentPage/>}/>
      </Routes>
      
    <Footer/>
    </div>
  );
}

export default App;