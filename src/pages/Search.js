import React, { useState, useMemo } from "react";

const messages = [
  {
    id: 1,
    sender: "Rajesh Kumar",
    department: "Engineering",
    source: "Email",
    date: "2025-09-25",
    summary: "Urgent maintenance required at Aluva escalator. Deadline 2 days.",
    details: "Escalator vibration detected. Recommend shutdown and emergency inspection.",
    suggestions: [
      "Dispatch technician within 6 hours",
      "Notify operations team",
      "Log maintenance request in system",
    ],
  },
  {
    id: 2,
    sender: "Metro Bot",
    department: "Operations",
    source: "WhatsApp",
    date: "2025-09-26",
    summary: "Unplanned service delay reported on Line 2.",
    details: "Service disrupted for 20 minutes due to signal fault. RCA pending.",
    suggestions: [
      "Check signal logs from 08:00–08:30",
      "Escalate to signalling team",
      "Send passenger alert message",
    ],
  },
  {
    id: 3,
    sender: "Safety Audit System",
    department: "Safety",
    source: "SharePoint",
    date: "2025-09-20",
    summary: "Q3 Fire Safety Audit Report uploaded.",
    details: "Full fire safety audit report is ready for review. No critical issues found.",
    suggestions: [
      "Distribute report to all departments",
      "Prepare executive summary",
    ],
  },
  {
    id: 4,
    sender: "Anita Sharma",
    department: "Finance",
    source: "Email",
    date: "2025-09-24",
    summary: "Budget approval confirmed for signalling project.",
    details: "Approved ₹12,00,000 for phase-1. Proceed with PO issuance.",
    suggestions: ["Prepare PO", "Schedule vendor onboarding call"],
  },
  {
    id: 5,
    sender: "Manual Upload",
    department: "HR",
    source: "Manual Upload",
    date: "2025-09-23",
    summary: "Employee attendance report uploaded.",
    details: "Attendance report for September batch is uploaded.",
    suggestions: ["Verify missing records", "Send confirmation mail"],
  },
  {
    id: 6,
    sender: "Security Bot",
    department: "Compliance",
    source: "WhatsApp",
    date: "2025-09-28",
    summary: "Policy violation detected – unauthorized USB device connected.",
    details: "Security policy breach at depot workstation. Review incident log.",
    suggestions: ["Isolate affected system", "Notify IT security team"],
  },
];

export default function SearchFilter() {
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);

  const departments = ["Engineering", "Operations", "Safety", "Finance", "HR", "Compliance"];

  const filtered = useMemo(() => {
    return messages.filter(
      (m) =>
        (selectedDept ? m.department === selectedDept : true) &&
        (search
          ? m.sender.toLowerCase().includes(search.toLowerCase()) ||
            m.summary.toLowerCase().includes(search.toLowerCase()) ||
            m.department.toLowerCase().includes(search.toLowerCase())
          : true)
    );
  }, [search, selectedDept]);

  return (
    <div style={{ padding: "28px", background: "#F3F4F6", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      <h1 style={{ fontSize: "28px", color: "#1F2937", marginBottom: "8px" }}>🔎 Search & Filter</h1>
      <p style={{ color: "#4B5563", marginBottom: "20px" }}>
        All Documents here.
      </p>

      {/* Department Filters */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}>
        <button
          onClick={() => setSelectedDept("")}
          style={{
            padding: "8px 14px",
            borderRadius: "20px",
            border: "1px solid #D1D5DB",
            background: selectedDept === "" ? "#2563EB" : "#fff",
            color: selectedDept === "" ? "#fff" : "#374151",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          All
        </button>
        {departments.map((d) => (
          <button
            key={d}
            onClick={() => setSelectedDept(d)}
            style={{
              padding: "8px 14px",
              borderRadius: "20px",
              border: "1px solid #D1D5DB",
              background: selectedDept === d ? "#2563EB" : "#fff",
              color: selectedDept === d ? "#fff" : "#374151",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by sender, summary, or department..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid #D1D5DB",
          fontSize: "16px",
          marginBottom: "28px",
          boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
        }}
      />

      {/* Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "18px" }}>
        {filtered.map((m) => (
          <div
            key={m.id}
            onClick={() => setSelectedMessage(m)}
            style={{
              background: "#fff",
              borderRadius: "14px",
              padding: "20px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              cursor: "pointer",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <h3 style={{ margin: "0 0 6px", color: "#111827", fontSize: "18px" }}>{m.sender}</h3>
            <p style={{ margin: "4px 0", fontSize: "14px", color: "#4B5563" }}>
              📁 <b>{m.department}</b> • 📨 {m.source}
            </p>
            <p style={{ margin: "4px 0", fontSize: "14px", color: "#6B7280" }}>📅 {m.date}</p>
            <p style={{ marginTop: "10px", fontSize: "15px", color: "#1F2937", lineHeight: "1.5" }}>{m.summary}</p>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ marginTop: "40px", textAlign: "center", color: "#9CA3AF", fontSize: "18px" }}>
          No messages found for this filter.
        </p>
      )}

      {/* Popup Modal */}
      {selectedMessage && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={() => setSelectedMessage(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "16px",
              width: "600px",
              maxWidth: "90%",
              boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
              position: "relative",
            }}
          >
            <button
              onClick={() => setSelectedMessage(null)}
              style={{
                position: "absolute",
                top: "14px",
                right: "18px",
                fontSize: "20px",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#6B7280",
              }}
            >
              ✖
            </button>

            <h2 style={{ margin: "0 0 10px", color: "#1F2937" }}>{selectedMessage.sender}</h2>
            <p style={{ margin: "6px 0", color: "#4B5563" }}>
              📁 <b>{selectedMessage.department}</b> • 📨 {selectedMessage.source} • 📅 {selectedMessage.date}
            </p>

            <div style={{ marginTop: "18px", fontSize: "15px", lineHeight: "1.6", color: "#111827" }}>
              <h3 style={{ marginBottom: "6px" }}>📄 Full Message:</h3>
              <p>{selectedMessage.details}</p>
            </div>

            <div style={{ marginTop: "20px" }}>
              <h3 style={{ marginBottom: "8px", color: "#1F2937" }}>🤖 AI Suggestions:</h3>
              <ul style={{ margin: 0, paddingLeft: "20px", color: "#374151" }}>
                {selectedMessage.suggestions.map((s, i) => (
                  <li key={i} style={{ marginBottom: "6px" }}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: "24px", display: "flex", gap: "10px" }}>
              <button
                style={{
                  padding: "10px 16px",
                  background: "#2563EB",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                ⤓ Download Report
              </button>
              <button
                style={{
                  padding: "10px 16px",
                  background: "#10B981",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                ✅ Mark Resolved
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
