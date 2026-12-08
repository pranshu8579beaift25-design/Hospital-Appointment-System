import { createContext, useContext, useState } from "react";
import { currentPatient, loginPatient, registerPatient, logoutPatient } from "../services/patientStore";

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
    const [user, setUser] = useState(currentPatient);
    async function login(values) { const patient = await loginPatient(values); setUser(patient); }
    async function signup(values) { const patient = await registerPatient(values); setUser(patient); }
    function logout() { logoutPatient(); setUser(null); }
    return <AuthContext.Provider value={{ user, login, signup, logout }}>{children}</AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }
