import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from "recharts";

export default function Dashboard() {
  // Dummy summary stats
  const stats = [
    { label: "Total Documents", value: 1260, color: "#4A90E2" },
    { label: "Pending Actions", value: 342, color: "#E94E77" },
    { label: "Completed Tasks", value: 918, color: "#7ED321" },
    { label: "High Risk Docs", value: 76, color: "#F5A623" },
  ];

  // Dummy pie chart for risk distribution
  const riskData = [
    { name: "Low", value: 720 },
    { name: "Medium", value: 464 },
    { name: "High", value: 76 },
  ];
  const COLORS = ["#7ED321", "#F5A623", "#E94E77"];

  // Dummy bar chart - Department breakdown
  const deptData = [
    { department: "Engineering", documents: 400 },
    { department: "Finance", documents: 260 },
    { department: "HR", documents: 180 },
    { department: "Operations", documents: 300 },
    { department: "Compliance", documents: 120 },
  ];

  // Dummy line chart - Monthly trends
  const monthlyData = [
    { month: "Jan", docs: 80 },
    { month: "Feb", docs: 110 },
    { month: "Mar", docs: 140 },
    { month: "Apr", docs: 200 },
    { month: "May", docs: 220 },
    { month: "Jun", docs: 260 },
    { month: "Jul", docs: 300 },
    { month: "Aug", docs: 290 },
    { month: "Sep", docs: 320 },
  ];

  // Dummy recent activity
  const recentDocs = [
    { id: 1, title: "Fire Safety Audit Report", date: "2025-09-25", dept: "Compliance" },
    { id: 2, title: "New CAD Drawings for Depot", date: "2025-09-24", dept: "Engineering" },
    { id: 3, title: "Updated HR Policy Document", date: "2025-09-23", dept: "HR" },
    { id: 4, title: "Vendor Invoice Approval", date: "2025-09-22", dept: "Finance" },
    { id: 5, title: "SOP: Crowd Management", date: "2025-09-20", dept: "Operations" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>📊 KMRL Intelligence Dashboard</h1>

      {/* Top Stat Cards */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {stats.map((stat, index) => (
          <div
            key={index}
            style={{
              flex: "1 1 200px",
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
              borderTop: `5px solid ${stat.color}`,
            }}
          >
            <h3 style={{ margin: 0 }}>{stat.label}</h3>
            <h2 style={{ fontSize: "2rem", color: stat.color }}>{stat.value}</h2>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {/* Risk Pie Chart */}
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>📉 Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {riskData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Department Bar Chart */}
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>🏢 Documents by Department</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={deptData}>
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="documents" fill="#4A90E2" barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Trends Line Chart */}
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
          marginTop: "30px",
        }}
      >
        <h3>📈 Documents Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="docs" stroke="#E94E77" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Activity */}
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
          marginTop: "30px",
        }}
      >
        <h3>📬 Recent Document Activity</h3>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "15px" }}>
          <thead>
            <tr style={{ background: "#f4f4f4" }}>
              <th style={{ padding: "10px", textAlign: "left" }}>Title</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Date</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Department</th>
            </tr>
          </thead>
          <tbody>
            {recentDocs.map((doc) => (
              <tr key={doc.id} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "10px" }}>{doc.title}</td>
                <td style={{ padding: "10px" }}>{doc.date}</td>
                <td style={{ padding: "10px" }}>{doc.dept}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
