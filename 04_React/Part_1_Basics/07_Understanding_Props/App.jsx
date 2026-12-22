import UserCard from "./components/UserCard";

export default function App() {
  return (
    <main style={{ padding: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
      {/* Props pass read-only data from Parent (App) to Child (UserCard) */}
      <UserCard name="Aarav Mehta" role="Frontend Engineer" experience={3} />
      <UserCard name="Priya Nair" role="UI/UX Designer" experience={4} />
      <UserCard name="Rohan Verma" role="Full-Stack Developer" experience={2} />
    </main>
  );
}
