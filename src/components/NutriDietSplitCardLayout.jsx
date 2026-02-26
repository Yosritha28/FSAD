// src/components/NutriDietSplitCardLayout.jsx
import React from "react";

export default function NutriDietSplitCardLayout({
  leftTitle,
  leftSubtitle,
  leftChildren,
  rightTitle,
  rightSubtitle,
  rightChildren,
}) {
  return (
    <div className="split-layout nd-split-page">
      <div className="nd-split-container">
        {/* Left side */}
        <div className="nd-left-side">
          <div className="nd-left-card">
            <h1 className="nd-left-title">{leftTitle}</h1>
            {leftSubtitle && (
              <p className="nd-left-subtitle">{leftSubtitle}</p>
            )}
            <div className="nd-left-content">{leftChildren}</div>
          </div>
        </div>

        {/* Right side */}
        <div className="nd-right-side">
          <div className="nd-right-card">
            {rightTitle && <h2 className="nd-right-title">{rightTitle}</h2>}
            {rightSubtitle && (
              <p className="nd-right-subtitle">{rightSubtitle}</p>
            )}
            <div className="nd-right-content">{rightChildren}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
