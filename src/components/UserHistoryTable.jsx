// src/components/UserHistoryTable.jsx
import React from "react";

export default function UserHistoryTable({ history }) {
  if (!history.length) return null;

  return (
    <div className="card">
      <h3>Diet History (this session)</h3>
      <table className="summary-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Age Group</th>
            <th>Fruits</th>
            <th>Veg</th>
            <th>Milk</th>
            <th>Junk</th>
          </tr>
        </thead>
        <tbody>
          {history.map((e, idx) => (
            <tr key={idx}>
              <td>{e.date}</td>
              <td>{e.ageGroup}</td>
              <td>{e.fruits}</td>
              <td>{e.vegetables}</td>
              <td>{e.milk}</td>
              <td>{e.junk}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
