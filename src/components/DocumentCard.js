import React from "react";

export default function DocumentCard({ doc, onOpen }) {
  return (
    <div className="card" style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ flex: 1 }}>
        <div className="doc-title">{doc.title}</div>
        <div className="doc-snippet">{doc.summary || "No summary available."}</div>
        <div style={{ marginTop: 8 }}>
          <span style={{ padding: "6px 8px", borderRadius: 999, background: "#eef2ff", color: "#3730a3", fontSize: 12 }}>{doc.language || "EN"}</span>
          <span className="small" style={{ marginLeft: 8 }}>{(doc.tags || []).join(", ")}</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <button className="btn ghost" onClick={() => onOpen(doc)}>Open</button>
        <button className="btn primary">Route</button>
      </div>
    </div>
  );
}
