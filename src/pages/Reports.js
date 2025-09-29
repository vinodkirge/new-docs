import React from "react";

export default function Reports(){
  return (
    <div className="page">
      <div>
        <h2 className="h1">Reports</h2>
        <div className="sub">Scheduled exports and one-off reports for audits</div>
      </div>

      <div className="card col">
        <div className="kv">Generate a Compliance Register</div>
        <div style={{ marginTop:8 }}>
          <button className="btn primary">Export PDF</button>
          <button className="btn ghost">Schedule</button>
        </div>
      </div>
    </div>
  );
}
