// src/components/NutrientDataManager.jsx
import React, { useState } from "react";

export default function NutrientDataManager() {
  const [rda, setRda] = useState({
    "5-9": { calories: 1600, iron: 10, calcium: 800 },
    "10-13": { calories: 2000, iron: 12, calcium: 1000 },
    "14-18": { calories: 2200, iron: 15, calcium: 1200 },
  });

  return (
    <div className="card">
      <h3>Recommended Nutrient Data (RDA)</h3>
      <table className="summary-table">
        <thead>
          <tr>
            <th>Age Group</th>
            <th>Calories</th>
            <th>Iron (mg)</th>
            <th>Calcium (mg)</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(rda).map(([age, val]) => (
            <tr key={age}>
              <td>{age}</td>
              <td>{val.calories}</td>
              <td>{val.iron}</td>
              <td>{val.calcium}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ fontSize: "0.9rem", marginTop: 8 }}>
        * In later reviews, this section can allow editing and saving updated RDA
        values.
      </p>
    </div>
  );
}
