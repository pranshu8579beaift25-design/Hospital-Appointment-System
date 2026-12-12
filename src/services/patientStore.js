// Browser-only demonstration. No real patient information or passwords should be used.
const keys = { accounts: "medibook.accounts.v1", session: "medibook.session.v1", appointments: "medibook.appointments.v1" };

function read(storage, key, fallback) {
    const raw = storage.getItem(key);
    if (raw === null) return fallback;
    try { return JSON.parse(raw); } catch { return fallback; }
}
function write(storage, key, value) {
    storage.setItem(key, JSON.stringify(value));
}
const emailKey = email => email.trim().toLowerCase();
const hex = bytes => Array.from(bytes, n => n.toString(16).padStart(2, "0")).join("");
async function passwordHash(password, salt) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: encoder.encode(salt), iterations: 100000, hash: "SHA-256" }, key, 256);
    return hex(new Uint8Array(bits));
}
function publicAccount(account) { return { id: account.id, name: account.name, email: account.email }; }
export function currentPatient() {
    try {
        const id = read(sessionStorage, keys.session, null) || read(localStorage, keys.session, null);
        const account = read(localStorage, keys.accounts, []).find(a => a.id === id);
        return account ? publicAccount(account) : null;
    } catch { return null; }
}
function setSession(id, remember) {
    sessionStorage.removeItem(keys.session);
    localStorage.removeItem(keys.session);
    write(remember ? localStorage : sessionStorage, keys.session, id);
}
export async function registerPatient({ name, email, password, remember }) {
    const cleanName = name.trim(), cleanEmail = emailKey(email);
    if (cleanName.length < 2) throw new Error("Enter a name of at least two characters.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new Error("Enter a valid email address.");
    if (password.length < 8) throw new Error("Use at least eight characters for your password.");
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    const hash = await passwordHash(password, salt);
    const accounts = read(localStorage, keys.accounts, []);
    if (accounts.some(a => a.email === cleanEmail)) throw new Error("An account already exists for this email. Please sign in.");
    const account = { id: crypto.randomUUID(), name: cleanName, email: cleanEmail, salt, hash };
    write(localStorage, keys.accounts, [...accounts, account]);
    setSession(account.id, remember);
    return publicAccount(account);
}
export async function loginPatient({ email, password, remember }) {
    const account = read(localStorage, keys.accounts, []).find(a => a.email === emailKey(email));
    if (!account || await passwordHash(password, account.salt) !== account.hash) throw new Error("Incorrect email or password. Try again.");
    setSession(account.id, remember);
    return publicAccount(account);
}
export function logoutPatient() {
    sessionStorage.removeItem(keys.session);
    localStorage.removeItem(keys.session);
}
export function listAppointments(userId) {
    return read(localStorage, keys.appointments, []).filter(a => a.userId === userId);
}
export function availableDates(doctor, now = new Date()) {
    const result = [];
    for (let offset = 1; offset <= 30; offset++) {
        const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset, 12);
        const day = date.toLocaleDateString("en-US", { weekday: "long" });
        const value = [date.getFullYear(), String(date.getMonth()+1).padStart(2,"0"), String(date.getDate()).padStart(2,"0")].join("-");
        if (doctor.availableDays.includes(day)) result.push({ value, label: date.toLocaleDateString("en-IN", { weekday:"short", day:"numeric", month:"short", year:"numeric" }) });
    }
    return result;
}
export function isPastAppointment(date, now = new Date()) {
    const today = [now.getFullYear(), String(now.getMonth()+1).padStart(2,"0"), String(now.getDate()).padStart(2,"0")].join("-");
    return date < today;
}
export function formatDate(value) {
    return new Date(value + "T12:00:00").toLocaleDateString("en-IN", { weekday:"short", day:"numeric", month:"short", year:"numeric" });
}
// Only expose occupied times, never another patient's account or appointment details.
export function bookedTimeSlots(doctorId, date, editId = null) {
    return read(localStorage, keys.appointments, [])
        .filter(a => a.doctorId === doctorId && a.date === date && a.status === "Confirmed" && a.id !== editId)
        .map(a => a.slot);
}
export function saveAppointment(userId, doctor, date, slot, editId = null) {
    if (currentPatient()?.id !== userId) throw new Error("Please sign in again.");
    if (!availableDates(doctor).some(d => d.value === date) || !doctor.timeSlots.includes(slot)) throw new Error("Choose an available date and time.");
    const rows = read(localStorage, keys.appointments, []);
    const existing = editId ? rows.find(a => a.id === editId && a.userId === userId && a.status === "Confirmed" && a.doctorId === doctor.id) : null;
    if (editId && (!existing || isPastAppointment(existing.date))) throw new Error("This appointment cannot be rescheduled.");
    if (rows.some(a => a.id !== editId && a.doctorId === doctor.id && a.date === date && a.slot === slot && a.status === "Confirmed")) throw new Error("This slot has already been booked in this browser. Choose another.");
    const record = { id: existing?.id || crypto.randomUUID(), userId, doctorId: doctor.id, date, slot, status:"Confirmed", createdAt: existing?.createdAt || Date.now() };
    write(localStorage, keys.appointments, existing ? rows.map(a => a.id === existing.id ? record : a) : [...rows, record]);
    return record;
}
export function changeAppointment(userId, id, action) {
    if (currentPatient()?.id !== userId) throw new Error("Please sign in again.");
    const rows = read(localStorage, keys.appointments, []);
    const record = rows.find(a => a.id === id && a.userId === userId);
    if (!record) throw new Error("Appointment not found.");
    if (action === "cancel" && record.status === "Confirmed" && !isPastAppointment(record.date)) write(localStorage, keys.appointments, rows.map(a => a.id === id ? { ...a, status:"Cancelled" } : a));
    else if (action === "archive" && record.status === "Cancelled") write(localStorage, keys.appointments, rows.map(a => a.id === id ? { ...a, hiddenFromAll:true } : a));
    else throw new Error("This action is not available.");
}
