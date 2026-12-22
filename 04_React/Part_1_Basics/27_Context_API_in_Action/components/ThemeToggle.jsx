import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: "0.75rem 1.25rem",
        borderRadius: "8px",
        border: "none",
        background: theme === "dark" ? "#38bdf8" : "#0f172a",
        color: theme === "dark" ? "#0f172a" : "#f8fafc",
        fontWeight: 600,
        cursor: "pointer"
      }}
    >
      Active Theme: {theme} (Click to Toggle)
    </button>
  );
}
