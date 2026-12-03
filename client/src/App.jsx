import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  const loadNotes = async () => {
    const res = await fetch(`${API}/api/notes`);
    setNotes(await res.json());
  };

  useEffect(() => { loadNotes(); }, []);

  const addNote = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await fetch(`${API}/api/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });
    setText("");
    loadNotes();
  };

  return (
    <main style={{ maxWidth: 480, margin: "4rem auto", fontFamily: "sans-serif" }}>
      <h1>PingBoard <small>v1.0</small></h1>
      <form onSubmit={addNote} style={{ display: "flex", gap: 8 }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Drop a note..." style={{ flex: 1, padding: 8 }} />
        <button type="submit">Post</button>
      </form>
      <ul>
        {notes.map((n) => <li key={n._id}>{n.text}</li>)}
      </ul>
    </main>
  );
}