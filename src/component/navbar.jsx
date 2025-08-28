/* navbar.jsx */
import React from "react";
import Home from "../pages/homepage";
import Contact from "../pages/contact";
import About from "../pages/about";
import { Link, useNavigate } from "react-router-dom";
import "../assets/css/navbar.css";
import logoImg from "../assets/images/logo.png";

const LOGOUT_URL = "http://127.0.0.1:8000/authentication/logout/"; 

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const access = localStorage.getItem("accessToken");
    const refresh = localStorage.getItem("refreshToken");

    try {
      await fetch(LOGOUT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(access ? { Authorization: `Bearer ${access}` } : {}),
        },
        // cookie/session auth for logout, also add:
        // credentials: "include",
        body: JSON.stringify(
          refresh
            ? { refresh } // DRF SimpleJWT blacklist style
            : {}          // empty if your endpoint doesn't require a body
        ),
      });
    } catch (_) {
      // ignore network errors on logout
    } finally {
      // clear client auth state and go to Sign In
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      navigate("/signin");
    }
  };

  return (
    <nav className="nav">
      <div className="nav-container">
        {/* Logo (image + text) */}
        <Link to="/" className="logo">
          <img src={logoImg} alt="XARVIS logo" className="logo-img" />
          <span className="logo-text">XARVIS</span>
        </Link>

        {/* Centered Navigation Links */}
        <div className="center-links">
          <Link to="/home" className="link">Home</Link>
          <Link to="/contact" className="link">Contact</Link>
          <Link to="/about" className="link">About</Link>
        </div>

        {/* Sign Out button */}
        <div>
          <button type="button" className="btn" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
