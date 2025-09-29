import React from "react";

export default function Settings(){
  return (
    <div className="page">
      <div>
        <h2 className="h1">Settings</h2>
        <div className="sub">System configuration, connectors, and language settings</div>
      </div>

      <div className="card col">
        <div>
          <div className="small">Default language</div>
          <select style={{ padding:8, borderRadius:8 }}>
            <option>EN</option><option>ML</option><option>EN/ML</option>
          </select>
        </div>

        <div>
          <div className="small">Connector health</div>
          <div className="small">All connectors healthy</div>
        </div>
      </div>
    </div>
  );
}
