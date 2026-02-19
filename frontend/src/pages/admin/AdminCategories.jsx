import React, { useEffect, useState } from "react";
import api from "../../api";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name:"", slug:"" });
  const [msg, setMsg] = useState("");

  async function load() {
    const r = await api.get("/categories");
    setCategories(r.data.categories);
  }
  useEffect(() => { load(); }, []);

  async function create() {
    setMsg("");
    try {
      await api.post("/categories", form);
      setForm({ name:"", slug:"" });
      load();
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed");
    }
  }

  async function del(id) {
    await api.delete("/categories/" + id);
    load();
  }

  return (
    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Admin: Categories</h2>
      {msg && <div className="badge" style={{ background:"#fee" }}>{msg}</div>}
      <div className="row">
        <div className="col">
          <h3>Create Category</h3>
          <input className="input" placeholder="Name" value={form.name} onChange={e=>setForm(f=>({ ...f, name:e.target.value }))} />
          <input className="input" placeholder="Slug (e.g., dresses)" value={form.slug} onChange={e=>setForm(f=>({ ...f, slug:e.target.value }))} />
          <button className="btn" onClick={create}>Create</button>
        </div>
        <div className="col">
          <h3>All Categories</h3>
          <table className="table">
            <thead><tr><th>Name</th><th>Slug</th><th></th></tr></thead>
            <tbody>
              {categories.map(c => (
                <tr key={c._id}>
                  <td>{c.name}</td><td className="small">{c.slug}</td>
                  <td><button className="btn" onClick={()=>del(c._id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
