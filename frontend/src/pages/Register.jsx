import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { setAuth } from "../auth";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setMsg("");
    try {
      const r = await api.post("/auth/register", { name, email, phone, password });
      setAuth(r.data.token, r.data.user);
      nav("/");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Signup failed");
    }
  }

  return (
    <div className="panel" style={{ maxWidth: 420, margin: "30px auto" }}>
      <h2>Sign up</h2>
      {msg && <div className="badge" style={{ background:"#fee" }}>{msg}</div>}
      <form onSubmit={submit}>
        <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} />
        <input className="input" placeholder="Password (min 6)" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn full">Create account</button>
      </form>
      <div style={{ marginTop: 10 }}>
        Already have account? <Link to="/login">Login</Link>
      </div>
    </div>
  );
}
