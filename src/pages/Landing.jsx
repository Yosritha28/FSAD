// src/pages/Landing.jsx
import React from "react";
import NutriDietSplitCardLayout from "../components/NutriDietSplitCardLayout";

export default function Landing({ onGoToLogin, onGoToRegister }) {
  return (
    <NutriDietSplitCardLayout
      leftTitle="NutriDiet"
      leftSubtitle="Balance diets. Detect nutrient deficits early."
      leftChildren={
        <p>
          A web app to track children’s meals, find nutrient gaps, and suggest
          better diet plans for growing bodies and minds.
        </p>
      }
      rightTitle="Welcome to NutriDiet"
      rightSubtitle="Get started by logging in or creating a new account."
      rightChildren={
        <>
          <button
            className="btn-primary"
            style={{ width: "100%", marginBottom: "10px" }}
            onClick={onGoToLogin}
          >
            Login
          </button>
          <button
            className="btn-secondary"
            style={{ width: "100%" }}
            onClick={onGoToRegister}
          >
            Register
          </button>
        </>
      }
    />
  );
}
