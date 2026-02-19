import React, { useEffect, useState } from "react";
import api from "../api";

export default function Notifications() {
  const [list, setList] = useState([]);

  async function load() {
    const r = await api.get("/notifications");
    setList(r.data.notifications);
  }

  useEffect(() => { load(); }, []);

  async function markRead(id) {
    await api.put(`/notifications/${id}/read`);
    load();
  }

  return (
    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Notifications</h2>
      {list.length === 0 && <div>No notifications.</div>}
      {list.map(n => (
        <div key={n._id} className="panel" style={{ marginTop: 10, background: n.read ? "#fff" : "#f0fff4" }}>
          <div style={{ display:"flex", justifyContent:"space-between", gap: 10 }}>
            <div>
              <b>{n.title}</b>
              <div className="small">{n.message}</div>
              <div className="small">{new Date(n.createdAt).toLocaleString()}</div>
            </div>
            {!n.read && <button className="btn secondary" onClick={() => markRead(n._id)}>Mark read</button>}
          </div>
        </div>
      ))}
    </div>
  );
}
