# 00 — React Part 1 Basics Cheatsheet

- **Summary:** Complete revision guide for React fundamentals — covering JSX, Virtual DOM, Vite setup, components, props, styling, hooks (`useState`, `useEffect`), two-way binding, `localStorage`, API calls, React Router DOM, and Context API.

---

## 1. Key Terminologies

- **React:** A JavaScript library created by Meta (2013) for building component-based User Interfaces and Single Page Applications (SPAs).
- **JSX (JavaScript XML):** HTML-like syntax inside JavaScript; requires a single root element (or Fragment `<>...</>`), `className` instead of `class`, and `{}` for JS expressions.
- **Real DOM vs Virtual DOM:** The Real DOM is the browser's live HTML tree; the Virtual DOM is React's lightweight in-memory JS representation used to diff changes and update only modified nodes (**Reconciliation**).
- **Component:** A reusable JavaScript function (named in PascalCase) that returns JSX.
- **Props (Properties):** Read-only inputs passed from a parent component to a child component.
- **`key` Prop:** A unique identifier required on list items rendered with `.map()` so React can track additions, updates, and deletions efficiently.
- **CSS Modules (`.module.css`):** Locally scoped CSS files that generate unique class names automatically to prevent global style collisions.
- **State (`useState`):** Component-level reactive memory; updating state via its setter triggers a re-render.
- **Two-Way Data Binding (Controlled Input):** Binding an input's `value` to React state and updating that state via `onChange`.
- **`useEffect`:** A Hook for running side effects (API calls, `localStorage` sync, timers, subscriptions) controlled by a dependency array (`[]` once on mount, `[dep]` on dependency change).
- **React Router DOM:** Client-side routing library (`BrowserRouter`, `Routes`, `Route`, `Link`, `useParams`, `useNavigate`, `Outlet`) for multi-view SPAs without page reloads.
- **Prop Drilling & Context API:** Prop drilling is passing props through intermediate components that do not need them; the **Context API** (`createContext`, `Provider`, `useContext`) shares global state directly.
- **`props.children`:** Built-in prop representing any JSX nested between a component's opening and closing tags.

---

## 2. Important Code Snippets

### Functional Updater & Immutable State
```jsx
const [count, setCount] = useState(0);
setCount((prev) => prev + 1); // Safe for batched updates

const [user, setUser] = useState({ name: "Alex", age: 21 });
setUser((prev) => ({ ...prev, age: prev.age + 1 })); // Immutable update
```

### Controlled Form Input (Two-Way Binding)
```jsx
const [text, setText] = useState("");
<input value={text} onChange={(e) => setText(e.target.value)} />
```

### `useEffect` for API Fetching
```jsx
useEffect(() => {
  async function load() {
    const res = await fetch("https://picsum.photos/v2/list?page=1&limit=8");
    const data = await res.json();
    setPhotos(data);
  }
  load();
}, []);
```

### Context API Setup
```jsx
export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

---

## 3. Interview Questions & Answers

**Q1. What is the difference between Real DOM and Virtual DOM?**
- Updating the Real DOM directly can trigger expensive layout recalculations and repaints. React maintains a lightweight in-memory Virtual DOM, diffs the previous and next snapshots when state changes, and updates only the minimal changed nodes in the Real DOM (Reconciliation).

**Q2. What is the difference between Props and State?**
- **Props** are external, read-only inputs passed from parent to child. **State** is internal, mutable data managed inside a component via `useState` that triggers re-renders when updated.

**Q3. Why should you never mutate state directly (e.g., `user.age = 22`)?**
- React checks state changes by reference (`Object.is`). Mutating an object or array in place keeps the same reference, so React will skip re-rendering. Always create a new copy using spread (`{ ...user }`, `[...items]`) or `.filter()`/`.map()`.

**Q4. Why is the `key` prop important when rendering lists?**
- Keys help React uniquely identify which items changed, were added, or were removed across renders. Using stable unique IDs (instead of array index when items can reorder/delete) prevents UI bugs.

**Q5. How does the `useEffect` dependency array control execution?**
- `[]` (empty array): runs once after initial mount. `[a, b]`: runs on mount and whenever `a` or `b` changes. Omitted entirely: runs after every render. Returning a function from `useEffect` defines a cleanup step before re-running or unmounting.

**Q6. What problem does the Context API solve?**
- It eliminates **Prop Drilling** by allowing deeply nested components to consume shared data (like theme or auth state) directly via `useContext()` without passing props through every intermediate layer.
