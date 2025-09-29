import React from "react";

export default function Help(){
  return (
    <div className="page">
      <div>
        <h2 className="h1">Help & Onboarding</h2>
        <div className="sub">Get started guides, SOPs and training sequences for staff</div>
      </div>

      <div className="card col">
        <div style={{ fontWeight:700 }}>Getting started</div>
        <div className="small" style={{ marginTop:8 }}>Step 1: Upload a document. Step 2: Create a summary. Step 3: Route to team.</div>
        <div style={{ marginTop:8 }}>
          <button className="btn primary">Start Tutorial</button>
        </div>
      </div>
    </div>
  );
}
