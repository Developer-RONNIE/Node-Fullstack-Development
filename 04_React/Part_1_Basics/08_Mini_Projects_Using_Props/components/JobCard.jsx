export default function JobCard({ company, role, location, salary, tags }) {
  return (
    <article style={{ background: "#1e293b", padding: "1.25rem", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <small style={{ color: "#94a3b8" }}>{company} &bull; {location}</small>
      <h3>{role}</h3>
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        {tags.map((tag) => (
          <span key={tag} style={{ background: "#334155", padding: "0.2rem 0.6rem", borderRadius: "999px", fontSize: "0.8rem" }}>
            {tag}
          </span>
        ))}
      </div>
      <strong style={{ color: "#4ade80", marginTop: "auto" }}>{salary}</strong>
    </article>
  );
}
