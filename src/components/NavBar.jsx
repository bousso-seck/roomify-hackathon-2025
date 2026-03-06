import { Link, useLocation } from "react-router-dom";
import React, { useState } from "react";
import './NavBar.css';

function NavBar() {
    const [isAuthenticated, setAuthenticated] = useState(true);
    const location = useLocation();

    const toggleAuthentication = () => {
        setAuthenticated(!isAuthenticated);
    };

    const isInnerPage = location.pathname === "/userHomepage" || location.pathname === "/matches";

    if (isInnerPage) {
        return (
            <nav className="navBar">
                <div className="navbar-left">
                    <Link to="/" className="nav-link"><h3>ROOMIFY</h3></Link>
                </div>
                <div className="navbar-links">
                    <Link to="/matches" className="nav-link">Matches</Link>
                    <Link to="/userHomepage" className="nav-link">User Homepage</Link>
                    <button onClick={toggleAuthentication}>
                        <Link to="/login" className="nav-link">Logout</Link>
                    </button>
                </div>
            </nav>
        );
    }

    if (isAuthenticated) {
        return (
            <nav className="navBar">
                <div className="navbar-left">
                    <Link to="/" className="nav-link"><h3>ROOMIFY</h3></Link>
                </div>
                <div className="navbar-links">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/matches" className="nav-link">Matches</Link>
                    <Link to="/userHomepage" className="nav-link">User Homepage</Link>
                    <button onClick={toggleAuthentication}>
                        <Link to="/login" className="nav-link">Logout</Link>
                    </button>
                </div>
            </nav>
        );
    }

    return (
        <nav className="navBar">
            <div className="navbar-left">
                <Link to="/" className="nav-link">Roomify</Link>
            </div>
            <div className="navbar-links">
                <Link to="/matches" className="nav-link">Matches</Link>
                <Link to="/signup" className="nav-link">Profile</Link>
                <button onClick={toggleAuthentication}>Login</button>
            </div>
        </nav>
    );
}

export default NavBar;
