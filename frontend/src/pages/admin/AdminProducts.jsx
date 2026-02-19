import React, { useEffect, useState } from "react";
import api from "../../api";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [msg, setMsg] = useState("");

  const [form, setForm] = useState({
    title: "", description: "High quality product. Fast delivery. COD available.",
    categoryId: "", price: 999, discountPrice: 799, stock: 100,
    images: ["https://picsum.photos/seed/new/600/400"], brand: "DemoBrand"
  });

  async function load() {
    const cats = await api.get("/categories");
    setCategories(cats.data.categories);
    const r = await api.get("/products");
    setProducts(r.data.products);
  }
  useEffect(() => { load(); }, []);

  async function create() {
    setMsg("");
    try {
      await api.post("/products", form);
      setMsg("Created");
      await load();
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed");
    }
  }

  async function del(id) {
    await api.delete("/products/" + id);
    load();
  }

  return (
    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Admin: Products</h2>
      {msg && <div className="badge" style={{ background:"#eef" }}>{msg}</div>}

      <div className="row">
        <div className="col">
          <h3>Create Product</h3>
          <input className="input" placeholder="Title" value={form.title} onChange={e=>setForm(f=>({ ...f, title:e.target.value }))} />
          <textarea className="input" style={{ height: 80 }} value={form.description} onChange={e=>setForm(f=>({ ...f, description:e.target.value }))} />
          <select className="input" value={form.categoryId} onChange={e=>setForm(f=>({ ...f, categoryId:e.target.value }))}>
            <option value="">Select category</option>
            {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
          <input className="input" type="number" placeholder="Price" value={form.price} onChange={e=>setForm(f=>({ ...f, price:Number(e.target.value) }))} />
          <input className="input" type="number" placeholder="Discount Price" value={form.discountPrice} onChange={e=>setForm(f=>({ ...f, discountPrice:Number(e.target.value) }))} />
          <input className="input" placeholder="Brand" value={form.brand} onChange={e=>setForm(f=>({ ...f, brand:e.target.value }))} />
          <input className="input" placeholder="Image URL" value={form.images[0]} onChange={e=>setForm(f=>({ ...f, images:[e.target.value] }))} />
          <button className="btn" onClick={create} disabled={!form.title || !form.categoryId}>Create</button>
        </div>

        <div className="col">
          <h3>All Products</h3>
          <table className="table">
            <thead><tr><th>Title</th><th>Category</th><th>Price</th><th></th></tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id}>
                  <td>{p.title}</td>
                  <td className="small">{p.categoryId?.name}</td>
                  <td>₹{p.discountPrice ?? p.price}</td>
                  <td><button className="btn" onClick={()=>del(p._id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
