import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <header className="navbar">
            <span className="logo">BillSplit</span>
            <nav>
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/register">Register</NavLink>
            </nav>
        </header>
    );
}

export default Navbar;