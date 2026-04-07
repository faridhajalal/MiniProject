import React from "react";
import { useNavigate } from "react-router-dom";

const ORDERS = [
  { id: 1, item: "Chatti Chorru",   date: "05 Apr 2026", status: "Delivered" },
  { id: 2, item: "Kappayum Meen",   date: "03 Apr 2026", status: "Delivered" },
  { id: 3, item: "Sadhya",          date: "28 Mar 2026", status: "Cancelled" },
];

export default function Profile({ userName, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <div className="profile-page">

      <div className="profile-hero">
        <img
          className="profile-avatar"
          src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
          alt="avatar"
        />
        <h2>{userName}</h2>
        <p>Kerala Food Lover 🌶️</p>
        <span className="profile-badge">⭐ Regular Customer</span>
      </div>

      <p className="profile-section-title">📦 Order History</p>

      {ORDERS.map((o) => (
        <div className="order-card" key={o.id}>
          <div>
            <h4>{o.item}</h4>
            <p>{o.date}</p>
          </div>
          <span className={`status-badge ${o.status === "Delivered" ? "status-delivered" : "status-cancelled"}`}>
            {o.status}
          </span>
        </div>
      ))}

      <button className="logout-page-btn" onClick={handleLogout}>
        🚪 Logout
      </button>
    </div>
  );
}
