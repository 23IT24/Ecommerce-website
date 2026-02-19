import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api";
import { getUser } from "../auth";

export default function ProductDetails() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [msg, setMsg] = useState("");
  const nav = useNavigate();
  const user = getUser();

  useEffect(() => {
    api.get("/products/" + id).then(r => setP(r.data.product));
  }, [id]);

  async function add() {
    setMsg("");
    if (!user) return nav("/login");
    try {
      await api.post("/cart/add", { productId: id, qty: 1 });
      nav("/cart");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed");
    }
  }

  if (!p) return <div className="panel">Loading...</div>;
  const price = p.discountPrice ?? p.price;

  return (
    <div className="row">
      <div className="col">
        <div className="panel">
          <img className="img" style={{ height: 320, borderRadius: 12 }} src={p.images?.[0] || "https://picsum.photos/seed/placeholder/600/400"} alt={p.title} />
        </div>
      </div>
      <div className="col">
        <div className="panel">
          <h2 style={{ marginTop: 0 }}>{p.title}</h2>
          <div className="muted">Category: {p.categoryId?.name}</div>
          <div className="muted">Brand: {p.brand || "-"}</div>
          <p>{p.description}</p>
          <div className="price" style={{ fontSize: 22 }}>₹{price}</div>
          {p.discountPrice && <div className="muted">MRP ₹{p.price}</div>}
          {msg && <div className="badge" style={{ background:"#fee" }}>{msg}</div>}
          <button className="btn full" onClick={add}>Add to cart</button>
          <div style={{ marginTop: 10 }}>
            <Link to="/">← Back</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
