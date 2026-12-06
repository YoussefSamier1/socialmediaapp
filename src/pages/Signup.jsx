import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { errMsg } from "../api.js";

export default function Signup() {
  const nav = useNavigate();
  const [f, setF] = useState({ name: "", username: "", email: "", password: "", rePassword: "", dateOfBirth: "", gender: "male" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (e) => setF({ ...f, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setErr("");
    if (f.password !== f.rePassword) return setErr("Passwords do not match");
    const body = Object.fromEntries(Object.entries(f).filter(([, v]) => v !== ""));
    setBusy(true);
    try { await api.post("/users/signup", body); alert("Account created, please login"); nav("/login"); }
    catch (x) { setErr(errMsg(x)); } finally { setBusy(false); }
  };
  return (
    <form className="card" onSubmit={submit}>
      <h2>Join the community</h2><p className="muted" style={{marginTop:-14,marginBottom:22}}>Create your account and start sharing.</p>
      <input name="name" placeholder="Name" onChange={set} required />
      <input name="username" placeholder="Username (optional)" onChange={set} />
      <input name="email" type="email" placeholder="Email" onChange={set} required />
      <input name="dateOfBirth" type="date" onChange={set} required />
      <select name="gender" value={f.gender} onChange={set}>
        <option value="male">Male</option><option value="female">Female</option>
      </select>
      <input name="password" type="password" placeholder="Password" onChange={set} required />
      <input name="rePassword" type="password" placeholder="Confirm password" onChange={set} required />
      <button className="btn" disabled={busy}>{busy ? "..." : "Create account"}</button>
      <p className="err">{err}</p>
    </form>
  );
}
