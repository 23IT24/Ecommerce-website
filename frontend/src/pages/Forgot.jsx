import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Forgot() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [otp, setOtp] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setMsg("");
    try {
      const r = await api.post("/auth/forgot-password", { email });
      setMsg(r.data.message + (r.data.devOtp ? ` (DEV OTP: ${r.data.devOtp})` : ""));
      setOtp(r.data.devOtp || "");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed");
    }
  }

  return (
    <div className="panel" style={{ maxWidth: 480, margin: "30px auto" }}>
      <h2>Forgot password</h2>
      {msg && <div className="badge" style={{ background:"#eef" }}>{msg}</div>}
      <form onSubmit={submit}>
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <button className="btn full">Send OTP</button>
      </form>

      <div style={{ marginTop: 12 }}>
        <button className="btn secondary" onClick={() => nav("/reset", { state: { email, otp } })}>
          I have OTP → Reset password
        </button>
      </div>
    </div>
  );
}
