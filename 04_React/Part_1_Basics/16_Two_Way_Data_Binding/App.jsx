import { useState } from "react";

// Two-Way Data Binding (Controlled Component):
// React state drives the input's `value`, and `onChange` updates the React state.
export default function App() {
  const [title, setTitle] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Submitted title: ${title}`);
    setTitle(""); // Clear the input cleanly via state
  }

  return (
    <main style={{ padding: "2rem", maxWidth: "400px" }}>
      <h1>Two-Way Data Binding</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.5rem" }}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Type something..."
        />
        <button type="submit">Save</button>
      </form>
      <p style={{ marginTop: "1rem" }}>Live State Preview: <strong>{title || "(empty)"}</strong></p>
    </main>
  );
}
