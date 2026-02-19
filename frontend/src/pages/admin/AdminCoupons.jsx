import React, { useEffect, useState } from "react";
import api from "../../api";

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState([]);
  const [msg, setMsg] = useState("");

  const [form, setForm] = useState({
    code: "NEW10",
    type: "PERCENT",
    value: 10,
    minOrder: 500,
    maxDiscount: 200,
    expiryDate: new Date(Date.now() + 30*24*60*60*1000).toISOString().slice(0,10),
    isActive: true
  });

  async function load() {
    const r = await api.get("/coupons");
    setCoupons(r.data.coupons);
  }
  useEffect(() => { load(); }, []);

  async function create() {
    setMsg("");
    try {
      await api.post("/coupons", { ...form, expiryDate: form.expiryDate });
      setMsg("Coupon created");
      load();
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed");
    }
  }

  return (
    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Admin: Coupons</h2>
      {msg && <div className="badge" style={{ background:"#eef" }}>{msg}</div>}

      <div className="row">
        <div className="col">
          <h3>Create Coupon</h3>
          <input className="input" placeholder="Code" value={form.code} onChange={e=>setForm(f=>({ ...f, code:e.target.value }))} />
          <select className="input" value={form.type} onChange={e=>setForm(f=>({ ...f, type:e.target.value }))}>
            <option value="PERCENT">PERCENT</option>
            <option value="FLAT">FLAT</option>
          </select>
          <input className="input" type="number" placeholder="Value" value={form.value} onChange={e=>setForm(f=>({ ...f, value:Number(e.target.value) }))} />
          <input className="input" type="number" placeholder="Min Order" value={form.minOrder} onChange={e=>setForm(f=>({ ...f, minOrder:Number(e.target.value) }))} />
          <input className="input" type="number" placeholder="Max Discount" value={form.maxDiscount} onChange={e=>setForm(f=>({ ...f, maxDiscount:Number(e.target.value) }))} />
          <input className="input" type="date" value={form.expiryDate} onChange={e=>setForm(f=>({ ...f, expiryDate:e.target.value }))} />
          <button className="btn" onClick={create}>Create</button>
          <div className="small">Try coupons: <b>SAVE10</b>, <b>FLAT50</b>, <b>FREESHIP</b> (seeded)</div>
        </div>

        <div className="col">
          <h3>All Coupons</h3>
          <table className="table">
            <thead><tr><th>Code</th><th>Type</th><th>Value</th><th>Expiry</th><th>Active</th></tr></thead>
            <tbody>
              {coupons.map(c => (
                <tr key={c._id}>
                  <td><b>{c.code}</b></td>
                  <td className="small">{c.type}</td>
                  <td>{c.value}</td>
                  <td className="small">{new Date(c.expiryDate).toLocaleDateString()}</td>
                  <td>{c.isActive ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
