import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/scrollToTop";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import "./styles.css";

const DoctorProfile=lazy(()=>import("./Pages/DoctorProfile"));
const BookAppointment=lazy(()=>import("./Pages/BookAppointment"));
const Login=lazy(()=>import("./Pages/Login"));
const Signup=lazy(()=>import("./Pages/Signup"));
const Doctors=lazy(()=>import("./Pages/DoctorsPage"));
const DepartmentPage=lazy(()=>import("./Pages/DepartmentPage"));
const About=lazy(()=>import("./Pages/About"));
const Contact=lazy(()=>import("./Pages/Contact"));
const Dashboard=lazy(()=>import("./Pages/Dashboard"));
const Account=lazy(()=>import("./Pages/Account"));
const PageNotFound=lazy(()=>import("./Pages/pagenotfound"));

export default function App() {
    return <AuthProvider><div className="mb-shell">
        <ScrollToTop/><Navbar/>
        <Suspense fallback={<main className="mb-page" role="status">Loading page…</main>}>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/doctor/:id" element={<DoctorProfile/>}/>
                <Route path="/book/:id" element={<ProtectedRoute><BookAppointment/></ProtectedRoute>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/signup" element={<Signup/>}/>
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
                <Route path="/doctors" element={<Doctors/>}/>
                <Route path="/account" element={<ProtectedRoute><Account/></ProtectedRoute>}/>
                <Route path="/departments" element={<DepartmentPage/>}/>
                <Route path="/departments/:department" element={<DepartmentPage/>}/>
                <Route path="/about" element={<About/>}/>
                <Route path="/contact" element={<Contact/>}/>
                <Route path="*" element={<PageNotFound/>}/>
            </Routes>
        </Suspense>
        <Footer/>
    </div></AuthProvider>;
}
