import { useState, useEffect } from "react";

export default function App() {
  const [countA, setCountA] = useState(0);
  const [countB, setCountB] = useState(0);

  // 1. Runs ONLY ONCE on component mount (empty dependency array [])
  useEffect(() => {
    console.log("Mounted! (runs once)");
  }, []);

  // 2. Runs on mount AND whenever `countA` changes (ignores `countB`)
  useEffect(() => {
    console.log("countA changed to:", countA);
  }, [countA]);

  // 3. Cleanup function example (runs before re-running or unmounting)
  useEffect(() => {
    const timer = setInterval(() => console.log("Tick"), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main style={{ padding: "2rem", display: "flex", gap: "1rem" }}>
      <button onClick={() => setCountA((c) => c + 1)}>Count A: {countA}</button>
      <button onClick={() => setCountB((c) => c + 1)}>Count B: {countB}</button>
    </main>
  );
}
