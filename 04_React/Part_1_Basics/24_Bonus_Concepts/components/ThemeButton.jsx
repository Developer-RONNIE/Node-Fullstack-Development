export default function ThemeButton({ theme, setTheme }) {
  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  return <button onClick={toggleTheme}>Switch from {theme} mode</button>;
}
