import { Link } from "react-router-dom";

// Use <Link> instead of <a> so React Router navigates without reloading the page
export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "1rem", padding: "1rem 2rem", background: "#1e293b" }}>
      <Link to="/" style={{ color: "#f8fafc" }}>Home</Link>
      <Link to="/about" style={{ color: "#f8fafc" }}>About</Link>
    </nav>
  );
}
