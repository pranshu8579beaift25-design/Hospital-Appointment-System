import "./Doctors.css";
import DoctorCard from "./DoctorCard";
import { useEffect, useMemo, useState } from "react";

export default function Doctors({ limit, department, search="", directory=false }) {
    const [doctors,setDoctors]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const [attempt,setAttempt]=useState(0);
    const [query,setQuery]=useState(search);
    const [specialty,setSpecialty]=useState("");
    const [sort,setSort]=useState("default");
    const [page,setPage]=useState(1);
    useEffect(()=>{
        const controller=new AbortController();
        fetch(import.meta.env.BASE_URL+"doctors.json",{signal:controller.signal})
            .then(r=>{if(!r.ok)throw new Error("Unable to load doctors.");return r.json();})
            .then(data=>{if(!Array.isArray(data))throw new Error("Invalid doctor data.");setDoctors(data);setLoading(false);})
            .catch(e=>{if(e.name!=="AbortError"){setError("Unable to load doctors. Please try again.");setLoading(false);}});
        return ()=>controller.abort();
    },[attempt]);
    const specialties=useMemo(()=>[...new Set(doctors.map(d=>d.specialization))].sort(),[doctors]);
    const filtered=useMemo(()=>{
        const term=query.trim().toLowerCase();
        let result=doctors.filter(d=>(!department||d.specialization===department)&&(!specialty||d.specialization===specialty)&&(!term||[d.name,d.specialization,d.hospital].some(v=>v.toLowerCase().includes(term))));
        if(sort==="fee")result.sort((a,b)=>a.consultationFee-b.consultationFee);
        if(sort==="rating")result.sort((a,b)=>b.rating-a.rating);
        if(sort==="experience")result.sort((a,b)=>parseInt(b.experience)-parseInt(a.experience));
        return limit?result.slice(0,limit):result;
    },[doctors,query,department,specialty,sort,limit]);
    const pages=Math.max(1,Math.ceil(filtered.length/9));
    const current=Math.min(page,pages);
    const shown=directory?filtered.slice((current-1)*9,current*9):filtered;
    return <>
        {directory&&<div className="mb-panel mb-filterbar">
            <label className="mb-field">Search doctors<input type="search" value={query} onChange={e=>{setQuery(e.target.value);setPage(1);}} placeholder="Name, hospital or specialty"/></label>
            <label className="mb-field">Specialty<select value={specialty} onChange={e=>{setSpecialty(e.target.value);setPage(1);}}><option value="">All specialties</option>{specialties.map(d=><option key={d}>{d}</option>)}</select></label>
            <label className="mb-field">Sort by<select value={sort} onChange={e=>{setSort(e.target.value);setPage(1);}}><option value="default">Default order</option><option value="fee">Lowest fee</option><option value="rating">Highest rating</option><option value="experience">Most experience</option></select></label>
            <button className="mb-btn mb-outline" onClick={()=>{setQuery("");setSpecialty("");setSort("default");setPage(1);}}>Reset</button>
        </div>}
        <section className="doctors" aria-label="Doctor directory">
            {loading?<p className="no-results" role="status">Loading doctors...</p>:error?<div className="no-results" role="alert"><p>{error}</p><button className="doctor-appoint" onClick={()=>{setError("");setLoading(true);setAttempt(v=>v+1);}}>Try again</button></div>:<>
                {directory&&<p className="mb-directory-count">{filtered.length} {filtered.length===1?"doctor":"doctors"} found · Illustrative profiles</p>}
                {shown.length?<div className="doctors-grid">{shown.map(d=><DoctorCard key={d.id} doctor={d}/>)}</div>:<div className="no-results"><h2>No doctors found</h2><p>Try another search or specialty.</p></div>}
                {directory&&pages>1&&<div className="mb-pagination"><button className="mb-btn mb-outline" disabled={current<=1} onClick={()=>setPage(current-1)}>Previous</button><span>Page {current} of {pages}</span><button className="mb-btn mb-outline" disabled={current>=pages} onClick={()=>setPage(current+1)}>Next</button></div>}
            </>}
        </section>
    </>;
}
