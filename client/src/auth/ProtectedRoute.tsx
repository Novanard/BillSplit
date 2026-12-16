import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute() {
    const { session } = useAuth();
    const location = useLocation();
    if (!session) return <Navigate to="/login" replace state={{ from: location }} />;
    return (
        <>
            <Navbar />
            <main className="container">
                {location.state?.denied && <p role="alert">Only apartment admins can open that page.</p>}
                <Outlet />
            </main>
        </>
    );
}

export function AdminRoute() {
    const { id } = useParams();
    if (!id || !/^[1-9]\d*$/.test(id)) return <Navigate to="/dashboard" replace />;
    return <AdminCheck key={id} id={id} />;
}

function AdminCheck({ id }: { id: string }) {
    const { session, logout } = useAuth();
    const [access, setAccess] = useState<"checking" | "allowed" | "denied" | "error">("checking");

    useEffect(() => {
        const controller = new AbortController();
        fetch("/api/apartments/" + id, {
            headers: { Authorization: "Bearer " + session?.token },
            signal: controller.signal,
        }).then(async response => {
            if (controller.signal.aborted) return;
            if (response.status === 401) return logout();
            if (response.status === 403 || response.status === 404) return setAccess("denied");
            if (!response.ok) throw new Error();
            const apartment = await response.json();
            const isAdmin = String(apartment.id) === id && apartment.role === "admin";
            setAccess(isAdmin ? "allowed" : "denied");
        }).catch(() => {
            if (!controller.signal.aborted) setAccess("error");
        });
        return () => controller.abort();
    }, [id, session, logout]);

    if (access === "checking") return <p role="status">Checking apartment access…</p>;
    if (access === "error") return <p role="alert">Could not check apartment access. Please reload.</p>;
    if (access === "denied") return <Navigate to="/dashboard" replace state={{ denied: true }} />;
    return <Outlet />;
}
