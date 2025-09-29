import React from "react";

export default function Integrations(){
  return (
    <div className="page">
      <div>
        <h2 className="h1">Integrations (UNS / IoT)</h2>
        <div className="sub">Connectors for email, SharePoint, Maximo, WhatsApp and IoT streams</div>
      </div>

      <div className="card col">
        <div style={{ fontWeight:700 }}>Available connectors</div>
        <div className="small" style={{ marginTop:8 }}>Email ingestion, SharePoint sync, Maximo export, WhatsApp PDF collector, MQTT hook for UNS.</div>
        <div style={{ marginTop:12 }}>
          <button className="btn primary">Configure Connectors</button>
        </div>
      </div>
    </div>
  );
}
