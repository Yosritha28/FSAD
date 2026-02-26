// src/components/Register.jsx
import React, { useState } from "react";
import NutriDietSplitCardLayout from "./NutriDietSplitCardLayout";

export default function Register({ onBack, onRegister }) {
  const [form, setForm] = useState({
    fullName: "",
    age: "",
    gender: "",
    height: "",
    weight: "",
    email: "",
    password: "",
    mobile: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullName, age, gender, height, weight, email, password } = form;
    if (!fullName || !age || !gender || !height || !weight || !email || !password) {
      alert("Please fill all required fields (mobile is optional).");
      return;
    }
    onRegister(form); // send full user data
  };

  return (
    <NutriDietSplitCardLayout
      leftTitle="User Registration"
      leftSubtitle="Create your NutriDiet profile."
      leftChildren={
        <>
          <p>
            Provide your basic details so NutriDiet can better estimate your
            nutrient needs and track your diet.
          </p>
          <button className="btn-outline" onClick={onBack}>
            ← Back
          </button>
        </>
      }
      rightTitle="Create NutriDiet account"
      rightSubtitle="All fields marked * are required."
      rightChildren={
        <form onSubmit={handleSubmit}>
          <label className="input-label">Full Name*</label>
          <input
            className="nd-input"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
          />

          <label className="input-label">Age*</label>
          <input
            className="nd-input"
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
          />

          <label className="input-label">Gender*</label>
          <select
            className="nd-input"
            name="gender"
            value={form.gender}
            onChange={handleChange}
          >
            <option value="">Select gender</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>

          <label className="input-label">Height (cm)*</label>
          <input
            className="nd-input"
            type="number"
            name="height"
            value={form.height}
            onChange={handleChange}
          />

          <label className="input-label">Weight (kg)*</label>
          <input
            className="nd-input"
            type="number"
            name="weight"
            value={form.weight}
            onChange={handleChange}
          />

          <label className="input-label">Email*</label>
          <input
            className="nd-input"
            type="email"
            name="email"
            value={form.email}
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

          <label className="input-label">Mobile (optional)</label>
          <input
            className="nd-input"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="btn-primary"
            style={{ width: "100%", marginTop: "12px" }}
          >
            Register & Go to Dashboard
          </button>
        </form>
      }
    />
  );
}
