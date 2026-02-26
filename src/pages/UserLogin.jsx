// src/pages/UserLogin.jsx
import React, { useState } from "react";
import NutriDietSplitCardLayout from "../components/NutriDietSplitCardLayout";

export default function UserLogin({ onBack, onUserLogin }) {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { username, password } = form;
    if (!username || !password) {
      alert("Please enter user name and password.");
      return;
    }
    onUserLogin({ name: username });
  };

  return (
    <NutriDietSplitCardLayout
      leftTitle="User Login"
      leftSubtitle="Access your NutriDiet dashboard."
      leftChildren={
        <>
          <p>
            Log in to enter daily meals, monitor nutrient intake and view diet
            recommendations.
          </p>
          <button className="btn-outline" onClick={onBack}>
            ← Back
          </button>
        </>
      }
      rightTitle="Sign in as User"
      rightSubtitle="Enter your credentials to continue."
      rightChildren={
        <form onSubmit={handleSubmit}>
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

          <button
            type="submit"
            className="btn-primary"
            style={{ width: "100%", marginTop: "12px" }}
          >
            Login
          </button>
        </form>
      }
    />
  );
}
