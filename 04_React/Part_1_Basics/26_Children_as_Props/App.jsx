import CardWrapper from "./components/CardWrapper";

export default function App() {
  return (
    <main style={{ padding: "2rem", display: "flex", gap: "1rem" }}>
      {/* Anything placed between opening and closing tags becomes `props.children` */}
      <CardWrapper title="Profile">
        <p>Name: Aarav Mehta</p>
        <p>Role: React Developer</p>
      </CardWrapper>

      <CardWrapper title="Status">
        <button>Active</button>
      </CardWrapper>
    </main>
  );
}
