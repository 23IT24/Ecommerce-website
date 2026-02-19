import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  async function load() {
    const r = await api.get("/cart");
    setCart(r.data.cart);
  }

  useEffect(() => { load(); }, []);

  const subTotal = useMemo(() => {
    if (!cart) return 0;
    return cart.items.reduce((s, it) => s + (it.priceAtTime * it.qty), 0);
  }, [cart]);

  async function update(productId, qty) {
    await api.put("/cart/update", { productId, qty });
    load();
  }

  async function remove(productId) {
    await api.delete("/cart/remove/" + productId);
    load();
  }

  if (!cart) return <div className="panel">Loading...</div>;

  return (
    <div className="row">
      <div className="col">
        <div className="panel">
          <h2 style={{ marginTop: 0 }}>Cart</h2>
          {cart.items.length === 0 && <div>Your cart is empty. <Link to="/">Shop now</Link></div>}
          {cart.items.map(it => (
            <div key={it.productId._id} className="panel" style={{ marginTop: 10 }}>
              <div style={{ display:"flex", gap: 10 }}>
                <img className="img" style={{ width: 120, height: 80, borderRadius: 10 }} src={it.productId.images?.[0] || "https://picsum.photos/seed/placeholder/600/400"} />
                <div style={{ flex: 1 }}>
                  <b>{it.productId.title}</b>
                  <div className="muted">₹{it.priceAtTime} each</div>
                  <div style={{ display:"flex", gap: 8, marginTop: 8, alignItems:"center" }}>
                    <button className="btn secondary" onClick={() => update(it.productId._id, it.qty - 1)}>-</button>
                    <span className="badge">Qty: {it.qty}</span>
                    <button className="btn secondary" onClick={() => update(it.productId._id, it.qty + 1)}>+</button>
                    <button className="btn" onClick={() => remove(it.productId._id)}>Remove</button>
                  </div>
                </div>
                <div style={{ fontWeight: 800 }}>₹{it.priceAtTime * it.qty}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ width: 320 }}>
        <div className="panel">
          <h3 style={{ marginTop: 0 }}>Summary</h3>
          <div>Subtotal: <b>₹{subTotal}</b></div>
          <div className="small">Payment: Cash on Delivery (default)</div>
          <button className="btn full" disabled={cart.items.length===0} onClick={() => nav("/checkout")}>
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  );
}
