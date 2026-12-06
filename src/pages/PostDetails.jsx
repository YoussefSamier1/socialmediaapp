import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api, { errMsg, toList, toOne, idOf } from "../api.js";
import { FIELDS } from "../config.js";
import { useAuth } from "../AuthContext.jsx";
import PostCard from "../components/PostCard.jsx";
import EditModal from "../components/EditModal.jsx";

export default function PostDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState({ _id: id });
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [err, setErr] = useState("");
  const [edit, setEdit] = useState(null);

  const load = useCallback(async () => {
    try {
      const [p, c] = await Promise.all([api.get(`/posts/${id}`).catch(() => null), api.get(`/posts/${id}/comments`)]);
      if (p) setPost({ _id: id, ...toOne(p, "post") });
      setComments(toList(c, ["comments"])); setErr("");
    } catch (x) { setErr(errMsg(x)); }
  }, [id]);
  useEffect(() => { load(); }, [load]);

  const fd = (k, v) => { const f = new FormData(); f.append(k, v); return f; };
  const savePost = async (t) => {
    try { await api.put(`/posts/${id}`, fd(FIELDS.postBody, t)); load(); } catch (x) { alert(errMsg(x)); throw x; }
  };
  const delPost = async () => {
    if (!confirm("Delete post?")) return;
    try { await api.delete(`/posts/${id}`); nav("/"); } catch (x) { alert(errMsg(x)); }
  };
  const addComment = async (e) => {
    e.preventDefault();
    try { await api.post(`/posts/${id}/comments`, fd(FIELDS.commentBody, text)); setText(""); load(); }
    catch (x) { alert(errMsg(x)); }
  };
  const saveComment = async (t) => {
    try { await api.put(`/posts/${id}/comments/${idOf(edit.item)}`, fd(FIELDS.commentBody, t)); load(); }
    catch (x) { alert(errMsg(x)); throw x; }
  };
  const delComment = async (cid) => {
    if (!confirm("Delete comment?")) return;
    try { await api.delete(`/posts/${id}/comments/${cid}`); load(); } catch (x) { alert(errMsg(x)); }
  };

  const postOwner = idOf(post.user || post.author);
  return (
    <>
      {err && <p className="err">{err}</p>}
      <PostCard post={post} detail onEdit={() => setEdit({ type: "post", item: post })} onDelete={delPost} />
      <div className="card">
        <h3>Comments ({comments.length})</h3>
        <form onSubmit={addComment}>
          <input placeholder="Write a comment..." value={text} onChange={(e) => setText(e.target.value)} required />
          <button className="btn">Comment</button>
        </form>
        {comments.map((c) => {
          const u = c.commentCreator || c.user || {};
          const cid = idOf(c);
          const mine = user && idOf(u) === idOf(user);
          const canDelete = mine || (user && postOwner === idOf(user));
          return (
            <div className="cm" key={cid}>
              <b>{u.name || u.username || "User"}</b>
              <div>{c.content || c.body}</div>
              {mine && <button className="btn g" onClick={() => setEdit({ type: "comment", item: c })}>Edit</button>}
              {canDelete && <button className="btn d" onClick={() => delComment(cid)}>Delete</button>}
            </div>
          );
        })}
        {!comments.length && <p className="muted">No comments yet</p>}
      </div>
      {edit && (
        <EditModal
          title={edit.type === "post" ? "Edit post" : "Edit comment"}
          initial={edit.item.body || edit.item.content}
          onSave={edit.type === "post" ? savePost : saveComment}
          onClose={() => setEdit(null)}
        />
      )}
    </>
  );
}
