// Local academic prototype, not a trusted authentication system.
const ACCOUNTS_KEY = "medibook-demo-accounts-v2";
const SESSION_KEY = "medibook-demo-session-v2";

function readAccounts() {
    try {
        const accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
        return Array.isArray(accounts) ? accounts.filter(account => account && typeof account.email === "string" && typeof account.salt === "string" && typeof account.passwordHash === "string") : [];
    } catch {
        return [];
    }
}

export function readDemoSession() {
    try {
        const email = localStorage.getItem(SESSION_KEY);
        return readAccounts().some(account => account.email === email) ? email : null;
    } catch {
        return null;
    }
}

// Store a salted password verifier, never the original password.
async function hashPassword(password, salt) {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const saltBytes = Uint8Array.from(salt.match(/.{2}/g), byte => parseInt(byte, 16));
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: saltBytes, iterations: 600000, hash: "SHA-256" }, key, 256);
    return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, "0")).join("");
}

export async function startDemoSession(email, password, signup, details = {}) {
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        throw new Error("Enter a valid email address.");
    }

    const accounts = readAccounts();
    const existing = accounts.find(account => account.email === normalizedEmail);

    if (signup) {
        if (existing) throw new Error("An account with this email already exists.");
        const name = details.name.trim();
        const phone = details.phone.trim();
        if (name.length < 2) throw new Error("Enter your full name.");
        if (!/^\d{10}$/.test(phone)) throw new Error("Enter a 10-digit phone number.");
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, "0")).join("");
        const passwordHash = await hashPassword(password, salt);
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, { name, email: normalizedEmail, phone, salt, passwordHash }]));
    } else {
        if (!existing || await hashPassword(password, existing.salt) !== existing.passwordHash) {
            throw new Error("Incorrect email or password.");
        }
    }

    localStorage.setItem(SESSION_KEY, normalizedEmail);
    return normalizedEmail;
}

export function endDemoSession() {
    localStorage.removeItem(SESSION_KEY);
}
