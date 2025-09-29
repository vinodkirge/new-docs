import React from "react";

export default function Analytics(){
  return (
    <div className="page">
      <div>
        <h2 className="h1">Analytics</h2>
        <div className="sub">Ingestion rates, compliance trends and usage metrics</div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ fontWeight:700 }}>Ingestion by source</div>
          <div className="small" style={{ marginTop:8 }}>Email, SharePoint, WhatsApp, Scans</div>
          <div style={{ height:160, marginTop:10 }} className="center">[Chart placeholder]</div>
        </div>

        <div className="card">
          <div style={{ fontWeight:700 }}>Top tags</div>
          <div style={{ marginTop:8 }}>
            <div className="kv">Safety — 12</div>
            <div className="kv">Engineering — 9</div>
            <div className="kv">Procurement — 7</div>
          </div>
        </div>
      </div>
    </div>
  );
}
