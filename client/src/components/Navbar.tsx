import { NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
    const { logout } = useAuth();

    return (
        <header className="navbar">
            <span className="logo">BillSplit</span>
            <nav>
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/profile">Profile</NavLink>
                <button className="button" onClick={logout}>Sign out</button>
            </nav>
        </header>
    );
}
