import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ p }) {
  const price = p.discountPrice ?? p.price;
  return (
    <div className="card">
      <img className="img" src={p.images?.[0] || "https://picsum.photos/seed/placeholder/600/400"} alt={p.title} />
      <div className="card-body">
        <div className="title">{p.title}</div>
        <div className="muted">{p.brand || "Brand"}</div>
        <div className="price">₹{price}</div>
        <Link className="btn full" to={`/product/${p._id}`}>View</Link>
      </div>
    </div>
  );
}
