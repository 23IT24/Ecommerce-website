import React, { useEffect, useState } from "react";
import api from "../../api";

const statuses = ["PLACED","CONFIRMED","PACKED","SHIPPED","OUT_FOR_DELIVERY","DELIVERED"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState("");

  async function load() {
    const r = await api.get("/orders/admin/all/list");
    setOrders(r.data.orders);
  }
  useEffect(() => { load(); }, []);

  async function update(id, status) {
    setMsg("");
    try {
      await api.put(`/orders/admin/${id}/status`, { status });
      setMsg("Status updated");
      load();
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed");
    }
  }

  return (
    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Admin: Orders</h2>
      {msg && <div className="badge" style={{ background:"#eef" }}>{msg}</div>}
      <table className="table">
        <thead>
          <tr><th>Order</th><th>User</th><th>Total</th><th>Status</th><th>Update</th></tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o._id}>
              <td className="small">{o._id}</td>
              <td className="small">{o.userId?.name} <br/> {o.userId?.email}</td>
              <td>₹{o.totals.finalTotal}</td>
              <td><span className="badge">{o.status}</span></td>
              <td>
                <select className="input" style={{ margin:0, padding:8 }} value={o.status} onChange={(e)=>update(o._id, e.target.value)}>
                  {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="small">
        When you change status to <b>DELIVERED</b>, notifications are created for both user and admin.
      </div>
    </div>
  );
}
