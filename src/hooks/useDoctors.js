import { useEffect, useState } from "react";

export default function useDoctors() {
    const [Data, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function fetchDoctors() {
            try {
                const url = import.meta.env.VITE_SUPABASE_URL;
                const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

                if (!url || !key) {
                    throw new Error("Doctor API is not configured.");
                }

                const response = await fetch(
                    `${url.replace(/\/$/, "")}/rest/v1/medibook_doctors?select=*&order=display_order.asc`,
                    {
                        headers: { apikey: key },
                        signal: controller.signal
                    }
                );

                if (!response.ok) {
                    throw new Error(`Could not load doctors (HTTP ${response.status}).`);
                }

                const doctors = await response.json();
                if (!Array.isArray(doctors)) {
                    throw new Error("Unexpected doctor data.");
                }
                if (!controller.signal.aborted) {
                    setDoctors(doctors);
                }
            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(err.message || "Could not load doctors.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchDoctors();

        return () => controller.abort();
    }, []);

    return { Data, loading, error };
}
