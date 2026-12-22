export default function App() {
  function handleSimpleClick() {
    console.log("Button clicked!");
  }

  function handleUserAction(username) {
    console.log("Action triggered for:", username);
  }

  function handleInputChange(e) {
    console.log("Typed value:", e.target.value);
  }

  return (
    <main style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "420px" }}>
      {/* Pass function reference without () so it runs ON CLICK, not during render */}
      <button onClick={handleSimpleClick}>Click Me (Reference)</button>

      {/* Wrap in an arrow function when passing arguments */}
      <button onClick={() => handleUserAction("Alex")}>Greet Alex (With Argument)</button>

      <input type="text" placeholder="Type here..." onChange={handleInputChange} />
    </main>
  );
}
