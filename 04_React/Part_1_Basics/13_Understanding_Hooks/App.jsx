import { useState } from "react";

// Hooks are special React functions starting with `use` (useState, useEffect, etc.)
// that let functional components hold state and lifecycle behavior.
export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui" }}>
      <h1>Counter: {count}</h1>
      <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </main>
  );
}
