// src/components/Layout.jsx
import React from "react";

export default function Layout({ children }) {
  return (
    <div className="app-bg">
      <div className="app-container">{children}</div>
    </div>
  );
}
