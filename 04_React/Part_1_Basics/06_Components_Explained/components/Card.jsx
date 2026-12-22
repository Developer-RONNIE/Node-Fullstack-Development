export default function Card() {
  const title = "Reusable Component";
  return (
    <article style={{ padding: "1.25rem", background: "#0f172a", color: "#e2e8f0", borderRadius: "8px", width: "240px" }}>
      <h3>{title}</h3>
      <p>Components let you split UI into independent, reusable pieces.</p>
    </article>
  );
}
