import { useEffect, useState, type ReactNode } from "react";
import { AuthContext, type Credentials, type Session } from "./AuthContext";

const key = "billsplit.token";

export default function AuthProvider({ children }: { children: ReactNode }) {
    const [session, setSession] = useState<Session | null>(null);
    const [restoring, setRestoring] = useState(() => !!sessionStorage.getItem(key));
    const [unavailable, setUnavailable] = useState(false);

    function logout() {
        sessionStorage.removeItem(key);
        setSession(null);
        setUnavailable(false);
    }

    useEffect(() => {
        const token = sessionStorage.getItem(key);
        if (!token) return;
        const controller = new AbortController();
        async function restore(token: string) {
            try {
                const response = await fetch("/api/auth/me", {
                    headers: { Authorization: "Bearer " + token },
                    signal: controller.signal,
                });
                if (controller.signal.aborted) return;
                if (response.status === 401) return logout();
                if (!response.ok) throw new Error();
                const user = await response.json();
                if (!user.id) throw new Error();
                if (!controller.signal.aborted) setSession({ token, user });
            } catch {
                if (!controller.signal.aborted) setUnavailable(true);
            } finally {
                if (!controller.signal.aborted) setRestoring(false);
            }
        }
        void restore(token);
        return () => controller.abort();
    }, []);

    async function authenticate(mode: "login" | "register", credentials: Credentials) {
        const unavailableMessage = "We couldn't reach the sign-in service. Please try again later.";
        const response = await fetch("/api/auth/" + mode, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(credentials),
        }).catch(() => { throw new Error(unavailableMessage); });
        if (response.status === 401) throw new Error("Incorrect email or password.");
        if (response.status === 409) throw new Error("This email is already registered. Try signing in.");
        const data = await response.json().catch(() => null);
        if (response.status === 400) throw new Error(data?.error || "Check your details and try again.");
        if (!response.ok || !data?.user?.id || !data.token) throw new Error(unavailableMessage);
        sessionStorage.setItem(key, data.token);
        setSession({ user: data.user, token: data.token });
    }

    if (unavailable) return (
        <main role="alert">
            <p>We couldn't check your session.</p>
            <button onClick={() => window.location.reload()}>Retry</button>
            <button onClick={logout}>Sign out</button>
        </main>
    );

    return (
        <AuthContext.Provider value={{ session, restoring, authenticate, logout }}>
            {restoring ? <p role="status">Checking your session…</p> : children}
        </AuthContext.Provider>
    );
}
