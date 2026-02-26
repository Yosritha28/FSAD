// src/pages/LoginChoice.jsx
import React from "react";
import NutriDietSplitCardLayout from "../components/NutriDietSplitCardLayout";

export default function LoginChoice({ onUserLoginClick, onAdminLoginClick, onBack }) {
  return (
    <NutriDietSplitCardLayout
      leftTitle="NutriDiet Login"
      leftSubtitle="Choose how you want to access the app."
      leftChildren={
        <>
          <p>
            Admins manage nutrient data and monitor users. Users enter daily
            diet details and see personalised recommendations.
          </p>
          <button
            className="btn-outline"
            style={{ marginTop: "12px" }}
            onClick={onBack}
          >
            ← Back to Home
          </button>
        </>
      }
      rightTitle="Select role to continue"
      rightSubtitle="Pick the login type to proceed."
      rightChildren={
        <>
          <button
            className="btn-primary"
            style={{ width: "100%", marginBottom: "10px" }}
            onClick={onUserLoginClick}
          >
            Login as User
          </button>
          <button
            className="btn-secondary"
            style={{ width: "100%" }}
            onClick={onAdminLoginClick}
          >
            Login as Admin
          </button>
        </>
      }
    />
  );
}
