import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders/my").then(r => setOrders(r.data.orders));
  }, []);

  return (
    <div className="panel">
      <h2 style={{ marginTop: 0 }}>My Orders</h2>
      {orders.length === 0 && <div>No orders yet.</div>}
      <table className="table">
        <thead>
          <tr><th>Order</th><th>Status</th><th>Total</th><th>Action</th></tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o._id}>
              <td className="small">{o._id}</td>
              <td><span className="badge">{o.status}</span></td>
              <td>₹{o.totals.finalTotal}</td>
              <td><Link className="btn secondary" to={`/track/${o._id}`}>Track</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
