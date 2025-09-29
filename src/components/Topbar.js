import React from "react";

export default function Topbar({ onToggle }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="hamburger" onClick={onToggle} aria-label="Open menu">☰</button>

        <div className="search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" style={{ opacity: 0.6 }}>
            <path fill="#000" d="M21 21l-4.35-4.35" stroke="currentColor"></path>
          </svg>
          <input placeholder="Search documents, SOPs, directives..." />
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div className="small">Welcome, Guest</div>
        <div style={{ padding: "6px 10px", borderRadius: 999, background: "#eef2ff", color: "#3b82f6", fontWeight: 700, fontSize: 13 }}>
          Admin
        </div>
      </div>
    </header>
  );
}
