import { useState, useEffect } from "react";

// Persisting React state in `localStorage` so data survives page reloads
export default function App() {
  // Lazy initializer reads from localStorage only once on initial mount
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("react_notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [text, setText] = useState("");

  useEffect(() => {
    localStorage.setItem("react_notes", JSON.stringify(notes));
  }, [notes]);

  function addNote(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setNotes((prev) => [...prev, text.trim()]);
    setText("");
  }

  return (
    <main style={{ padding: "2rem", maxWidth: "420px" }}>
      <h1>Persistent Notes (localStorage)</h1>
      <form onSubmit={addNote} style={{ display: "flex", gap: "0.5rem", margin: "1rem 0" }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a persistent note" />
        <button type="submit">Add</button>
      </form>
      <ul>
        {notes.map((n, idx) => (
          <li key={idx}>{n}</li>
        ))}
      </ul>
    </main>
  );
}
