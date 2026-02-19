import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Checkout() {
  const [cart, setCart] = useState(null);
  const [couponCode, setCouponCode] = useState("SAVE10");
  const [discount, setDiscount] = useState(0);
  const [msg, setMsg] = useState("");

  const [address, setAddress] = useState({ line1: "", city: "", pincode: "", state: "" });
  const nav = useNavigate();

  async function load() {
    const r = await api.get("/cart");
    setCart(r.data.cart);
  }
  useEffect(() => { load(); }, []);

  const subTotal = useMemo(() => {
    if (!cart) return 0;
    return cart.items.reduce((s, it) => s + it.priceAtTime * it.qty, 0);
  }, [cart]);

  async function apply() {
    setMsg("");
    try {
      const r = await api.post("/coupons/apply", { code: couponCode, subTotal });
      setDiscount(r.data.coupon.discount);
      setMsg(`Coupon applied: ${r.data.coupon.code} (Discount ₹${r.data.coupon.discount})`);
    } catch (err) {
      setDiscount(0);
      setMsg(err?.response?.data?.message || "Coupon invalid");
    }
  }

  async function placeOrder() {
    setMsg("");
    try {
      const r = await api.post("/orders/create", { address, couponCode });
      nav("/track/" + r.data.order._id);
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed");
    }
  }

  if (!cart) return <div className="panel">Loading...</div>;
  const finalTotal = Math.max(0, subTotal - discount);

  return (
    <div className="row">
      <div className="col">
        <div className="panel">
          <h2 style={{ marginTop: 0 }}>Checkout</h2>
          <div className="badge">Payment: Cash on Delivery (COD)</div>

          <h3>Delivery Address</h3>
          <input className="input" placeholder="Address line" value={address.line1} onChange={e=>setAddress(a=>({ ...a, line1:e.target.value }))} />
          <input className="input" placeholder="City" value={address.city} onChange={e=>setAddress(a=>({ ...a, city:e.target.value }))} />
          <input className="input" placeholder="Pincode" value={address.pincode} onChange={e=>setAddress(a=>({ ...a, pincode:e.target.value }))} />
          <input className="input" placeholder="State" value={address.state} onChange={e=>setAddress(a=>({ ...a, state:e.target.value }))} />

          <h3>Coupon / Offer</h3>
          <div style={{ display:"flex", gap: 8 }}>
            <input className="input" style={{ margin:0 }} placeholder="Coupon code" value={couponCode} onChange={e=>setCouponCode(e.target.value)} />
            <button className="btn secondary" onClick={apply}>Apply</button>
          </div>

          {msg && <div className="badge" style={{ background:"#eef", marginTop: 10 }}>{msg}</div>}
        </div>
      </div>

      <div style={{ width: 340 }}>
        <div className="panel">
          <h3 style={{ marginTop: 0 }}>Order Summary</h3>
          <div>Subtotal: <b>₹{subTotal}</b></div>
          <div>Discount: <b>₹{discount}</b></div>
          <div style={{ marginTop: 8, fontSize: 18 }}>Final Total: <b>₹{finalTotal}</b></div>
          <button className="btn full" onClick={placeOrder} disabled={!address.line1 || !address.city || !address.pincode || !address.state}>
            Place Order
          </button>
          <div className="small" style={{ marginTop: 8 }}>
            After placing, you can track status. Admin can update status → notifications sent.
          </div>
        </div>
      </div>
    </div>
  );
}
