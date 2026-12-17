import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { startDemoSession } from "../utils/demoAuth";
import "./Login.css";

function Login({ signup = false, onLogin }) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();
        if (busy) return;
        setError("");
        if (signup && password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        setBusy(true);
        try {
            const account = await startDemoSession(email, password, signup, { name, phone });
            onLogin(account);
            const from = location.state?.from;
            navigate(typeof from === "string" && /^\/book\/\d+$/.test(from) ? from : "/", { replace: true });
        } catch (err) {
            setError(err.message || "Unable to continue. Please try again.");
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="login-container">
            <div className="account-panel">
                <div className={`login-card ${signup ? "signup-card" : ""}`}>
                    <div className="login-name"><h1>MediBook</h1></div>
                    <div className="login-heading">
                        <h2>{signup ? "Create an account" : "Welcome back"}</h2>
                        <p>{signup ? "Register to book an appointment" : "Sign in to your account"}</p>
                    </div>
                    <form className="login-form" onSubmit={handleSubmit}>
                        <div className={signup ? "signup-fields" : "login-fields"}>
                            {signup && (
                                <>
                                    <div className="login-group">
                                        <label htmlFor="account-name">Full Name</label>
                                        <input id="account-name" type="text" placeholder="Enter full name" value={name} onChange={e => setName(e.target.value)} required minLength={2} maxLength={80} autoComplete="off" />
                                    </div>
                                    <div className="login-group">
                                        <label htmlFor="account-phone">Phone Number</label>
                                        <input id="account-phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" title="Enter a 10-digit phone number" placeholder="10-digit phone number" value={phone} onChange={e => setPhone(e.target.value)} maxLength={10} required autoComplete="off" />
                                    </div>
                                </>
                            )}
                            <div className="login-group full-field">
                                <label htmlFor="account-email">Email Address</label>
                                <input id="account-email" type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="off" />
                            </div>
                            <div className="login-group">
                                <label htmlFor="account-password">Password</label>
                                <input id="account-password" type="password" placeholder={signup ? "At least 8 characters" : "Enter your password"} value={password} onChange={e => setPassword(e.target.value)} required minLength={signup ? 8 : undefined} maxLength={128} autoComplete="off" />
                            </div>
                            {signup && <div className="login-group">
                                <label htmlFor="confirm-password">Confirm Password</label>
                                <input id="confirm-password" type="password" placeholder="Re-enter password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required minLength={8} maxLength={128} autoComplete="off" />
                            </div>}
                        </div>
                        {error && <p className="demo-auth-error" role="alert">{error}</p>}
                        <button type="submit" className="login-btn1" disabled={busy}>{busy ? "Please wait..." : signup ? "Create Account" : "Login"}</button>
                        <div className="register-link">
                            {signup ? <p>Already have an account? <Link to="/login" state={location.state}>Login</Link></p>
                                : <p>Don't have an account? <Link to="/signup" state={location.state}>Sign up</Link></p>}
                        </div>
                    </form>
                </div>
                <p className="local-account-note">Academic prototype · Accounts stay in this browser. Use test information and a unique test password.</p>
            </div>
        </div>
    );
}
export default Login;
