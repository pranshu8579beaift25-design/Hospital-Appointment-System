import { useState } from "react";
export default function DoctorImage({ doctor, className = "", lazy = false }) {
    const [failed, setFailed] = useState(false);
    if (Number.isInteger(doctor.portraitIndex) && doctor.portraitIndex >= 0 && doctor.portraitIndex < 26) {
        const column = doctor.portraitIndex % 6;
        const row = Math.floor(doctor.portraitIndex / 6);
        return <span className={className} role="img" aria-label="AI-generated illustrative doctor portrait" style={{
            display: "block",
            backgroundImage: "url(" + doctor.image + ")",
            backgroundSize: "600% 500%",
            backgroundPosition: (column * 20) + "% " + (row * 25) + "%",
            backgroundRepeat: "no-repeat"
        }}/>;
    }
    return doctor.image && !failed ?
        <img className={className} src={doctor.image} alt="Illustrative doctor portrait" loading={lazy ? "lazy" : undefined} onError={() => setFailed(true)} /> :
        <span className={className + " mb-portrait-fallback"} role="img" aria-label="Portrait unavailable">
            <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><circle cx="32" cy="22" r="12" fill="currentColor"/><path d="M10 58v-6a22 22 0 0 1 44 0v6z" fill="currentColor"/></svg>
        </span>;
}
