import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";
import "./auth.css";

function TransferExample() {
    return (
        <aside className="example">
            <div>
                <span className="eyebrow">Settlement preview</span>
                <h2>Everyone paid for something.<br /><em>Who owes what?</em></h2>
                <svg viewBox="0 0 420 260" role="img" aria-label="Omer pays Dani 260 shekels. Shira pays Dani 80 and Khalil 40.">
                    <g fill="none" strokeWidth="2">
                        <path stroke="#404459" strokeDasharray="4 6" d="M46 70L374 190M46 70V190M374 70V190" />
                        <path stroke="#d6ff38" d="M46 70Q210 -14 374 70M46 190Q235 244 374 70" />
                        <path stroke="#a598ff" d="M46 190Q210 274 374 190" />
                    </g>
                    <g textAnchor="middle" dominantBaseline="central">
                        {["O", "D", "S", "K"].map((letter, i) => (
                            <g key={letter} transform={`translate(${i % 2 ? 374 : 46} ${i < 2 ? 70 : 190})`}>
                                <circle r="32" strokeWidth="2" stroke={["#ff905e","#d6ff38","#ff905e","#a598ff"][i]}
                                    fill={["#311f1e","#242d12","#311f1e","#26213e"][i]} />
                                <text fill="white" fontWeight="bold" fontSize="18">{letter}</text>
                            </g>
                        ))}
                        <g fill="#c2c6d4" fontSize="14">
                            <text x="210" y="12">₪260</text>
                            <text x="231" y="151">₪80</text>
                            <text x="210" y="249">₪40</text>
                        </g>
                    </g>
                </svg>
                <div className="stats">
                    <div><strong>4</strong>Roommates</div>
                    <div><strong>3</strong>Transfers</div>
                    <div><strong>₪0</strong>Left to settle</div>
                </div>
            </div>
        </aside>
    );
}

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
    const register = mode === "register";
    const { session, authenticate } = useAuth();
    const { state } = useLocation();
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    if (session) return <Navigate to={state?.from ?? "/dashboard"} replace />;

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const name = String(form.get("name") ?? "").trim();
        const email = String(form.get("email")).trim();
        const password = String(form.get("password"));
        if (register && name.length < 2) return setError("Enter at least 2 characters for your name.");
        if (register && (password.length < 8 || !/\d/.test(password))) {
            return setError("Use at least 8 characters, including a number.");
        }
        if (register && password !== form.get("confirm")) return setError("Passwords do not match.");
        setBusy(true);
        setError("");
        try {
            const credentials = register ? { name, email, password } : { email, password };
            await authenticate(mode, credentials);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Please try again.");
        } finally {
            setBusy(false);
        }
    }

    return (
        <main className="auth">
            <section className="access">
                <div className="brand"><span aria-hidden="true">+</span>BillSplit</div>
                <form onSubmit={submit}>
                    <nav aria-label="Account">
                        <Link to="/login" state={state} aria-current={!register ? "page" : undefined}>Sign in</Link>
                        <Link to="/register" state={state} aria-current={register ? "page" : undefined}>Register</Link>
                    </nav>
                    <h1>{register ? "Create your account" : "Welcome back"}</h1>
                    <p>{register ? "Start a shared apartment or join your roommates." : "Sign in to see your expenses and balances."}</p>
                    {register && <label>Full name<input name="name" autoComplete="name" maxLength={80} required placeholder="Alex Cohen" /></label>}
                    <label>Email<input type="email" name="email" autoComplete="email" maxLength={120} required placeholder="name@example.com" /></label>
                    <label>Password
                        <input type="password" name="password" autoComplete={register ? "new-password" : "current-password"}
                            placeholder="Enter your password" required />
                        {register && <small>At least 8 characters, including a number.</small>}
                    </label>
                    {register && <label>Confirm password<input type="password" name="confirm" autoComplete="new-password" required placeholder="Repeat your password" /></label>}
                    {error && <p role="alert">{error}</p>}
                    <button disabled={busy}>{busy ? "Please wait…" : register ? "Create account" : "Sign in"}</button>
                    <footer>
                        {register ? "Already have an account? " : "New to BillSplit? "}
                        <Link to={register ? "/login" : "/register"} state={state}>{register ? "Sign in" : "Create an account"}</Link>
                    </footer>
                </form>
            </section>
            <TransferExample />
        </main>
    );
}
