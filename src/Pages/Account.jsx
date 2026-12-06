import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Account() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    return <main className="mb-page">
        <div className="mb-page-head"><h1>My account</h1><p>Manage your MediBook account and appointments.</p></div>
        <section className="mb-panel mb-stack">
            <div className="mb-profile-head"><span className="mb-account-large" aria-hidden="true">{user.name.trim().charAt(0).toUpperCase()}</span><div className="mb-grow"><h2>{user.name}</h2><p>{user.email}</p></div></div>
            <dl className="mb-detail-list"><div><dt>Full name</dt><dd>{user.name}</dd></div><div><dt>Email address</dt><dd>{user.email}</dd></div></dl>
            <p className="mb-note">Your account is stored on this device only. Do not use real personal information or reused passwords.</p>
            <div className="mb-actions"><Link className="mb-btn" to="/dashboard">My appointments</Link><button className="mb-btn mb-outline" onClick={()=>{logout();navigate("/",{replace:true});}}>Sign out</button></div>
        </section>
    </main>;
}
