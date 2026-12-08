import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import HeroImage from "../assets/med3.svg";

export default function Login({ signup = false }) {
    const { user, login, signup: createAccount } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from;
    const destination = typeof from === "string" && from.startsWith("/") && !from.startsWith("//") ? from : "/dashboard";
    const continuingBooking = /^\/book\/\d+(?:\?|$)/.test(destination);
    const [form,setForm] = useState({name:"",email:"",password:"",confirm:"",remember:false});
    const [visible,setVisible] = useState(false);
    const [busy,setBusy] = useState(false);
    const [error,setError] = useState("");
    function update(e) { const {name,value,checked,type}=e.target; setForm(old=>({...old,[name]:type==="checkbox"?checked:value})); setError(""); }
    async function submit(e) {
        e.preventDefault();
        if (signup && form.password !== form.confirm) {setError("Passwords do not match.");return;}
        setBusy(true);setError("");
        try { await (signup?createAccount:login)(form); navigate(destination,{replace:true}); }
        catch(e) {setError(e.message || "Unable to continue.");}
        finally {setBusy(false);}
    }
    if (user) return <Navigate to={destination} replace/>;
    return <main className="mb-auth-page">
        <div className="mb-auth-wrap">
        <div className="mb-auth-top"><Link className="mb-brand" to="/" aria-label="MediBook home"><span className="mb-brand-icon" aria-hidden="true">+</span>MediBook</Link><Link className="mb-auth-home" to={continuingBooking?destination:"/"}>← {continuingBooking?"Back to appointment":"Back to home"}</Link></div>
        <div className="mb-auth-layout">
            <aside className="mb-auth-intro"><span className="mb-eyebrow">YOUR HEALTH, YOUR PRIORITY</span><h1>Care starts with the right appointment.</h1><p>Find a specialist, choose a time and manage all your visits from your MediBook account.</p><img src={HeroImage} alt="Healthcare illustration"/></aside>
            <form className="mb-auth-form" onSubmit={submit}>
                <div><span className="mb-eyebrow">MEDIBOOK ACCOUNT</span><h2>{signup?"Create your account":"Welcome back"}</h2><p className="mb-note">{continuingBooking?"Sign in or create an account to continue your selected appointment.":signup?"Create a browser-only account using test details and a separate password.":"Sign in to your local MediBook account."}</p>{continuingBooking&&signup&&<p className="mb-note">Use test details and a separate password for your local account.</p>}</div>
                {signup && <label className="mb-field">Full name<input name="name" value={form.name} onChange={update} autoComplete="name" placeholder="Enter your full name" required minLength={2} maxLength={70}/></label>}
                <label className="mb-field">Email address<input type="email" name="email" value={form.email} onChange={update} autoComplete="email" placeholder="Enter your email address" required maxLength={150}/></label>
                <label className="mb-field">Password<span className="mb-password"><input name="password" type={visible?"text":"password"} value={form.password} onChange={update} autoComplete={signup?"new-password":"current-password"} minLength={signup?8:undefined} required placeholder={signup?"At least 8 characters":"Enter password"}/><button type="button" onClick={()=>setVisible(v=>!v)} aria-label={visible?"Hide password":"Show password"}>{visible?"Hide":"Show"}</button></span></label>
                {signup && <label className="mb-field">Confirm password<input name="confirm" type={visible?"text":"password"} value={form.confirm} onChange={update} autoComplete="new-password" required/></label>}
                <label className="mb-check"><input type="checkbox" name="remember" checked={form.remember} onChange={update}/> Keep me signed in on this device</label>
                {error && <p role="alert" className="mb-error">{error}</p>}
                <button className="mb-btn" disabled={busy}>{busy?"Please wait…":signup?"Create account":"Sign in"}</button>
                <p className="mb-note">{signup?"Already have an account? ":"New to MediBook? "}<Link to={signup?"/login":"/signup"} state={location.state}>{signup?"Sign in":"Create an account"}</Link></p>
            </form>
        </div>
        </div>
    </main>;
}
