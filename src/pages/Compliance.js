import React, { useState } from "react";

export default function ComplianceSection() {
  const [selected, setSelected] = useState(null);

  const complianceData = [
    {
      id: 1,
      title: "Fire Safety Compliance - Depot",
      department: "Safety",
      risk: "High",
      status: "Pending",
      date: "2025-09-25",
      summary: "Fire safety audit overdue for depot facility. Immediate review required.",
      aiInsights: "High fire hazard detected. Recommend urgent inspection and staff training within 3 days.",
      timeline: [
        { date: "2025-09-01", event: "Audit scheduled" },
        { date: "2025-09-15", event: "Audit postponed due to staff shortage" },
        { date: "2025-09-25", event: "Compliance deadline approaching" },
      ],
    },
    {
      id: 2,
      title: "Data Privacy Policy Update",
      department: "IT",
      risk: "Medium",
      status: "Under Review",
      date: "2025-09-20",
      summary: "GDPR compliance document update pending legal review.",
      aiInsights: "Recommend final legal review before October 5th to avoid non-compliance fines.",
      timeline: [
        { date: "2025-08-30", event: "Draft prepared" },
        { date: "2025-09-10", event: "Submitted to legal team" },
        { date: "2025-09-20", event: "Pending final approval" },
      ],
    },
    {
      id: 3,
      title: "PPE Usage Monitoring",
      department: "Operations",
      risk: "Low",
      status: "Compliant",
      date: "2025-09-15",
      summary: "All stations reported full PPE compliance for Q3.",
      aiInsights: "Low risk. Consider quarterly refresher training for continued compliance.",
      timeline: [
        { date: "2025-08-01", event: "Audit initiated" },
        { date: "2025-08-20", event: "Mid-term review" },
        { date: "2025-09-15", event: "Compliance confirmed" },
      ],
    },
  ];

  const getRiskColor = (risk) => {
    if (risk === "High") return "#ff4d4f";
    if (risk === "Medium") return "#faad14";
    return "#52c41a";
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ fontSize: "26px", marginBottom: "20px" }}>Compliance Overview ⚖️</h2>

      {/* Cards Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        {complianceData.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelected(item)}
            style={{
              background: "#fff",
              border: `2px solid ${getRiskColor(item.risk)}`,
              borderRadius: "12px",
              padding: "20px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "8px" }}>
              {item.title}
            </div>
            <p style={{ margin: "4px 0" }}>
              📅 <b>Date:</b> {item.date}
            </p>
            <p style={{ margin: "4px 0" }}>
              🏢 <b>Department:</b> {item.department}
            </p>
            <p style={{ margin: "4px 0", color: getRiskColor(item.risk), fontWeight: "bold" }}>
              ⚠️ Risk: {item.risk}
            </p>
            <p style={{ margin: "4px 0" }}>
              📊 <b>Status:</b> {item.status}
            </p>
            <p style={{ marginTop: "10px", color: "#555" }}>{item.summary}</p>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {selected && (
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
          onClick={() => setSelected(null)}
        >
          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "12px",
              width: "500px",
              maxHeight: "90vh",
              overflowY: "auto",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              style={{
                position: "absolute",
                top: "10px",
                right: "15px",
                fontSize: "20px",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              ✖
            </button>
            <h2 style={{ marginBottom: "10px" }}>{selected.title}</h2>
            <p><b>Department:</b> {selected.department}</p>
            <p><b>Date:</b> {selected.date}</p>
            <p><b>Status:</b> {selected.status}</p>
            <p><b>Risk Level:</b> {selected.risk}</p>
            <hr style={{ margin: "15px 0" }} />
            <h3>🧠 AI Insights</h3>
            <p style={{ color: "#333", background: "#f5f5f5", padding: "10px", borderRadius: "8px" }}>
              {selected.aiInsights}
            </p>
            <hr style={{ margin: "15px 0" }} />
            <h3>📜 Timeline</h3>
            <ul style={{ paddingLeft: "20px" }}>
              {selected.timeline.map((t, i) => (
                <li key={i} style={{ marginBottom: "6px" }}>
                  <b>{t.date}:</b> {t.event}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
