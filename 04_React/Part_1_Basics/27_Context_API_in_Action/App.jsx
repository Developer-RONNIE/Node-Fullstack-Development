import { ThemeProvider } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";

export default function App() {
  return (
    <ThemeProvider>
      <main style={{ padding: "2rem" }}>
        <h1>Context API in Action</h1>
        <ThemeToggle />
      </main>
    </ThemeProvider>
  );
}
