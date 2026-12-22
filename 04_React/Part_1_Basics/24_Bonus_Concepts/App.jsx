import { useState } from "react";
import ThemeButton from "./components/ThemeButton";

// Lifting State Up:
// State lives in the Parent so both Parent and Child stay synchronized,
// and Child triggers changes via a callback prop.
export default function App() {
  const [theme, setTheme] = useState("light");

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Current Theme: {theme}</h1>
      <ThemeButton theme={theme} setTheme={setTheme} />
    </main>
  );
}
