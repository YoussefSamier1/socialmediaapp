import { useState } from "react";
export default function EditModal({ title, initial, onSave, onClose }) {
  const [v, setV] = useState(initial || "");
  const [busy, setBusy] = useState(false);
  const save = async (e) => {
    e.preventDefault(); setBusy(true);
    try { await onSave(v); onClose(); } finally { setBusy(false); }
  };
  return (
    <div className="modal" onClick={onClose}>
      <form className="card" onClick={(e) => e.stopPropagation()} onSubmit={save}>
        <h3>{title}</h3>
        <textarea rows={4} value={v} onChange={(e) => setV(e.target.value)} required />
        <button className="btn" disabled={busy}>Save</button>
        <button type="button" className="btn g" onClick={onClose}>Cancel</button>
      </form>
    </div>
  );
}
