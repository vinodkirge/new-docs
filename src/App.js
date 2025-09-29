import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Documents from "./pages/Documents";
import Upload from "./pages/Upload";
import Search from "./pages/Search";
import Workflow from "./pages/Workflow";
import Compliance from "./pages/Compliance";
import KnowledgeBase from "./pages/KnowledgeBase";
import Analytics from "./pages/Analytics";
import Integrations from "./pages/Integrations";
import Users from "./pages/Users";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Help from "./pages/Help";
import EmailAgent from "./pages/ai-agent/EmailAgent";
import WhatsAppAgent from "./pages/ai-agent/WhatsAppAgent";
import SharePointAgent from "./pages/ai-agent/SharePointAgent";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="app">
        {/* Sidebar and overlay */}
        <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
          <Sidebar onClose={() => setSidebarOpen(false)} />
        </div>

        {sidebarOpen && (
          <div className="overlay" onClick={() => setSidebarOpen(false)}></div>
        )}

        <div className="app-main">
          <Topbar onToggle={() => setSidebarOpen(s => !s)} />
          <div style={{ marginTop: 8 }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/upload" element={<Upload />} />
              <Route path="/search" element={<Search />} />
              <Route path="/workflow" element={<Workflow />} />
              <Route path="/compliance" element={<Compliance />} />
              <Route path="/knowledge" element={<KnowledgeBase />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/integrations" element={<Integrations />} />
              <Route path="/users" element={<Users />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/help" element={<Help />} />
              <Route path="/ai-agent/email" element={<EmailAgent />} />
              <Route path="/ai-agent/whatsapp" element={<WhatsAppAgent />} />
              <Route path="/ai-agent/sharepoint" element={<SharePointAgent />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}
