// src/pages/EmailAgent.js
import React, { useState, useMemo } from "react";

/*
  Final EmailAgent page
  - Light theme
  - Search + filters (department, risk, status, date range)
  - Top summary stats
  - Expandable cards (inline) with full details + AI suggestion + actions
  - Pure inline CSS
*/

const dummyEmails = [
  {
    id: 1,
    sender: "Rajesh Kumar",
    date: "2025-09-25",
    department: "Engineering",
    risk: "High",
    status: "Pending",
    subject: "Escalator maintenance required - Aluva",
    summary:
      "Urgent maintenance required at Aluva station escalator. Field team found abnormal vibrations and missing fasteners. Deadline: 2 days. Action: engineering & operations to coordinate immediate inspection.",
    body:
      "Full content: Observed abnormal vibrations during routine check. Photos attached. Recommend immediate shutdown of the escalator section until inspection and replacement of worn fasteners. Impact: passengers may experience safety risk. Suggested priority: HIGH.",
    suggestions: [
      "Assign on-call engineer to inspect within 6 hours",
      "Raise a work order in Maximo",
      "Notify station manager and temporarily close the escalator if needed",
    ],
  },
  {
    id: 2,
    sender: "Anita Sharma",
    date: "2025-09-24",
    department: "Finance",
    risk: "Medium",
    status: "Completed",
    subject: "Budget approval - signaling project",
    summary: "Budget approval for new signaling project confirmed. Next: vendor onboarding and PO issuance.",
    body:
      "Full content: The executive committee approved ₹12,00,000 for initial phase. Please prepare vendor contracts and payment schedule.",
    suggestions: ["Prepare PO for vendor", "Schedule kick-off meeting", "Attach budget sheet"],
  },
  {
    id: 3,
    sender: "Vishnu Menon",
    date: "2025-09-23",
    department: "HR",
    risk: "Low",
    status: "Pending",
    subject: "Onboarding checklist - September cohort",
    summary: "Employee onboarding checklist needs final review. Missing training record for 3 staff.",
    body: "Full content: Please confirm training completion and issue ID cards.",
    suggestions: ["Verify training records", "Issue ID cards once verified"],
  },
  {
    id: 4,
    sender: "Sanjay Patel",
    date: "2025-09-22",
    department: "Operations",
    risk: "High",
    status: "Escalated",
    subject: "Line 2 delays - incident report",
    summary: "Frequent delays reported on Line 2. Investigation report required with timestamps and CCTV clips.",
    body:
      "Full content: Multiple delay events between 08:00-10:00 due to signalling hold. Provide root-cause analysis and immediate mitigation plan.",
    suggestions: ["Collect CCTV timestamps", "Create incident report", "Escalate to operations head"],
  },
  {
    id: 5,
    sender: "Meera Nair",
    date: "2025-09-21",
    department: "Safety",
    risk: "Medium",
    status: "Pending",
    subject: "Monthly safety audit - depot",
    summary:
      "Monthly safety audit scheduled for Kochi Metro Depot. Checklist attached. Expected completion: Oct 3.",
    body:
      "Full content: Safety audit includes platform, depot, and workshop procedures. Please ensure all checklists are completed.",
    suggestions: ["Schedule audit", "Assign safety officer", "Collect checklists"],
  },
  {
    id: 6,
    sender: "Arjun Rao",
    date: "2025-09-20",
    department: "Engineering",
    risk: "Low",
    status: "Completed",
    subject: "Inspection report - Ernakulam Junction",
    summary: "Routine inspection report submitted for Ernakulam Junction; no critical issues found.",
    body:
      "Full content: Minor signs of wear noted; schedule preventive maintenance next quarter.",
    suggestions: ["Log maintenance tasks", "Monitor wear points"],
  },
  {
    id: 7,
    sender: "Priya Das",
    date: "2025-09-19",
    department: "Finance",
    risk: "High",
    status: "Pending",
    subject: "Cost overrun - station expansion",
    summary:
      "Cost overrun detected in station expansion project. Revised estimates require approval.",
    body:
      "Full content: The contractor submitted revised estimates showing a 12% increase. Provide justification and approve or renegotiate.",
    suggestions: ["Request contractor justification", "Escalate to procurement"],
  },
  {
    id: 8,
    sender: "Mohammed Iqbal",
    date: "2025-09-18",
    department: "HR",
    risk: "Medium",
    status: "Completed",
    subject: "D&I Workshop - completion",
    summary: "Diversity and inclusion workshop successfully conducted; attendance captured.",
    body: "Full content: Workshop report and attendance sheet attached.",
    suggestions: ["Store attendance", "Send certificates"],
  },
  {
    id: 9,
    sender: "Lakshmi Pillai",
    date: "2025-09-17",
    department: "Operations",
    risk: "High",
    status: "Pending",
    subject: "Service disruption - incident alert",
    summary:
      "Unplanned service disruption alert issued. Root cause under analysis; delays between 17:00-18:30.",
    body:
      "Full content: Disruption caused by signalling glitch; passengers delayed. Need post-incident report.",
    suggestions: ["Compile incident timeline", "Prepare compensation plan if needed"],
  },
  {
    id: 10,
    sender: "Deepak Reddy",
    date: "2025-09-16",
    department: "Safety",
    risk: "Low",
    status: "Completed",
    subject: "Fire safety training finished",
    summary: "Fire safety training completed for station staff; attendance updated.",
    body: "Full content: Training covered evacuation and extinguisher use.",
    suggestions: ["Log training", "Schedule next refresher"],
  },
];

export default function EmailAgent() {
  // filters & UI state
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [risk, setRisk] = useState("");
  const [status, setStatus] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [resolvedIds, setResolvedIds] = useState([]);

  // compute filtered list
  const filteredEmails = useMemo(() => {
    return dummyEmails.filter((email) => {
      if (
        search &&
        !(
          email.sender.toLowerCase().includes(search.toLowerCase()) ||
          (email.subject && email.subject.toLowerCase().includes(search.toLowerCase())) ||
          email.summary.toLowerCase().includes(search.toLowerCase())
        )
      ) {
        return false;
      }
      if (department && email.department !== department) return false;
      if (risk && email.risk !== risk) return false;
      if (status && email.status !== status) return false;
      if (fromDate && new Date(email.date) < new Date(fromDate)) return false;
      if (toDate && new Date(email.date) > new Date(toDate)) return false;
      return true;
    });
  }, [search, department, risk, status, fromDate, toDate]);

  // summary stats
  const stats = useMemo(() => {
    const total = dummyEmails.length;
    const pending = dummyEmails.filter((d) => d.status === "Pending").length;
    const completed = dummyEmails.filter((d) => d.status === "Completed").length;
    const highRisk = dummyEmails.filter((d) => d.risk === "High").length;
    return { total, pending, completed, highRisk };
  }, []);

  // color maps
  const riskColors = { High: "#E74C3C", Medium: "#F5B041", Low: "#27AE60" };
  const statusColors = { Pending: "#F39C12", Completed: "#2ECC71", Escalated: "#C0392B" };

  // handlers
  const toggleExpand = (id) => setExpandedId((prev) => (prev === id ? null : id));
  const markResolved = (id) => {
    setResolvedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };
  const downloadDummy = (email) => {
    // simple text download for demo
    const filename = `${email.sender.replace(/\s+/g, "_")}_${email.id}.txt`;
    const content = `From: ${email.sender}\nDate: ${email.date}\nSubject: ${email.subject}\n\n${email.body}`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // small helper for badge
  const badge = (text, color) => ({
    display: "inline-block",
    padding: "6px 10px",
    borderRadius: 999,
    background: color,
    color: "#fff",
    fontWeight: 700,
    fontSize: 12,
  });

  return (
    <div style={{ padding: 28, background: "#f4f7fb", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20, marginBottom: 18 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 26, color: "#1F2937" }}>📩 SharePoint Ingestion — AI Agent</h1>
          <p style={{ marginTop: 8, color: "#4B5563", maxWidth: 760 }}>
            Simulated SharePoint stream ingested into the KMRL Document Intelligence platform. Use the filters to narrow results.
          </p>
        </div>

        {/* Top stats */}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "#6B7280" }}>Total</div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{stats.total}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "#6B7280" }}>Pending</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#F59E0B" }}>{stats.pending}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "#6B7280" }}>Completed</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#10B981" }}>{stats.completed}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "#6B7280" }}>High Risk</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#EF4444" }}>{stats.highRisk}</div>
          </div>
        </div>
      </div>

      {/* Filters / Search */}
      <div
        style={{
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
          background: "#fff",
          padding: 14,
          borderRadius: 10,
          boxShadow: "0 6px 18px rgba(31,41,55,0.06)",
          marginBottom: 20,
        }}
      >
        <input
          aria-label="Search"
          placeholder="🔍 Search by sender, subject or summary..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px 12px",
            flex: "1 1 320px",
            borderRadius: 8,
            border: "1px solid #E5E7EB",
            fontSize: 14,
            color: "#111827",
          }}
        />

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          style={selectStyle}
        >
          <option value="">All Departments</option>
          <option>Engineering</option>
          <option>Finance</option>
          <option>HR</option>
          <option>Operations</option>
          <option>Safety</option>
          <option>Compliance</option>
        </select>

        <select value={risk} onChange={(e) => setRisk(e.target.value)} style={selectStyle}>
          <option value="">All Risk Levels</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select value={status} onChange={(e) => setStatus(e.target.value)} style={selectStyle}>
          <option value="">All Status</option>
          <option>Pending</option>
          <option>Completed</option>
          <option>Escalated</option>
        </select>

        <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} style={selectStyle} />
        <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} style={selectStyle} />
      </div>

      {/* Results / Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: 18 }}>
        {filteredEmails.map((email) => {
          const isExpanded = expandedId === email.id;
          const isResolved = resolvedIds.includes(email.id);
          return (
            <div
              key={email.id}
              role="button"
              tabIndex={0}
              onClick={() => toggleExpand(email.id)}
              onKeyDown={(e) => (e.key === "Enter" ? toggleExpand(email.id) : null)}
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: 16,
                boxShadow: isExpanded ? "0 10px 30px rgba(2,6,23,0.12)" : "0 6px 18px rgba(2,6,23,0.06)",
                border: isResolved ? "1px solid #D1FAE5" : "1px solid #E6EEF8",
                transition: "transform 0.18s ease, box-shadow 0.18s ease",
                cursor: "pointer",
              }}
            >
              {/* header row */}
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#0F172A" }}>{email.sender}</div>
                  <div style={{ fontSize: 13, color: "#6B7280", marginTop: 6 }}>
                    {email.subject}
                    <span style={{ marginLeft: 10, color: "#9CA3AF", fontSize: 12 }}>{email.date}</span>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <div style={badge(email.department, "#111827")}>{email.department}</div>
                  <div style={badge(email.risk, riskColors[email.risk] || "#6B7280")}>{email.risk}</div>
                  <div style={badge(email.status, statusColors[email.status] || "#6B7280")}>{email.status}</div>
                </div>
              </div>

              {/* summary preview */}
              <div style={{ marginTop: 12 }}>
                <div style={{ color: "#374151", fontSize: 14 }}>{email.summary}</div>
              </div>

              {/* expanded content */}
              {isExpanded && (
                <div style={{ marginTop: 12, borderTop: "1px dashed #E5E7EB", paddingTop: 12 }}>
                  <div style={{ color: "#111827", fontWeight: 700, marginBottom: 8 }}>Full Summary</div>
                  <div style={{ color: "#374151", fontSize: 14, lineHeight: 1.45 }}>{email.body}</div>

                  <div style={{ marginTop: 12 }}>
                    <div style={{ fontWeight: 700, color: "#111827", marginBottom: 8 }}>AI Suggestions</div>
                    <ul style={{ margin: 0, paddingLeft: 18, color: "#374151" }}>
                      {email.suggestions.map((s, idx) => (
                        <li key={idx} style={{ marginBottom: 6 }}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadDummy(email);
                      }}
                      style={primaryBtn}
                    >
                      ⤓ Download
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        markResolved(email.id);
                      }}
                      style={{
                        ...secondaryBtn,
                        background: resolvedIds.includes(email.id) ? "#D1FAE5" : "#F3F4F6",
                        color: resolvedIds.includes(email.id) ? "#065F46" : "#111827",
                      }}
                    >
                      {isResolved ? "Resolved" : "Mark as Resolved"}
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // dummy route/action: open in separate view (for demo)
                        alert("Open original document (dummy) — future integration point.");
                      }}
                      style={ghostBtn}
                    >
                      Open Original
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* empty state */}
      {filteredEmails.length === 0 && (
        <div style={{ textAlign: "center", marginTop: 40, color: "#6B7280" }}>
          <p style={{ fontSize: 18 }}>No results found</p>
          <p style={{ marginTop: 6 }}>Try resetting filters or search terms.</p>
        </div>
      )}
    </div>
  );
}

// reusable styles
const selectStyle = {
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #E5E7EB",
  background: "#fff",
  fontSize: 14,
  minWidth: 140,
};

const badge = (text, bg) => ({
  padding: "6px 10px",
  borderRadius: 999,
  background: bg,
  color: "#fff",
  fontSize: 12,
  fontWeight: 700,
});

const primaryBtn = {
  padding: "8px 12px",
  borderRadius: 8,
  border: "none",
  background: "#2563EB",
  color: "#fff",
  cursor: "pointer",
  fontWeight: 700,
};

const secondaryBtn = {
  padding: "8px 12px",
  borderRadius: 8,
  border: "1px solid #E5E7EB",
  background: "#F3F4F6",
  color: "#111827",
  cursor: "pointer",
  fontWeight: 700,
};

const ghostBtn = {
  padding: "8px 12px",
  borderRadius: 8,
  border: "1px dashed #D1D5DB",
  background: "transparent",
  color: "#374151",
  cursor: "pointer",
  fontWeight: 700,
};
