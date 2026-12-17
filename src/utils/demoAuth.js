// Academic demonstration only: no real passwords or patient information.
const ACCOUNTS_KEY = "medibook-demo-accounts";
const SESSION_KEY = "medibook-demo-session";
export const DEMO_CODE = "1234";

function readAccounts() {
    try {
        const accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
        return Array.isArray(accounts) ? accounts.filter(account => typeof account === "string") : [];
    } catch {
        return [];
    }
}

export function readDemoSession() {
    try {
        const email = localStorage.getItem(SESSION_KEY);
        return readAccounts().includes(email) ? email : null;
    } catch {
        return null;
    }
}

export function startDemoSession(email, code, signup) {
    const account = email.trim().toLowerCase();
    if (!/^[^\s@]+@example\.com$/.test(account)) {
        throw new Error("Use a sample email ending in @example.com.");
    }
    if (code !== DEMO_CODE) {
        throw new Error("Enter the public demo code 1234.");
    }

    const accounts = readAccounts();
    if (signup) {
        if (accounts.includes(account)) {
            throw new Error("This demo account already exists. Please log in.");
        }
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, account]));
    } else if (!accounts.includes(account)) {
        throw new Error("Demo account not found. Please register first.");
    }

    localStorage.setItem(SESSION_KEY, account);
    return account;
}

export function endDemoSession() {
    localStorage.removeItem(SESSION_KEY);
}
