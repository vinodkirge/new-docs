// src/pages/KnowledgeBase.js
import React, { useMemo, useState } from "react";

/*
  KnowledgeBase.js
  - Card-based grid (10 dummy documents)
  - Search + filters (department, risk, source)
  - Click card -> detailed popup with:
      - AI Summary
      - Key Points
      - Source info
      - Related documents (computed from relatedIds)
      - Risk & Department tags
      - Recommended actions
  - All styling is inline (no Tailwind / no external libs)
  - Responsive and presentation-ready
*/

const DUMMY_DOCS = [
  {
    id: 1,
    title: "Safety Circular 12/2025",
    department: "Safety",
    source: "SharePoint",
    date: "2025-09-25",
    risk: "Medium",
    lang: "EN",
    summary:
      "New PPE guidance for station staff: updated protocols for respirators and gloves during maintenance activities.",
    keyPoints: [
      "Mandatory respirator use during confined-space work",
      "Updated PPE checklist attached",
      "Quarterly verification of PPE stock",
    ],
    relatedIds: [5, 7],
    actions: ["Notify station leads", "Attach checklist to training folder"],
  },
  {
    id: 2,
    title: "Depot Expansion EIS",
    department: "Engineering",
    source: "SharePoint",
    date: "2025-09-24",
    risk: "High",
    lang: "EN/ML",
    summary:
      "Environmental Impact Study executive summary: anticipated ecological mitigations and construction controls required near river crossings.",
    keyPoints: ["Noise mitigation plan", "Stormwater controls", "Vegetation restoration plan"],
    relatedIds: [4, 8],
    actions: ["Schedule stakeholder briefing", "Prepare mitigation checklist"],
  },
  {
    id: 3,
    title: "Procurement: Traction Motors (Draft)",
    department: "Procurement",
    source: "Email",
    date: "2025-09-23",
    risk: "High",
    lang: "ML",
    summary:
      "Contract draft for traction motor supply, includes warranty, delivery milestones and performance penalties.",
    keyPoints: ["3-year warranty", "Performance acceptance tests", "Liquidated damages clause"],
    relatedIds: [6],
    actions: ["Legal review", "Add vendor SLAs"],
  },
  {
    id: 4,
    title: "SOP: Platform Crowd Management",
    department: "Operations",
    source: "Manual Upload",
    date: "2025-09-20",
    risk: "Medium",
    lang: "EN",
    summary:
      "Updated SOP for platform crowd management during festivals and peak events. Includes new marshaling roles.",
    keyPoints: ["Marshaler training", "Evacuation holding points", "Peak-hour staffing matrix"],
    relatedIds: [2, 9],
    actions: ["Train marshals", "Publish quick-reference cards"],
  },
  {
    id: 5,
    title: "Fire Drill Report Q2",
    department: "Safety",
    source: "WhatsApp",
    date: "2025-08-30",
    risk: "Low",
    lang: "EN",
    summary:
      "Summary of depot fire drill: overall good response time; recommended improved signage near exits.",
    keyPoints: ["Response time: 3m20s", "Suggested signage upgrade", "One missing fire extinguisher noted"],
    relatedIds: [1],
    actions: ["Order signage", "Replace extinguisher"],
  },
  {
    id: 6,
    title: "Vendor Certificate - Traction Motors",
    department: "Procurement",
    source: "SharePoint",
    date: "2025-08-15",
    risk: "Low",
    lang: "EN",
    summary:
      "Vendor's quality certificate uploaded and checked. Certificates expire in 2026-08.",
    keyPoints: ["ISO9001:2015 valid", "Test certificates included"],
    relatedIds: [3],
    actions: ["Record expiry reminder", "Attach to vendor profile"],
  },
  {
    id: 7,
    title: "HR: Shift Rotation Policy",
    department: "HR",
    source: "Email",
    date: "2025-07-30",
    risk: "Low",
    lang: "EN",
    summary:
      "Policy update for shift rotation to reduce fatigue: new limits on consecutive night shifts and mandatory rest periods.",
    keyPoints: ["Max 4 consecutive nights", "Minimum 48h rest between sequences"],
    relatedIds: [1],
    actions: ["Update rosters", "Notify supervisors"],
  },
  {
    id: 8,
    title: "EIS: River Crossing Monitoring Plan",
    department: "Engineering",
    source: "Manual Upload",
    date: "2025-07-15",
    risk: "Medium",
    lang: "EN",
    summary:
      "Monitoring plan for river crossing during depot expansion: turbidity thresholds and emergency response actions described.",
    keyPoints: ["Turbidity sensors at 3 points", "Threshold alerting & shutdown procedure"],
    relatedIds: [2],
    actions: ["Procure sensors", "Define alerting workflow"],
  },
  {
    id: 9,
    title: "Operations Checklist - Peak Events",
    department: "Operations",
    source: "WhatsApp",
    date: "2025-06-12",
    risk: "Medium",
    lang: "EN",
    summary:
      "Event checklist for station teams during city festivals — staffing, signage, communication templates included.",
    keyPoints: ["Staffing uplift guidelines", "Communication templates", "Emergency contacts"],
    relatedIds: [4],
    actions: ["Distribute to station managers", "Run tabletop drill"],
  },
  {
    id: 10,
    title: "Compliance: Data Retention Policy",
    department: "IT",
    source: "SharePoint",
    date: "2025-05-10",
    risk: "Medium",
    lang: "EN",
    summary:
      "Data retention rules for CCTV and logs: retention periods, deletion schedules and access controls.",
    keyPoints: ["CCTV retention 90 days", "Access logging required", "Special case retention on incident review"],
    relatedIds: [],
    actions: ["Publish access guidelines", "Implement retention automation"],
  },
];

const RISK_COLORS = {
  High: { bg: "#FFF1F0", border: "#FEE2E2", accent: "#EF4444" },
  Medium: { bg: "#FFFBEB", border: "#FEF3C7", accent: "#F59E0B" },
  Low: { bg: "#ECFDF5", border: "#D1FAE5", accent: "#10B981" },
};

const SOURCE_ICONS = {
  Email: "📧",
  WhatsApp: "💬",
  SharePoint: "📁",
  "Manual Upload": "📤",
};

function formatDate(d) {
  if (!d) return "";
  const dt = new Date(d);
  return dt.toLocaleDateString();
}

export default function KnowledgeBase() {
  const [docs] = useState(DUMMY_DOCS);
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("");
  const [risk, setRisk] = useState("");
  const [source, setSource] = useState("");
  const [selected, setSelected] = useState(null);
  const [viewFavorites, setViewFavorites] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const departments = useMemo(() => {
    const set = new Set(docs.map((d) => d.department));
    return Array.from(set);
  }, [docs]);

  const sources = useMemo(() => {
    const set = new Set(docs.map((d) => d.source));
    return Array.from(set);
  }, [docs]);

  const filtered = docs.filter((d) => {
    if (viewFavorites && !favorites.includes(d.id)) return false;
    if (dept && d.department !== dept) return false;
    if (risk && d.risk !== risk) return false;
    if (source && d.source !== source) return false;
    if (search) {
      const q = search.toLowerCase();
      if (
        !(
          d.title.toLowerCase().includes(q) ||
          d.summary.toLowerCase().includes(q) ||
          d.keyPoints.join(" ").toLowerCase().includes(q)
        )
      )
        return false;
    }
    return true;
  });

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    setFavorites((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  };

  return (
    <div style={{ fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial", padding: 28, background: "#F7FAFC", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, marginBottom: 18 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 28, color: "#0F172A" }}>🧭 Knowledge Base</h1>
          <p style={{ marginTop: 8, color: "#475569", maxWidth: 760 }}>
            Centralized, AI-enriched library of documents and policy artifacts. Click any card to view full AI summary, key points and related references.
          </p>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button
            onClick={() => setViewFavorites((v) => !v)}
            style={{
              padding: "8px 12px",
              borderRadius: 10,
              border: "1px solid #E6EEF8",
              background: viewFavorites ? "#2563EB" : "#fff",
              color: viewFavorites ? "#fff" : "#0F172A",
              fontWeight: 700,
              cursor: "pointer",
            }}
            title="Toggle favorites"
          >
            {viewFavorites ? "★ Favorites" : "☆ Favorites"}
          </button>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 18, flexWrap: "wrap" }}>
        <input
          placeholder="🔍 Search title, summary or key points..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: "1 1 420px",
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid #E6EEF8",
            background: "#fff",
            fontSize: 14,
            outline: "none",
          }}
        />

        <select value={dept} onChange={(e) => setDept(e.target.value)} style={selectStyle}>
          <option value="">All Departments</option>
          {departments.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        <select value={risk} onChange={(e) => setRisk(e.target.value)} style={selectStyle}>
          <option value="">All Risk</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <select value={source} onChange={(e) => setSource(e.target.value)} style={selectStyle}>
          <option value="">All Sources</option>
          {sources.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>

        <button
          onClick={() => { setSearch(""); setDept(""); setRisk(""); setSource(""); setViewFavorites(false); }}
          style={{
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid #E6EEF8",
            background: "#fff",
            color: "#0F172A",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </div>

      {/* Chips - Departments quick filters */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
        <button
          onClick={() => setDept("")}
          style={{ ...chipStyle, background: dept === "" ? "#2563EB" : "#fff", color: dept === "" ? "#fff" : "#0F172A" }}
        >
          All
        </button>
        {departments.map((d) => (
          <button
            key={d}
            onClick={() => setDept(d === dept ? "" : d)}
            style={{
              ...chipStyle,
              background: d === dept ? "#2563EB" : "#fff",
              color: d === dept ? "#fff" : "#0F172A",
            }}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
        gap: 16,
      }}>
        {filtered.map((doc) => {
          const r = RISK_COLORS[doc.risk] || RISK_COLORS.Medium;
          return (
            <div
              key={doc.id}
              onClick={() => setSelected(doc)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setSelected(doc)}
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: 16,
                boxShadow: "0 8px 24px rgba(2,6,23,0.06)",
                border: `1px solid ${r.border}`,
                cursor: "pointer",
                transition: "transform 0.18s ease, box-shadow 0.18s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 12px 36px rgba(2,6,23,0.12)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(2,6,23,0.06)"; }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <div style={{ width: 44, height: 44, borderRadius: 8, background: r.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
                      {SOURCE_ICONS[doc.source] || "📄"}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 800, color: "#0F172A", fontSize: 16, lineHeight: 1.2 }}>{doc.title}</div>
                      <div style={{ color: "#64748B", fontSize: 13, marginTop: 6 }}>{doc.summary}</div>
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: "right", minWidth: 86 }}>
                  <div style={{ fontSize: 12, color: "#64748B" }}>{formatDate(doc.date)}</div>
                  <div style={{ marginTop: 8, display: "flex", gap: 6, justifyContent: "flex-end", alignItems: "center" }}>
                    <div style={{ padding: "6px 8px", borderRadius: 999, background: r.bg, color: r.accent, fontWeight: 800, fontSize: 12 }}>{doc.risk}</div>
                    <button
                      onClick={(e) => toggleFavorite(doc.id, e)}
                      title={favorites.includes(doc.id) ? "Unfavorite" : "Add to favorites"}
                      style={{
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        fontSize: 18,
                        color: favorites.includes(doc.id) ? "#F59E0B" : "#CBD5E1",
                        padding: 0,
                        marginLeft: 6
                      }}
                    >
                      ★
                    </button>
                  </div>
                  <div style={{ marginTop: 8, fontSize: 12, color: "#475569" }}>{doc.department}</div>
                </div>
              </div>

              <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
                <div style={{ padding: "6px 8px", borderRadius: 8, background: "#F1F5F9", color: "#0F172A", fontSize: 12 }}>{doc.lang}</div>
                <div style={{ padding: "6px 8px", borderRadius: 8, background: "#F1F5F9", color: "#0F172A", fontSize: 12 }}>{doc.source}</div>
                <div style={{ padding: "6px 8px", borderRadius: 8, background: "#F1F5F9", color: "#0F172A", fontSize: 12 }}>{doc.keyPoints.length} key points</div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ marginTop: 28, textAlign: "center", color: "#94A3B8" }}>
          No documents match your filters.
        </div>
      )}

      {/* Modal / Popup */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(2,6,23,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000,
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "960px",
              maxWidth: "98%",
              maxHeight: "90vh",
              overflowY: "auto",
              background: "#fff",
              borderRadius: 12,
              padding: 20,
              boxShadow: "0 25px 60px rgba(2,6,23,0.35)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
              <div>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ width: 56, height: 56, borderRadius: 12, background: (RISK_COLORS[selected.risk] || RISK_COLORS.Medium).bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
                    {SOURCE_ICONS[selected.source] || "📄"}
                  </div>
                  <div>
                    <h2 style={{ margin: 0, fontSize: 20 }}>{selected.title}</h2>
                    <div style={{ color: "#64748B", marginTop: 6 }}>{selected.department} • {formatDate(selected.date)} • {selected.source}</div>
                  </div>
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 800, color: (RISK_COLORS[selected.risk] || RISK_COLORS.Medium).accent }}>{selected.risk}</div>
                <div style={{ marginTop: 8 }}>
                  <button onClick={() => { navigator.clipboard && navigator.clipboard.writeText(selected.title); }} style={{ ...pillBtn, background: "#EFF6FF", color: "#1E40AF" }}>
                    ⤓ Download
                  </button>
                </div>
              </div>
            </div>

            <hr style={{ margin: "16px 0", border: "none", borderTop: "1px solid #EEF2FF" }} />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 18 }}>
              {/* left: main details */}
              <div>
                <h3 style={{ margin: "0 0 8px 0", color: "#0F172A" }}>🧠 AI Summary</h3>
                <p style={{ color: "#334155", marginTop: 8 }}>{selected.summary}</p>

                <h4 style={{ marginTop: 14, marginBottom: 8 }}>📌 Key Points</h4>
                <ul style={{ color: "#334155", paddingLeft: 18 }}>
                  {selected.keyPoints.map((kp, i) => (
                    <li key={i} style={{ marginBottom: 8 }}>{kp}</li>
                  ))}
                </ul>

                <h4 style={{ marginTop: 14, marginBottom: 8 }}>🔗 Related Documents</h4>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {selected.relatedIds.length === 0 && <div style={{ color: "#64748B" }}>No related documents suggested.</div>}
                  {selected.relatedIds.map((rid) => {
                    const doc = docs.find((d) => d.id === rid);
                    if (!doc) return null;
                    return (
                      <div key={rid} style={{ padding: "8px 10px", borderRadius: 8, background: "#F8FAFC", border: "1px solid #EEF2FF", cursor: "pointer" }} onClick={() => setSelected(doc)}>
                        <div style={{ fontWeight: 700, color: "#0F172A" }}>{doc.title}</div>
                        <div style={{ fontSize: 12, color: "#64748B" }}>{doc.department}</div>
                      </div>
                    );
                  })}
                </div>

                <h4 style={{ marginTop: 14, marginBottom: 8 }}>✅ Recommended Actions</h4>
                <ul style={{ color: "#334155", paddingLeft: 18 }}>
                  {selected.actions.map((a, i) => (
                    <li key={i} style={{ marginBottom: 8 }}>{a}</li>
                  ))}
                </ul>
              </div>

              {/* right: meta + timeline */}
              <div>
                <div style={{ padding: 12, borderRadius: 10, background: "#FBFDFF", border: "1px solid #EEF2FF" }}>
                  <div style={{ fontSize: 12, color: "#64748B" }}>Metadata</div>
                  <div style={{ fontWeight: 800, marginTop: 8 }}>{selected.source}</div>
                  <div style={{ color: "#64748B", marginTop: 6 }}>Department: {selected.department}</div>
                  <div style={{ color: "#64748B", marginTop: 6 }}>Language: {selected.lang}</div>
                  <div style={{ color: "#64748B", marginTop: 6 }}>Date: {formatDate(selected.date)}</div>
                </div>

                <div style={{ marginTop: 12, padding: 12, borderRadius: 10, background: "#FFF7ED", border: "1px solid #FFEDD5" }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#92400E" }}>⚠️ Risk</div>
                  <div style={{ marginTop: 8 }}>{selected.risk}</div>
                </div>

                <div style={{ marginTop: 12 }}>
                  <div style={{ fontWeight: 800, marginBottom: 8 }}>📅 Timeline</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {selected.keyPoints.map((kp, i) => (
                      <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                        <div style={{ minWidth: 10, color: "#475569" }}>•</div>
                        <div style={{ fontSize: 13, color: "#334155" }}>{kp}</div>
                      </div>
                    ))}
                    {/* show small synthetic timeline from relatedIds or date */}
                    <div style={{ marginTop: 8, fontSize: 12, color: "#64748B" }}>Generated timeline based on document events.</div>
                  </div>
                </div>

                <div style={{ marginTop: 14, display: "flex", gap: 8 }}>
                  <button style={{ ...pillBtn, background: "#2563EB", color: "#fff" }} onClick={() => alert("Reminder sent (demo)")}>📨 Send Reminder</button>
                  <button style={{ ...pillBtn, background: "#10B981", color: "#fff" }} onClick={() => alert("Marked complete (demo)")}>✅ Mark Complete</button>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 14, textAlign: "right" }}>
              <button onClick={() => setSelected(null)} style={{ padding: "8px 12px", borderRadius: 8, border: "none", background: "#E6EEF8", color: "#0F172A", fontWeight: 700 }}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---- styles ---- */
const selectStyle = {
  padding: "10px 12px",
  borderRadius: 10,
  border: "1px solid #E6EEF8",
  background: "#fff",
  fontSize: 14,
};

const chipStyle = {
  padding: "8px 12px",
  borderRadius: 999,
  border: "1px solid #E6EEF8",
  background: "#fff",
  cursor: "pointer",
  fontWeight: 700,
};

const pillBtn = {
  padding: "8px 12px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
  fontWeight: 800,
  fontSize: 13,
};
