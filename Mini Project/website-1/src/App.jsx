import React, { useState } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import "./App.css";

import Login from "./components/Login.jsx";
import Home from "./pages/Home.jsx";
import Profile from "./pages/Profile.jsx";
import NavBar from "./components/Navbar.jsx";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [cart, setCart] = useState([]);
  const location = useLocation();

  const handleLogin = (name) => {
    setIsLoggedIn(true);
    setUserName(name);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("");
    setCart([]);
  };

  const isLoginPage = location.pathname === "/login";

  return (
    <>
      {isLoggedIn && !isLoginPage && (
        <NavBar
          userName={userName}
          cartCount={cart.length}
          onLogout={handleLogout}
        />
      )}

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route
          path="/login"
          element={
            isLoggedIn
              ? <Navigate to="/home" />
              : <Login onLogin={handleLogin} />
          }
        />

        <Route
          path="/home"
          element={
            isLoggedIn
              ? <Home cart={cart} setCart={setCart} userName={userName} />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/profile"
          element={
            isLoggedIn
              ? <Profile userName={userName} onLogout={handleLogout} />
              : <Navigate to="/login" />
          }
        />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </>
  );
}
