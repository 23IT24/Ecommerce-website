import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

export default function Track() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    api.get("/orders/" + id).then(r => setOrder(r.data.order));
  }, [id]);

  if (!order) return <div className="panel">Loading...</div>;

  return (
    <div className="row">
      <div className="col">
        <div className="panel">
          <h2 style={{ marginTop: 0 }}>Track Order</h2>
          <div className="small">Order ID: {order._id}</div>
          <div style={{ marginTop: 8 }}>
            Current Status: <span className="badge">{order.status}</span>
          </div>

          <h3 style={{ marginTop: 14 }}>Tracking Timeline</h3>
          {order.tracking.map((t, idx) => (
            <div key={idx} className="panel" style={{ marginTop: 8 }}>
              <b>{t.status}</b>
              <div className="small">{new Date(t.time).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ width: 340 }}>
        <div className="panel">
          <h3 style={{ marginTop: 0 }}>Payment</h3>
          <div className="badge">COD</div>
          <div className="small">Payment Status: {order.payment.status}</div>

          <h3 style={{ marginTop: 14 }}>Total</h3>
          <div>Subtotal: ₹{order.totals.subTotal}</div>
          <div>Discount: ₹{order.totals.discount}</div>
          <div style={{ fontWeight: 800, fontSize: 18, marginTop: 6 }}>₹{order.totals.finalTotal}</div>
        </div>
      </div>
    </div>
  );
}
