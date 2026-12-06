import { useEffect, useState, useCallback } from "react";
import api, { errMsg, toList, idOf } from "../api.js";
import { FIELDS, PAGE_SIZE } from "../config.js";
import PostCard from "../components/PostCard.jsx";
import EditModal from "../components/EditModal.jsx";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [more, setMore] = useState(false);
  const [body, setBody] = useState("");
  const [image, setImage] = useState(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);

  const load = useCallback(async (p = 1) => {
    setLoading(true);
    try {
      const items = toList(await api.get("/posts", { params: { page: p, limit: PAGE_SIZE } }), ["posts"]);
      setPosts((old) => (p === 1 ? items : [...old, ...items]));
      setMore(items.length >= PAGE_SIZE); setPage(p); setErr("");
    } catch (x) { setErr(errMsg(x)); } finally { setLoading(false); }
  }, []);
  useEffect(() => { load(1); }, [load]);

  const create = async (e) => {
    e.preventDefault();
    const fd = new FormData(); fd.append(FIELDS.postBody, body); if (image) fd.append("image", image);
    try { await api.post("/posts", fd); setBody(""); setImage(null); e.target.reset(); load(1); }
    catch (x) { alert(errMsg(x)); }
  };
  const save = async (text) => {
    const fd = new FormData(); fd.append(FIELDS.postBody, text);
    try { await api.put(`/posts/${idOf(editing)}`, fd); load(1); } catch (x) { alert(errMsg(x)); throw x; }
  };
  const del = async (id) => {
    if (!confirm("Delete post?")) return;
    try { await api.delete(`/posts/${id}`); load(1); } catch (x) { alert(errMsg(x)); }
  };

  return (
    <>
      <section style={{marginBottom:24}}>
        <p className="muted" style={{fontWeight:800,letterSpacing:2,textTransform:"uppercase",marginBottom:8}}>YOUR COMMUNITY SPACE</p>
        <h1 style={{fontSize:32,margin:"0 0 8px"}}>Discover what’s happening.</h1>
        <p className="muted" style={{fontSize:14,margin:0}}>Share an update, connect with people, and keep the conversation going.</p>
      </section>
      <form className="card" onSubmit={create}>
        <textarea placeholder="What's on your mind?" value={body} onChange={(e) => setBody(e.target.value)} required />
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        <button className="btn">Share post</button>
      </form>
      {err && <p className="err">{err}</p>}
      {posts.map((p) => <PostCard key={idOf(p)} post={p} onEdit={setEditing} onDelete={del} />)}
      {!loading && !posts.length && !err && <div className="card"><h3>Your feed is waiting</h3><p className="muted">Be the first to share something with the community.</p></div>}
      {loading && <p className="muted">Loading your feed…</p>}
      {more && !loading && <button className="btn" onClick={() => load(page + 1)}>Load more</button>}
      {editing && <EditModal title="Edit post" initial={editing.body || editing.content} onSave={save} onClose={() => setEditing(null)} />}
    </>
  );
}
