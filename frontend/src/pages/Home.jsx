import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import api from "../api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [cat, setCat] = useState("");

  useEffect(() => {
    api.get("/categories").then(r => setCategories(r.data.categories));
  }, []);

  useEffect(() => {
    const query = new URLSearchParams();
    if (q) query.set("search", q);
    if (cat) query.set("category", cat);
    api.get("/products?" + query.toString()).then(r => setProducts(r.data.products));
  }, [q, cat]);

  return (
    <div>
      <div className="panel" style={{ marginBottom: 12 }}>
        <div style={{ display:"flex", gap: 10, alignItems:"center", flexWrap:"wrap" }}>
          <b>Categories:</b>
          <button className="btn secondary" onClick={() => setCat("")}>All</button>
          {categories.map(c => (
            <button key={c._id} className="btn secondary" onClick={() => setCat(c.slug)}>{c.name}</button>
          ))}
          {q && <span className="badge">Search: {q}</span>}
          {cat && <span className="badge">Category: {cat}</span>}
        </div>
        <div className="small" style={{ marginTop: 8 }}>
          Tip: Press <b>Enter</b> in search bar to search products.
        </div>
      </div>

      <div className="grid">
        {products.map(p => <ProductCard key={p._id} p={p} />)}
      </div>

      {products.length === 0 && (
        <div className="panel" style={{ marginTop: 12 }}>
          No products found.
        </div>
      )}
    </div>
  );
}
