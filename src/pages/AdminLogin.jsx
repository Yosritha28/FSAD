// src/pages/AdminLogin.jsx
import React, { useState } from "react";
import NutriDietSplitCardLayout from "../components/NutriDietSplitCardLayout";

export default function AdminLogin({ onBack, onAdminLogin }) {
  const [form, setForm] = useState({
    adminId: "",
    username: "",
    password: "",
    adminCode: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { adminId, username, password, adminCode } = form;
    if (!adminId || !username || !password || !adminCode) {
      alert("Please fill all admin fields.");
      return;
    }
    // simple front-end check; replace with real logic later
    onAdminLogin({ name: username });
  };

  return (
    <NutriDietSplitCardLayout
      leftTitle="Admin Login"
      leftSubtitle="For nutrition admins and supervisors."
      leftChildren={
        <>
          <p>
            Admins can configure age-wise nutrient targets and review user diet
            patterns to plan interventions.
          </p>
          <button className="btn-outline" onClick={onBack}>
            ← Back
          </button>
        </>
      }
      rightTitle="Sign in as Admin"
      rightSubtitle="Enter your admin credentials."
      rightChildren={
        <form onSubmit={handleSubmit}>
          <label className="input-label">Admin ID*</label>
          <input
            className="nd-input"
            name="adminId"
            value={form.adminId}
            onChange={handleChange}
          />

          <label className="input-label">User Name*</label>
          <input
            className="nd-input"
            name="username"
            value={form.username}
            onChange={handleChange}
          />

          <label className="input-label">Password*</label>
          <input
            className="nd-input"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />

          <label className="input-label">Admin Code*</label>
          <input
            className="nd-input"
            name="adminCode"
            value={form.adminCode}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="btn-secondary"
            style={{ width: "100%", marginTop: "12px" }}
          >
            Login
          </button>
        </form>
      }
    />
  );
}
