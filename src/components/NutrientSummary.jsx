// src/components/NutrientSummary.jsx
import React from "react";

export default function NutrientSummary({ entry }) {
  const recommended = {
    fruits: 2,
    vegetables: 3,
    milk: 2,
    junk: 1,
  };

  const getStatus = (value, target, invert = false) => {
    if (!invert) {
      if (value >= target) return "OK";
      if (value >= target * 0.7) return "Slightly Low";
      return "Low";
    }
    // for junk (less is better)
    if (value <= target) return "OK";
    if (value <= target + 1) return "Slightly High";
    return "High";
  };

  return (
    <div className="card">
      <h3>Nutrient Intake Summary</h3>
      <table className="summary-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Today</th>
            <th>Recommended</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fruits</td>
            <td>{entry.fruits}</td>
            <td>{recommended.fruits}</td>
            <td>{getStatus(entry.fruits, recommended.fruits)}</td>
          </tr>
          <tr>
            <td>Vegetables</td>
            <td>{entry.vegetables}</td>
            <td>{recommended.vegetables}</td>
            <td>{getStatus(entry.vegetables, recommended.vegetables)}</td>
          </tr>
          <tr>
            <td>Milk / Curd</td>
            <td>{entry.milk}</td>
            <td>{recommended.milk}</td>
            <td>{getStatus(entry.milk, recommended.milk)}</td>
          </tr>
          <tr>
            <td>Junk Snacks</td>
            <td>{entry.junk}</td>
            <td>{recommended.junk}</td>
            <td>{getStatus(entry.junk, recommended.junk, true)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
