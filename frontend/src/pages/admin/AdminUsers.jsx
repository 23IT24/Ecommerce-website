import React, { useEffect, useState } from "react";
import api from "../../api";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/admin/users").then(r => setUsers(r.data.users));
  }, []);

  return (
    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Admin: Users</h2>
      <table className="table">
        <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Created</th></tr></thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td className="small">{u.email}</td>
              <td className="small">{u.phone}</td>
              <td className="small">{new Date(u.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
