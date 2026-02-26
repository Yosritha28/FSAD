// src/pages/AuthWrapper.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Landing from "./Landing";
import LoginChoice from "./LoginChoice";
import UserLogin from "./UserLogin";
import AdminLogin from "./AdminLogin";
import Register from "../components/Register";

export default function AuthWrapper() {
  const [screen, setScreen] = useState("home"); // "home" | "loginChoice" | "userLogin" | "adminLogin" | "register"
  const { loginAsUser, loginAsAdmin } = useAuth();
  const navigate = useNavigate();

  // after admin login
  const handleAdminLogin = ({ name }) => {
    loginAsAdmin(name || "Admin");
    navigate("/admin");
  };

  // after user login
  const handleUserLogin = ({ name }) => {
    loginAsUser(name || "User");
    navigate("/user");
  };

  // after registration (full data)
  const handleRegister = (userData) => {
    loginAsUser(userData.fullName || "New User");
    navigate("/user");
  };

  if (screen === "loginChoice") {
    return (
      <LoginChoice
        onBack={() => setScreen("home")}
        onUserLoginClick={() => setScreen("userLogin")}
        onAdminLoginClick={() => setScreen("adminLogin")}
      />
    );
  }

  if (screen === "userLogin") {
    return (
      <UserLogin
        onBack={() => setScreen("loginChoice")}
        onUserLogin={handleUserLogin}
      />
    );
  }

  if (screen === "adminLogin") {
    return (
      <AdminLogin
        onBack={() => setScreen("loginChoice")}
        onAdminLogin={handleAdminLogin}
      />
    );
  }

  if (screen === "register") {
    return (
      <Register
        onBack={() => setScreen("home")}
        onRegister={handleRegister}
      />
    );
  }

  // default: home (Landing)
  return (
    <Landing
      onGoToLogin={() => setScreen("loginChoice")}
      onGoToRegister={() => setScreen("register")}
    />
  );
}
