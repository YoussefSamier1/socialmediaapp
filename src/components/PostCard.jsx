import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";
import { idOf } from "../api.js";
export default function PostCard({ post, detail, onEdit, onDelete }) {
  const { user } = useAuth();
  const u = post.user || post.author || {};
  const id = idOf(post);
  const mine = user && idOf(u) && idOf(u) === idOf(user);
  return (
    <div className="card">
      <b>{u.name || u.username || "User"}</b>{" "}
      <span className="muted">{post.createdAt && new Date(post.createdAt).toLocaleString()}</span>
      <p>{post.body || post.content}</p>
      {post.image && <img className="pic" src={post.image} alt="" />}
      <div>
        {!detail && <Link className="btn" to={`/post/${id}`}>Details</Link>}
        {mine && <>
          <button className="btn g" onClick={() => onEdit(post)}>Edit</button>
          <button className="btn d" onClick={() => onDelete(id)}>Delete</button>
        </>}
      </div>
    </div>
  );
}
