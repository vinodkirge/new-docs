// src/pages/Documents.js
import React, { useMemo, useState } from "react";

/*
  Enhanced Documents.js
  - Keeps original document list (dummy)
  - Click whole card to open AI Insights popup
  - Popup includes: similar documents (relevance %), AI risk suggestions, linked depts, timeline, quick actions
  - Inline CSS only
*/

const DUMMY_DOCS = [
  {
    id: 1,
    title: "Safety Circular 12/2025",
    summary: "New PPE guidance for station staff to enhance safety compliance.",
    language: "EN",
    department: "Safety",
    category: "Circular",
    date: "2025-09-25",
    risk: "Medium",
    status: "Pending",
    keywords: ["PPE", "safety", "staff", "guidance"],
  },
  {
    id: 2,
    title: "Depot Expansion EIS",
    summary: "Environmental impact study summary for phase 2 depot expansion.",
    language: "EN/ML",
    department: "Engineering",
    category: "EIS Report",
    date: "2025-09-24",
    risk: "High",
    status: "Reviewed",
    keywords: ["environment", "EIS", "depot", "expansion", "river"],
  },
  {
    id: 3,
    title: "Procurement: Traction Motors",
    summary: "Draft contract for traction motor supply and installation.",
    language: "ML",
    department: "Procurement",
    category: "Contract",
    date: "2025-09-23",
    risk: "High",
    status: "Pending",
    keywords: ["procurement", "motors", "contract", "supplier", "warranty"],
  },
  {
    id: 4,
    title: "HR Compliance Update",
    summary: "Policy changes for 2025 employee welfare program and compliance.",
    language: "EN",
    department: "HR",
    category: "Policy",
    date: "2025-09-22",
    risk: "Low",
    status: "Completed",
    keywords: ["HR", "policy", "welfare", "compliance"],
  },
  {
    id: 5,
    title: "Fire Drill Report Q2",
    summary: "Summary of depot fire drill: response times and recommendations.",
    language: "EN",
    department: "Safety",
    category: "Report",
    date: "2025-08-30",
    risk: "Low",
    status: "Completed",
    keywords: ["fire", "drill", "safety", "response"],
  },
];

const RISK_STYLE = {
  High: { color: "#7F1D1D", bg: "#FFF1F0", accent: "#EF4444", icon: "🚨" },
  Medium: { color: "#7A4A0A", bg: "#FFFBEB", accent: "#F59E0B", icon: "⚠️" },
  Low: { color: "#064E3B", bg: "#ECFDF5", accent: "#10B981", icon: "✅" },
};

// simple relevance: overlap of keywords
function computeSimilarity(aKeywords = [], bKeywords = []) {
  if (!aKeywords.length || !bKeywords.length) return 0;
  const a = new Set(aKeywords.map((k) => k.toLowerCase()));
  const b = new Set(bKeywords.map((k) => k.toLowerCase()));
  let overlap = 0;
  a.forEach((k) => { if (b.has(k)) overlap += 1; });
  const score = (overlap / Math.max(a.size, b.size)) * 100;
  return Math.round(score);
}

export default function Documents() {
  const [docs] = useState(DUMMY_DOCS);
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("");
  const [selectedDoc, setSelectedDoc] = useState(null);

  const departments = useMemo(() => {
    const s = new Set(docs.map((d) => d.department));
    return Array.from(s);
  }, [docs]);

  const filtered = docs.filter((doc) => {
    if (filterDept && doc.department !== filterDept) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q) ||
        (doc.keywords || []).join(" ").toLowerCase().includes(q)
      );
    }
    return true;
  });

  // compute related docs for a selected doc
  const computeRelated = (doc) => {
    const others = docs.filter((d) => d.id !== doc.id);
    const scored = others.map((o) => {
      const score = computeSimilarity(doc.keywords || [], o.keywords || []);
      // synthetic reason: matching keywords
      const matches = (doc.keywords || []).filter((k) => (o.keywords || []).map(x => x.toLowerCase()).includes(k.toLowerCase()));
      return { ...o, score, matches };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored.filter(s => s.score > 0).slice(0, 5);
  };

  // simulated AI risk suggestions (dummy rules)
  const riskSuggestions = (doc) => {
    const suggestions = [];
    if (doc.risk === "High") {
      suggestions.push({ text: "High-priority review recommended by Compliance.", severity: "High" });
      suggestions.push({ text: "Notify Procurement/Engineering immediately.", severity: "High" });
    }
    if (doc.summary.toLowerCase().includes("contract") || (doc.keywords || []).includes("contract")) {
      suggestions.push({ text: "Legal review suggested: check warranty & SLA clauses.", severity: "Medium" });
    }
    if (doc.department === "Safety") {
      suggestions.push({ text: "Consider immediate field inspection and team briefing.", severity: "Medium" });
    }
    if (suggestions.length === 0) suggestions.push({ text: "No immediate actions suggested. Monitor as normal.", severity: "Low" });
    return suggestions;
  };

  // synthetic linked departments
  const linkedDepartments = (doc) => {
    const map = {
      Safety: ["Operations", "Engineering"],
      Engineering: ["Procurement", "Safety"],
      Procurement: ["Finance", "Legal"],
      HR: ["Payroll", "Compliance"],
    };
    return map[doc.department] || ["Operations"];
  };

  return (
    <div style={{ padding: 28, fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial", background: "#F9FAFB", minHeight: "100vh" }}>
      {/* header */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18, alignItems: "center" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 26, color: "#0F172A" }}>📚 Documents</h1>
          <p style={{ marginTop: 6, color: "#475569" }}>Browse documents. Click any card to view AI insights & related documents.</p>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <input
            placeholder="🔍 Search by title, summary or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #E6EEF8",
              background: "#fff",
              minWidth: 340,
              outline: "none"
            }}
          />
          <select
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
            style={{ padding: "10px 12px", borderRadius: 10, border: "1px solid #E6EEF8" }}
          >
            <option value="">All Departments</option>
            {departments.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      {/* cards grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: 16
      }}>
        {filtered.map((doc) => {
          const rs = RISK_STYLE[doc.risk] || RISK_STYLE.Medium;
          return (
            <div
              key={doc.id}
              onClick={() => setSelectedDoc(doc)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setSelectedDoc(doc)}
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: 16,
                boxShadow: "0 8px 24px rgba(2,6,23,0.06)",
                border: `1px solid ${rs.bg}`,
                cursor: "pointer",
                transition: "transform 0.18s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-6px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: "0 0 6px", color: "#0F172A", fontSize: 18 }}>{doc.title}</h3>
                  <div style={{ color: "#64748B", fontSize: 14 }}>{doc.summary}</div>
                </div>

                <div style={{ minWidth: 110, textAlign: "right" }}>
                  <div style={{ fontSize: 12, color: "#94A3B8" }}>{doc.date}</div>
                  <div style={{ marginTop: 8, display: "flex", justifyContent: "flex-end", gap: 8 }}>
                    <div style={{ padding: "6px 10px", borderRadius: 999, background: rs.bg, color: rs.accent, fontWeight: 800 }}>{doc.risk}</div>
                  </div>
                  <div style={{ marginTop: 8, color: "#475569", fontSize: 13 }}>{doc.department}</div>
                </div>
              </div>

              <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
                <div style={{ padding: "6px 8px", borderRadius: 8, background: "#F1F5F9", fontSize: 13 }}>{doc.language}</div>
                <div style={{ padding: "6px 8px", borderRadius: 8, background: "#F1F5F9", fontSize: 13 }}>{doc.category}</div>
                <div style={{ padding: "6px 8px", borderRadius: 8, background: "#F1F5F9", fontSize: 13 }}>{(doc.keywords || []).length} keywords</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* no results */}
      {filtered.length === 0 && (
        <div style={{ marginTop: 28, textAlign: "center", color: "#94A3B8" }}>
          No documents found.
        </div>
      )}

      {/* Modal: AI Insights */}
      {selectedDoc && (
        <AIModal
          doc={selectedDoc}
          related={computeRelated(selectedDoc)}
          suggestions={riskSuggestions(selectedDoc)}
          linked={linkedDepartments(selectedDoc)}
          onClose={() => setSelectedDoc(null)}
        />
      )}
    </div>
  );
}

/* ---------- Modal component ---------- */
function AIModal({ doc, related = [], suggestions = [], linked = [], onClose }) {
  const rs = RISK_STYLE[doc.risk] || RISK_STYLE.Medium;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(2,6,23,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2200,
        padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "920px",
          maxWidth: "98%",
          maxHeight: "92vh",
          overflowY: "auto",
          background: "#fff",
          borderRadius: 12,
          padding: 18,
          boxShadow: "0 30px 70px rgba(2,6,23,0.35)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 56, height: 56, borderRadius: 10, background: rs.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
                {rs.icon}
              </div>
              <div>
                <h2 style={{ margin: 0 }}>{doc.title}</h2>
                <div style={{ color: "#64748B", marginTop: 6 }}>{doc.department} • {doc.category} • {doc.date}</div>
              </div>
            </div>
          </div>

          <div style={{ textAlign: "right" }}>
            <div style={{ fontWeight: 800, color: rs.accent }}>{doc.risk}</div>
            <div style={{ marginTop: 10, display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button onClick={() => { navigator.clipboard && navigator.clipboard.writeText(doc.title); alert("Title copied (demo)"); }} style={{ ...pillBtn, background: "#EFF6FF", color: "#1E40AF" }}>⤓ Download</button>
              <button onClick={onClose} style={{ ...pillBtn, background: "#E6EEF8" }}>Close</button>
            </div>
          </div>
        </div>

        <hr style={{ margin: "14px 0", border: "none", borderTop: "1px solid #EEF2FF" }} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 18 }}>
          {/* left: insights */}
          <div>
            <h3 style={{ marginTop: 0 }}>🧠 AI Summary</h3>
            <p style={{ color: "#334155" }}>{doc.summary}</p>

            <h4 style={{ marginTop: 12 }}>🔎 AI Risk Suggestions</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {suggestions.map((s, i) => {
                const color = s.severity === "High" ? "#FEE2E2" : s.severity === "Medium" ? "#FEF7E6" : "#ECFDF5";
                const textColor = s.severity === "High" ? "#991B1B" : s.severity === "Medium" ? "#92400E" : "#065F46";
                const icon = s.severity === "High" ? "🚨" : s.severity === "Medium" ? "⚠️" : "✅";
                return (
                  <div key={i} style={{ background: color, padding: 10, borderRadius: 8, color: textColor }}>
                    <div style={{ fontWeight: 800 }}>{icon} {s.text}</div>
                  </div>
                );
              })}
            </div>

            <h4 style={{ marginTop: 12 }}>🔗 Related Documents (AI Suggested)</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {related.length === 0 && <div style={{ color: "#64748B" }}>No related documents found.</div>}
              {related.map((r) => (
                <div key={r.id} style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center", padding: 10, borderRadius: 8, background: "#FBFDFF", border: "1px solid #EEF2FF" }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 800, color: "#0F172A" }}>{r.title}</div>
                    <div style={{ color: "#64748B", fontSize: 13 }}>{r.department} • {r.category}</div>
                    <div style={{ color: "#475569", fontSize: 13, marginTop: 6 }}>{r.summary}</div>
                  </div>
                  <div style={{ textAlign: "right", minWidth: 110 }}>
                    <div style={{ fontWeight: 800 }}>{r.score}%</div>
                    <div style={{ color: "#64748B", fontSize: 12, marginTop: 6 }}>{r.matches.length} keywords</div>
                    <div style={{ marginTop: 8, display: "flex", gap: 6, justifyContent: "flex-end" }}>
                      <button onClick={() => alert(`Open related doc ${r.id} (demo)`)} style={{ ...tinyBtn, background: "#EFF6FF", color: "#1E40AF" }}>Open</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h4 style={{ marginTop: 12 }}>🗓 Suggested Action Timeline</h4>
            <div style={{ display: "flex", gap: 10, marginTop: 8, flexWrap: "wrap" }}>
              <ActionChip label="Review (24h)" color="#EFF6FF" onClick={() => alert("Action: Review (demo)")} />
              <ActionChip label="Legal Check (48h)" color="#FFF7ED" onClick={() => alert("Action: Legal Check (demo)")} />
              <ActionChip label="Field Inspection (72h)" color="#ECFDF5" onClick={() => alert("Action: Field Inspection (demo)")} />
            </div>
          </div>

          {/* right: meta & linked depts */}
          <div>
            <div style={{ padding: 12, borderRadius: 10, background: "#FBFDFF", border: "1px solid #EEF2FF" }}>
              <div style={{ fontSize: 12, color: "#64748B" }}>Metadata</div>
              <div style={{ fontWeight: 800, marginTop: 8 }}>{doc.category}</div>
              <div style={{ color: "#64748B", marginTop: 6 }}>{doc.language}</div>
              <div style={{ color: "#64748B", marginTop: 6 }}>{doc.date}</div>
            </div>

            <div style={{ marginTop: 12, padding: 12, borderRadius: 10, background: "#fff", border: "1px solid #EEF2FF" }}>
              <div style={{ fontSize: 13, color: "#64748B" }}>Linked Departments</div>
              <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 8 }}>
                {linked.map((ld, i) => (
                  <div key={i} style={{ padding: "8px 10px", borderRadius: 8, background: "#F1F5F9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontWeight: 700 }}>{ld}</div>
                    <div style={{ fontSize: 12, color: "#64748B" }}>Owner: TBD</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 12 }}>
              <div style={{ fontWeight: 800, marginBottom: 8 }}>Quick Actions</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <button onClick={() => alert("Notify team (demo)")} style={{ ...fullBtn, background: "#2563EB", color: "#fff" }}>📨 Notify Team</button>
                <button onClick={() => alert("Added to workflow (demo)")} style={{ ...fullBtn, background: "#10B981", color: "#fff" }}>🔁 Add to Workflow</button>
                <button onClick={() => alert("Marked as reviewed (demo)")} style={{ ...fullBtn, background: "#E6EEF8", color: "#0F172A" }}>✅ Mark Reviewed</button>
              </div>
            </div>

          </div>
        </div>

        <div style={{ marginTop: 14, textAlign: "right" }}>
          <button onClick={onClose} style={{ padding: "8px 12px", borderRadius: 8, border: "none", background: "#E6EEF8", color: "#0F172A", fontWeight: 700 }}>Close</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Small UI helpers ---------- */
function ActionChip({ label, color = "#EFF6FF", onClick }) {
  return (
    <button onClick={onClick} style={{ padding: "8px 12px", borderRadius: 999, border: "none", background: color, cursor: "pointer", fontWeight: 700 }}>
      {label}
    </button>
  );
}

const pillBtn = {
  padding: "8px 12px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
  fontWeight: 800,
  fontSize: 13,
};

const tinyBtn = {
  padding: "6px 8px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
  fontSize: 13,
};

const fullBtn = {
  padding: "10px 12px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
  fontWeight: 800,
  fontSize: 14,
};
