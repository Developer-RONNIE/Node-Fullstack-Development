import Button from "./components/Button";

export default function App() {
  return (
    <main style={{ padding: "2rem", display: "flex", gap: "1rem" }}>
      <Button label="Primary Action" />
      <Button label="Scoped CSS Module" />
    </main>
  );
}
