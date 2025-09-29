import React, { useState } from "react";

const dummyEmployees = [
  {
    id: 1,
    name: "Arjun Mehta",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    department: "Engineering",
    dateOfJoining: "2018-06-12",
    status: "Active",
    email: "arjun.mehta@metrocorp.com",
    phone: "+91 98765 43210",
    documentsSent: 34,
    lastActivity: "2025-09-25",
  },
  {
    id: 2,
    name: "Priya Sharma",
    photo: "https://randomuser.me/api/portraits/women/45.jpg",
    department: "HR",
    dateOfJoining: "2015-03-10",
    status: "Retired",
    email: "priya.sharma@metrocorp.com",
    phone: "+91 99876 54321",
    documentsSent: 120,
    lastActivity: "2024-12-18",
  },
  {
    id: 3,
    name: "Ravi Kumar",
    photo: "https://randomuser.me/api/portraits/men/76.jpg",
    department: "Procurement",
    dateOfJoining: "2020-01-20",
    status: "Active",
    email: "ravi.kumar@metrocorp.com",
    phone: "+91 96543 21876",
    documentsSent: 18,
    lastActivity: "2025-09-28",
  },
  {
    id: 4,
    name: "Meena Iyer",
    photo: "https://randomuser.me/api/portraits/women/60.jpg",
    department: "Compliance",
    dateOfJoining: "2016-09-15",
    status: "Active",
    email: "meena.iyer@metrocorp.com",
    phone: "+91 91234 56789",
    documentsSent: 50,
    lastActivity: "2025-09-29",
  },
];

export default function Employees() {
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const filteredEmployees = dummyEmployees.filter(
    (emp) =>
      (search === "" ||
        emp.name.toLowerCase().includes(search.toLowerCase()) ||
        emp.department.toLowerCase().includes(search.toLowerCase())) &&
      (filterDept === "" || emp.department === filterDept) &&
      (filterStatus === "" || emp.status === filterStatus)
  );

  return (
    <div style={{ padding: "30px", fontFamily: "Inter, sans-serif", background: "#F9FAFB", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ marginBottom: "30px" }}>
        <h2 style={{ fontSize: "30px", marginBottom: "6px", color: "#1F2937" }}>👩‍💼 Employees Directory</h2>
        <p style={{ color: "#4B5563" }}>AI-tracked employee details based on platform activity.</p>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="🔍 Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: "1 1 300px",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #D1D5DB",
            fontSize: "15px",
          }}
        />

        <select
          value={filterDept}
          onChange={(e) => setFilterDept(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #D1D5DB",
            fontSize: "15px",
            minWidth: "180px",
          }}
        >
          <option value="">All Departments</option>
          <option>Engineering</option>
          <option>HR</option>
          <option>Procurement</option>
          <option>Compliance</option>
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #D1D5DB",
            fontSize: "15px",
            minWidth: "150px",
          }}
        >
          <option value="">All Status</option>
          <option>Active</option>
          <option>Retired</option>
        </select>
      </div>

      {/* Employee Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredEmployees.map((emp) => (
          <div
            key={emp.id}
            onClick={() => setSelectedEmployee(emp)}
            style={{
              background: "#fff",
              borderRadius: "16px",
              padding: "20px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
              textAlign: "center",
              cursor: "pointer",
              transition: "0.3s",
              border: "1px solid #E5E7EB",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0px)")}
          >
            <img
              src={emp.photo}
              alt={emp.name}
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                objectFit: "cover",
                marginBottom: "12px",
              }}
            />
            <h3 style={{ margin: "6px 0", color: "#1E3A8A" }}>{emp.name}</h3>
            <p style={{ color: "#4B5563", margin: "4px 0" }}>{emp.department}</p>
            <p style={{ fontSize: "14px", color: "#6B7280", margin: "6px 0" }}>Joined: {emp.dateOfJoining}</p>

            <span
              style={{
                padding: "4px 12px",
                borderRadius: "20px",
                background: emp.status === "Active" ? "#DCFCE7" : "#FEE2E2",
                color: emp.status === "Active" ? "#166534" : "#B91C1C",
                fontSize: "13px",
                fontWeight: 600,
              }}
            >
              {emp.status}
            </span>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {selectedEmployee && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
          onClick={() => setSelectedEmployee(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "30px",
              width: "420px",
              boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <img
                src={selectedEmployee.photo}
                alt={selectedEmployee.name}
                style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: "15px",
                }}
              />
              <h2 style={{ margin: "0", color: "#1E3A8A" }}>{selectedEmployee.name}</h2>
              <p style={{ margin: "4px 0", color: "#4B5563" }}>{selectedEmployee.department}</p>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: "20px",
                  background:
                    selectedEmployee.status === "Active" ? "#DCFCE7" : "#FEE2E2",
                  color: selectedEmployee.status === "Active" ? "#166534" : "#B91C1C",
                  fontWeight: 600,
                  fontSize: "14px",
                }}
              >
                {selectedEmployee.status}
              </span>
            </div>

            <hr style={{ margin: "20px 0", border: "none", borderTop: "1px solid #E5E7EB" }} />

            <div style={{ fontSize: "15px", color: "#374151" }}>
              <p><strong>📅 Date of Joining:</strong> {selectedEmployee.dateOfJoining}</p>
              <p><strong>📨 Email:</strong> {selectedEmployee.email}</p>
              <p><strong>📞 Phone:</strong> {selectedEmployee.phone}</p>
              <p><strong>📁 Documents Sent:</strong> {selectedEmployee.documentsSent}</p>
              <p><strong>⏱ Last Activity:</strong> {selectedEmployee.lastActivity}</p>
            </div>

            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <button
                onClick={() => setSelectedEmployee(null)}
                style={{
                  background: "#2563EB",
                  color: "#fff",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
