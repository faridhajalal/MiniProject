import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login({ onLogin }) {
  const [name, setName]         = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    onLogin(name.trim());
    navigate("/home");
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">
          <span className="food-emoji">🍛</span>
          <h1>Nadan Vibavaghal</h1>
          <p>Kerala's favourite flavours, delivered</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="login-label">Your Name</label>
          <input
            className="login-input"
            type="text"
            placeholder="e.g. Ananya"
            value={name}
            onChange={(e) => { setName(e.target.value); setError(""); }}
          />

          <label className="login-label">Email</label>
          <input
            className="login-input"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
          />

          <label className="login-label">Password</label>
          <input
            className="login-input"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(""); }}
          />

          {error && (
            <p style={{ color: "#c0392b", fontSize: "13px", marginTop: "10px" }}>
              ⚠️ {error}
            </p>
          )}

          <button className="login-btn" type="submit">
            Login & Order Now 🍃
          </button>
        </form>

        <p className="login-footer">
          🔒 Your data is safe with us
        </p>
      </div>
    </div>
  );
}
