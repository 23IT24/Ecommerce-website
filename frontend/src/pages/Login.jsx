import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { setAuth } from "../auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setMsg("");
    try {
      const r = await api.post("/auth/login", { email, password });
      setAuth(r.data.token, r.data.user);
      nav("/");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Login failed");
    }
  }

  return (
    <div className="panel" style={{ maxWidth: 420, margin: "30px auto" }}>
      <h2>Login</h2>
      {msg && <div className="badge" style={{ background:"#fee" }}>{msg}</div>}
      <form onSubmit={submit}>
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn full">Login</button>
      </form>
      <div style={{ marginTop: 10 }}>
        <Link to="/forgot">Forgot password?</Link>
      </div>
      <div style={{ marginTop: 6 }}>
        New user? <Link to="/register">Create account</Link>
      </div>
      <div className="small" style={{ marginTop: 12 }}>
        Demo Admin: <b>admin@demo.com</b> / <b>Admin@123</b> (after running seed)
      </div>
    </div>
  );
}
