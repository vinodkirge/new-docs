import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ onClose }) {
  const loc = useLocation();
  const [aiOpen, setAiOpen] = useState(false); // for dropdown toggle

  const items = [
    { to: "/", label: "Dashboard" },
    { to: "/upload", label: "Upload / Ingest" },
    { to: "/search", label: "Search & Filters" },
    { to: "/documents", label: "Employees-Detail" },
    { to: "/compliance", label: "Compliance" },
    { to: "/knowledge", label: "Knowledge Base" },
    { to: "/workflow", label: "Similar-Docs" },
    { to: "/analytics", label: "Analytics" },
    { to: "/integrations", label: "Integrations" },
    { to: "/users", label: "Users & Admin" },
    { to: "/reports", label: "Reports" },
    { to: "/settings", label: "Settings" },
    { to: "/help", label: "Help" },
  ];

  return (
    <div>
      {/* Brand Header */}
      <div className="brand">
        <div className="logo">K</div>
        <div>
          <div className="title">KMRL Docs</div>
          <div className="small">Document Intelligence</div>
        </div>
      </div>

      {/* Navigation */}
      <nav>

         <div
          className="ai-dropdown"
          style={{ marginTop: 12, cursor: "pointer" }}
        >
          <div
            onClick={() => setAiOpen(!aiOpen)}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontWeight: 600,
              padding: "6px 0",
            }}
          >
            <span>🤖 SourceWise-Docs</span>
            <span>{aiOpen ? "▲" : "▼"}</span>
          </div>

          {aiOpen && (
            <div style={{ marginLeft: 15, display: "flex", flexDirection: "column", gap: 6 }}>
              <Link
                to="/ai-agent/email"
                onClick={onClose}
                style={{ fontWeight: loc.pathname === "/ai-agent/email" ? 700 : 500 }}
              >
                📩 Email
              </Link>
              <Link
                to="/ai-agent/whatsapp"
                onClick={onClose}
                style={{ fontWeight: loc.pathname === "/ai-agent/whatsapp" ? 700 : 500 }}
              >
                💬 WhatsApp
              </Link>
              <Link
                to="/ai-agent/sharepoint"
                onClick={onClose}
                style={{ fontWeight: loc.pathname === "/ai-agent/sharepoint" ? 700 : 500 }}
              >
                📁 SharePoint
              </Link>
            </div>
          )}
        </div>
        {items.map(i => (
          <Link
            key={i.to}
            to={i.to}
            onClick={onClose}
            style={{ fontWeight: loc.pathname === i.to ? 700 : 500 }}
          >
            {i.label}
          </Link>
        ))}

        {/* 🌟 AI Agent Dropdown */}
       
      </nav>

      {/* Quick Actions */}
      <div style={{ marginTop: 18 }}>
        <div className="small">Quick actions</div>
        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          <Link to="/upload">
            <button className="btn primary">Ingest</button>
          </Link>
          <Link to="/documents">
            <button className="btn ghost">Documents</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
