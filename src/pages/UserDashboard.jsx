// src/pages/UserDashboard.jsx
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import NutriDietSplitCardLayout from "../components/NutriDietSplitCardLayout";
import DietForm from "../components/DietForm";
import NutrientSummary from "../components/NutrientSummary";
import Recommendations from "../components/Recommendations";
import UserHistoryTable from "../components/UserHistoryTable";

export default function UserDashboard() {
  const [todayEntry, setTodayEntry] = useState(null);
  const [history, setHistory] = useState([]);

  const handleDietSubmit = (entry) => {
    setTodayEntry(entry);
    setHistory((prev) => [...prev, entry]);
  };

  return (
    <>
      <Navbar />
      <div className="user-dashboard-bg">
        <NutriDietSplitCardLayout
          leftTitle="Your daily Nutri snapshot"
          leftSubtitle="See how balanced your meals are today."
          leftChildren={
            <>
              {todayEntry ? (
                <>
                  <NutrientSummary entry={todayEntry} />
                  <Recommendations entry={todayEntry} />
                </>
              ) : (
                <div className="nd-left-placeholder">
                  <h3>Start by adding today’s meals</h3>
                  <p>
                    Fill the form on the right to calculate if your fruits,
                    veggies, milk, and snacks are in a healthy range.
                  </p>
                </div>
              )}
            </>
          }
          rightTitle="Log today’s meals"
          rightSubtitle="Fill in quick details to analyse nutrient balance."
          rightChildren={
            <>
              <DietForm onSubmit={handleDietSubmit} />
            </>
          }
        />
        <div className="nd-history-strip">
          <UserHistoryTable history={history} />
        </div>
      </div>
    </>
  );
}
