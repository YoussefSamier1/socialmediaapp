import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { errMsg } from "../api.js";
import { FIELDS } from "../config.js";
import { useAuth } from "../AuthContext.jsx";

export default function ChangePassword() {
  const nav = useNavigate();
  const { setToken } = useAuth();
  const [oldP, setOld] = useState("");
  const [newP, setNew] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setErr(""); setBusy(true);
    try {
      const r = await api.patch("/users/change-password", { [FIELDS.oldPassword]: oldP, [FIELDS.newPassword]: newP });
      if (r.data?.data?.token) setToken(r.data.data.token);
      alert("Password changed"); nav("/");
    } catch (x) { setErr(errMsg(x)); } finally { setBusy(false); }
  };
  return (
    <form className="card" onSubmit={submit}>
      <h2>Keep your account secure</h2><p className="muted" style={{marginTop:-14,marginBottom:22}}>Choose a strong password you haven’t used before.</p>
      <input type="password" placeholder="Current password" value={oldP} onChange={(e) => setOld(e.target.value)} required />
      <input type="password" placeholder="New password" value={newP} onChange={(e) => setNew(e.target.value)} required />
      <button className="btn" disabled={busy}>{busy ? "..." : "Change"}</button>
      <p className="err">{err}</p>
    </form>
  );
}
