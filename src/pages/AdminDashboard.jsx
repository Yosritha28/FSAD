// src/pages/AdminDashboard.jsx
import React from "react";
import Navbar from "../components/Navbar";
import Layout from "../components/Layout";
import NutrientDataManager from "../components/NutrientDataManager";
import UserHealthTable from "../components/UserHealthTable";

export default function AdminDashboard() {
  return (
    <>
      <Navbar />
      <Layout>
        <div className="page admin-dashboard">
          <header className="page-header">
            <h2>NutriDiet – Admin Dashboard</h2>
            <p>
              Configure age‑wise nutrient targets and monitor user diet patterns
              to plan interventions.
            </p>
          </header>

          <div className="two-column">
            <div className="column">
              <NutrientDataManager />
            </div>
            <div className="column">
              <UserHealthTable />
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
