// src/components/DietForm.jsx
import React, { useState } from "react";

export default function DietForm({ onSubmit }) {
  const [ageGroup, setAgeGroup] = useState("10-13");
  const [meal, setMeal] = useState("");
  const [fruits, setFruits] = useState(0);
  const [vegetables, setVegetables] = useState(0);
  const [milk, setMilk] = useState(0);
  const [junk, setJunk] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const entry = {
      date: new Date().toLocaleDateString(),
      ageGroup,
      meal,
      fruits: Number(fruits),
      vegetables: Number(vegetables),
      milk: Number(milk),
      junk: Number(junk),
    };
    onSubmit(entry);
  };

  return (
    <form className="card card-form" onSubmit={handleSubmit}>
      <h3>Enter Today’s Diet</h3>
      <div className="form-row">
        <label>
          Age group
          <select
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value)}
          >
            <option value="5-9">5–9 years</option>
            <option value="10-13">10–13 years</option>
            <option value="14-18">14–18 years</option>
          </select>
        </label>
      </div>

      <div className="form-row">
        <label>
          Meals description
          <input
            type="text"
            value={meal}
            onChange={(e) => setMeal(e.target.value)}
            placeholder="E.g., rice, dal, egg, milk"
          />
        </label>
      </div>

      <div className="grid-4">
        <label>
          Fruit portions
          <input
            type="number"
            value={fruits}
            onChange={(e) => setFruits(e.target.value)}
            min="0"
          />
        </label>
        <label>
          Veg portions
          <input
            type="number"
            value={vegetables}
            onChange={(e) => setVegetables(e.target.value)}
            min="0"
          />
        </label>
        <label>
          Milk/curd cups
          <input
            type="number"
            value={milk}
            onChange={(e) => setMilk(e.target.value)}
            min="0"
          />
        </label>
        <label>
          Junk snacks
          <input
            type="number"
            value={junk}
            onChange={(e) => setJunk(e.target.value)}
            min="0"
          />
        </label>
      </div>

      <button type="submit" className="btn-primary full-width">
        Analyze Diet
      </button>
    </form>
  );
}
