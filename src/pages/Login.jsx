import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { errMsg } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

export default function Login() {
  const nav = useNavigate();
  const { setToken } = useAuth();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setErr(""); setBusy(true);
    const body = id.includes("@") ? { email: id, password } : { username: id, password };
    try {
      const res = await api.post("/users/signin", body);
      setToken(res.data.data.token); nav("/");
    } catch (x) { setErr(errMsg(x)); } finally { setBusy(false); }
  };
  return (
    <form className="card" onSubmit={submit}>
      <h2>Welcome back</h2><p className="muted" style={{marginTop:-14,marginBottom:22}}>Sign in to continue to your community.</p>
      <input placeholder="Email or username" value={id} onChange={(e) => setId(e.target.value)} required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button className="btn" disabled={busy}>{busy ? "..." : "Login"}</button>
      <p className="err">{err}</p>
    </form>
  );
}
