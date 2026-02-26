// src/components/UserHealthTable.jsx
import React from "react";

const sample = [
  {
    name: "Child A",
    ageGroup: "10-13",
    deficit: "Low fruits, low calcium",
    lastUpdated: "2026-02-20",
  },
  {
    name: "Child B",
    ageGroup: "14-18",
    deficit: "High junk intake",
    lastUpdated: "2026-02-21",
  },
];

export default function UserHealthTable() {
  return (
    <div className="card">
      <h3>User Health Overview</h3>
      <table className="summary-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age Group</th>
            <th>Detected Issue</th>
            <th>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {sample.map((u, idx) => (
            <tr key={idx}>
              <td>{u.name}</td>
              <td>{u.ageGroup}</td>
              <td>{u.deficit}</td>
              <td>{u.lastUpdated}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
