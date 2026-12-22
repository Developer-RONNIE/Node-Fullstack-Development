import Navbar from "./components/Navbar";
import Card from "./components/Card";

// Root Component: Must start with an uppercase letter (PascalCase)
export default function App() {
  return (
    <>
      <Navbar />
      <main style={{ padding: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <Card />
        <Card />
        <Card />
      </main>
    </>
  );
}
