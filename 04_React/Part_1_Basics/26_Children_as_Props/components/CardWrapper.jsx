// `children` is a special React prop containing whatever JSX is nested inside <CardWrapper>...</CardWrapper>
export default function CardWrapper({ title, children }) {
  return (
    <section style={{ padding: "1.25rem", background: "#1e293b", color: "#f8fafc", borderRadius: "10px", width: "240px" }}>
      <h2 style={{ marginBottom: "0.75rem", color: "#38bdf8" }}>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
