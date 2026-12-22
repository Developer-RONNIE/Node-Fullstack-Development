import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: "Aarav", age: 21 });
  const [skills, setSkills] = useState(["HTML", "CSS"]);

  // 1. Functional Updater (`prev => ...`) prevents stale state when batching updates
  function incrementByThree() {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  }

  // 2. Updating Objects Immutably (always create a new copy with spread `...`)
  function birthday() {
    setUser((prev) => ({ ...prev, age: prev.age + 1 }));
  }

  // 3. Updating Arrays Immutably
  function addReactSkill() {
    if (!skills.includes("React")) {
      setSkills((prev) => [...prev, "React"]);
    }
  }

  return (
    <main style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div>
        <h2>Batched Count: {count}</h2>
        <button onClick={incrementByThree}>+3 (Functional Updater)</button>
      </div>

      <div>
        <h2>{user.name} — Age {user.age}</h2>
        <button onClick={birthday}>Celebrate Birthday</button>
      </div>

      <div>
        <h2>Skills: {skills.join(", ")}</h2>
        <button onClick={addReactSkill}>Add React</button>
      </div>
    </main>
  );
}
