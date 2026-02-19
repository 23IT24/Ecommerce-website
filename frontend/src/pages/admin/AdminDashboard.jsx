import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/admin/dashboard").then(r => setStats(r.data.stats));
  }, []);

  return (
    <div>
      <div className="panel">
        <h2 style={{ marginTop: 0 }}>Admin Dashboard</h2>
        <div className="small">Manage products, categories, orders, users, and coupons.</div>
      </div>

      {stats && (
        <div className="kpi" style={{ marginTop: 12 }}>
          <div className="panel"><div className="small">Users</div><div style={{ fontSize: 26, fontWeight: 900 }}>{stats.users}</div></div>
          <div className="panel"><div className="small">Orders</div><div style={{ fontSize: 26, fontWeight: 900 }}>{stats.orders}</div></div>
          <div className="panel"><div className="small">Products</div><div style={{ fontSize: 26, fontWeight: 900 }}>{stats.products}</div></div>
          <div className="panel"><div className="small">Pending</div><div style={{ fontSize: 26, fontWeight: 900 }}>{stats.pendingDeliveries}</div></div>
        </div>
      )}

      <div className="panel" style={{ marginTop: 12 }}>
        <div style={{ display:"flex", gap: 10, flexWrap:"wrap" }}>
          <Link className="btn secondary" to="/admin/orders">Orders</Link>
          <Link className="btn secondary" to="/admin/products">Products</Link>
          <Link className="btn secondary" to="/admin/categories">Categories</Link>
          <Link className="btn secondary" to="/admin/users">Users</Link>
          <Link className="btn secondary" to="/admin/coupons">Coupons</Link>
        </div>
      </div>
    </div>
  );
}
