// src/components/Navbar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="logo">NutriDiet</span>
        <span className="navbar-tagline">
          Balanced nutrition tracking for kids & teens
        </span>
      </div>
      <div className="navbar-right">
        <span className="nav-user">
          <span className="role-pill">{user.role.toUpperCase()}</span>
          <span className="user-name">{user.name}</span>
        </span>
        <button
          className="btn-outline"
          onClick={() => {
            logout();
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
