import { useState } from "react";

// Fetching API data on button click (works with native `fetch` or `axios`)
export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  async function loadUsers() {
    setLoading(true);
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      console.error("Failed to fetch users:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ padding: "2rem" }}>
      <h1>API Calls in React</h1>
      <button onClick={loadUsers} disabled={loading}>
        {loading ? "Loading..." : "Get Users"}
      </button>
      <ul style={{ marginTop: "1rem" }}>
        {users.map((user) => (
          <li key={user.id}>{user.name} — {user.email}</li>
        ))}
      </ul>
    </main>
  );
}
