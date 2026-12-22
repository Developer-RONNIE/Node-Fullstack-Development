import { Routes, Route, Link, useNavigate, Outlet } from "react-router-dom";
import ProductDetail from "./pages/ProductDetail";
import NotFound from "./pages/NotFound";

function CoursesLayout() {
  return (
    <div style={{ padding: "2rem" }}>
      <h2>Courses Section (Nested Routes)</h2>
      <nav style={{ display: "flex", gap: "1rem", margin: "1rem 0" }}>
        <Link to="react">React Course</Link>
        <Link to="node">Node.js Course</Link>
      </nav>
      {/* Renders the matched child route */}
      <Outlet />
    </div>
  );
}

export default function App() {
  const navigate = useNavigate();

  return (
    <div>
      <header style={{ display: "flex", gap: "1rem", padding: "1rem 2rem", background: "#1e293b", color: "#fff" }}>
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate(-1)}>Back</button>
        <Link to="/courses" style={{ color: "#38bdf8" }}>Courses</Link>
        <Link to="/products/42" style={{ color: "#38bdf8" }}>Product #42</Link>
      </header>

      <Routes>
        <Route path="/" element={<h1 style={{ padding: "2rem" }}>Welcome</h1>} />
        <Route path="/courses" element={<CoursesLayout />}>
          <Route path="react" element={<p>React Fundamentals</p>} />
          <Route path="node" element={<p>Node.js Backend</p>} />
        </Route>
        {/* Dynamic Route Parameter (:id) */}
        <Route path="/products/:id" element={<ProductDetail />} />
        {/* Fallback 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
