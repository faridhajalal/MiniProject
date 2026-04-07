import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function NavBar({ userName, cartCount, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/home" className="navbar-brand">
        🍛 Nadan Vibavaghal
      </Link>

      <div className="navbar-right">
        <span className="navbar-greeting">Hi, {userName} 👋</span>

        <Link to="/home" className="nav-link">Home</Link>
        <Link to="/profile" className="nav-link">Profile</Link>

        <Link to="/home" className="nav-cart">
          🛒
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </Link>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
