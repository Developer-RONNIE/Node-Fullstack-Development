export default function App() {
  function handleSubmit(e) {
    // Prevents the browser from refreshing the page on form submission
    e.preventDefault();
    const formData = new FormData(e.target);
    console.log("Submitted:", Object.fromEntries(formData.entries()));
    e.target.reset();
  }

  return (
    <main style={{ padding: "2rem", maxWidth: "360px" }}>
      <h1>Form Handling</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <input type="text" name="username" placeholder="Enter your name" required />
        <input type="email" name="email" placeholder="Enter your email" required />
        <button type="submit">Submit Form</button>
      </form>
    </main>
  );
}
