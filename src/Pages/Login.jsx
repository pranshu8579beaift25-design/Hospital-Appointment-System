import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { DEMO_CODE, startDemoSession } from "../utils/demoAuth";
import "./Login.css";

function Login({ signup = false, onLogin }) {
    const [email, setEmail] = useState("");
    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const location = useLocation();
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();
        setError("");
        try {
            const account = startDemoSession(email, code, signup);
            onLogin(account);
            const from = location.state?.from;
            navigate(typeof from === "string" && /^\/book\/\d+$/.test(from) ? from : "/", { replace: true });
        } catch (err) {
            setError(err.message || "Could not save the demo session.");
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-name">
                    <h1>🏥 MediBook</h1>
                </div>
                <div className="login-heading">
                    <h2>{signup ? "Create Demo Account" : "Welcome Back"}</h2>
                    <p>{signup ? "Register to try the booking demo" : "Sign in to continue booking"}</p>
                </div>
                <p className="demo-auth-note">Academic demo only. Use an @example.com email and the public code {DEMO_CODE}. Do not enter real credentials.</p>
                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="login-group">
                        <label htmlFor="demo-email">Demo Email Address</label>
                        <input id="demo-email" type="email" placeholder="student@example.com" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="off" />
                    </div>
                    <div className="login-group">
                        <label htmlFor="demo-code">Demo access code</label>
                        <input id="demo-code" type="text" inputMode="numeric" autoComplete="off" placeholder="1234" value={code} onChange={e => setCode(e.target.value)} maxLength={4} required />
                    </div>
                    {error && <p className="demo-auth-error" role="alert">{error}</p>}
                    <button type="submit" className="login-btn1">{signup ? "Register" : "Login"}</button>
                    <div className="register-link">
                        {signup ? <p>Already have a demo account? <Link to="/login" state={location.state}>Login</Link></p>
                            : <p>Don't have a demo account? <Link to="/signup" state={location.state}>Register</Link></p>}
                    </div>
                </form>
            </div>
        </div>
    );
}
export default Login;
