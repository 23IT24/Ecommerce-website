import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api";

export default function Reset() {
  const loc = useLocation();
  const nav = useNavigate();
  const [email, setEmail] = useState(loc.state?.email || "");
  const [otp, setOtp] = useState(loc.state?.otp || "");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState("");

  async function submit(e) {
    e.preventDefault();
    setMsg("");
    try {
      const r = await api.post("/auth/reset-password", { email, otp, newPassword });
      setMsg(r.data.message);
      setTimeout(() => nav("/login"), 700);
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed");
    }
  }

  return (
    <div className="panel" style={{ maxWidth: 480, margin: "30px auto" }}>
      <h2>Reset password</h2>
      {msg && <div className="badge" style={{ background:"#eef" }}>{msg}</div>}
      <form onSubmit={submit}>
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" placeholder="OTP" value={otp} onChange={e=>setOtp(e.target.value)} />
        <input className="input" placeholder="New password" type="password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} />
        <button className="btn full">Reset</button>
      </form>
    </div>
  );
}
