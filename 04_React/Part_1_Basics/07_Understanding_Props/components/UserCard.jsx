// Destructuring props directly in the function parameter
export default function UserCard({ name, role, experience }) {
  return (
    <article style={{ padding: "1.25rem", background: "#1e293b", color: "#f8fafc", borderRadius: "10px", width: "240px" }}>
      <h3>{name}</h3>
      <p style={{ color: "#38bdf8" }}>{role}</p>
      <small>{experience} years experience</small>
    </article>
  );
}
