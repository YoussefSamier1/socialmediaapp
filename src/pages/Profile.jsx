import { useEffect, useState } from "react";
import api, { errMsg, toOne } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => {
    api.get("/users/profile-data").then((r) => setUser(toOne(r, "user"))).catch((x) => setErr(errMsg(x)));
  }, [setUser]);
  const upload = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    const fd = new FormData(); fd.append("photo", file);
    try {
      await api.put("/users/upload-photo", fd);
      const r = await api.get("/users/profile-data"); setUser(toOne(r, "user")); setMsg("Photo updated");
    } catch (x) { setErr(errMsg(x)); }
  };
  if (err && !user) return <p className="err">{err}</p>;
  if (!user) return <p>Loading...</p>;
  return (
    <div className="card">
      <h2>{user.name}</h2>
      {user.photo && <img className="avatar" src={user.photo} alt="" />}
      <p>Email: {user.email}</p><p>Username: {user.username}</p>
      <p>Gender: {user.gender}</p><p>Birth date: {user.dateOfBirth}</p>
      <label className="muted">Change photo: <input type="file" accept="image/*" onChange={upload} /></label>
      <p className="ok">{msg}</p><p className="err">{err}</p>
    </div>
  );
}
