import React from "react";

const USERS = [
  { id:1, name:"Alice Admin", role:"admin" },
  { id:2, name:"Bob Engineer", role:"engineer" }
];

export default function Users(){
  return (
    <div className="page">
      <div>
        <h2 className="h1">Users & Admin</h2>
        <div className="sub">Manage roles, RBAC and audit access</div>
      </div>

      <div className="card">
        <table className="table">
          <thead><tr><th>Name</th><th>Role</th><th>Action</th></tr></thead>
          <tbody>
            {USERS.map(u => (
              <tr key={u.id}>
                <td style={{ fontWeight:700 }}>{u.name}</td>
                <td className="small">{u.role}</td>
                <td><button className="btn ghost">Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
