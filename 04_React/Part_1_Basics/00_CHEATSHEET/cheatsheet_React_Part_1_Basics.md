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

**Q1. [Easy | Common] What is React, and why is it a library rather than a framework?**
- React (created by Meta in 2013) focuses strictly on building the UI/view layer using components, whereas frameworks like Angular or Next.js include built-in routing, data fetching conventions, and full app architecture.

**Q2. [Medium | Common] What is the difference between Real DOM, Virtual DOM, and Shadow DOM?**
- Updating the Real DOM directly can trigger expensive layout recalculations. React maintains a lightweight in-memory **Virtual DOM**, diffs previous and next snapshots, and updates only changed Real DOM nodes (**Reconciliation**). **Shadow DOM** is a browser API for encapsulating styles/markup inside Web Components.

**Q3. [Difficult | Common] What is React Fiber?**
- React Fiber (introduced in React 16) is React's reconciliation engine that breaks rendering work into incremental units so high-priority updates (typing, animations) can interrupt lower-priority renders without freezing the UI.

**Q4. [Easy | Common] What are the key rules of JSX?**
- Return a single root element (or Fragment `<>...</>`), use `className` instead of `class`, close every tag (e.g., `<img />`), and wrap JavaScript expressions inside `{}`.

**Q5. [Easy | Common] What is the difference between Props and State?**
- **Props** are external, read-only inputs passed from parent to child. **State** is internal, mutable data managed inside a component via `useState` that triggers re-renders when updated.

**Q6. [Medium | Common] Why should you never mutate state directly (e.g., `user.age = 22`)?**
- React checks state changes by reference (`Object.is`). Mutating an object or array in place keeps the same reference, so React will skip re-rendering. Always create a new copy using spread (`{ ...user }`, `[...items]`) or `.filter()`/`.map()`.

**Q7. [Medium | Common] Why do we pass a functional updater `setCount(prev => prev + 1)`?**
- React batches multiple state updates in the same event handler. Using `prev => prev + 1` guarantees each update reads the latest queued state rather than a stale closure value.

**Q8. [Easy | Common] Why is the `key` prop important when rendering lists?**
- Keys help React uniquely identify which items changed, were added, or were removed across renders. Using stable unique IDs (instead of array index when items can reorder/delete) prevents UI bugs.

**Q9. [Medium | Common] What are the two Rules of React Hooks?**
- Only call Hooks at the **top level** (never inside `if`, loops, or nested functions) so React preserves call order across renders, and only call Hooks inside React function components or custom Hooks.

**Q10. [Medium | Common] How does the `useEffect` dependency array control execution?**
- `[]` (empty array): runs once after initial mount. `[a, b]`: runs on mount and whenever `a` or `b` changes. Omitted entirely: runs after every render. Returning a function from `useEffect` defines a cleanup step before re-running or unmounting.

**Q11. [Difficult | Rare] What is the difference between `useEffect` and `useLayoutEffect`?**
- `useEffect` runs asynchronously *after* the browser paints the screen. `useLayoutEffect` runs synchronously *after* DOM mutations but *before* the browser paints — useful for measuring element dimensions to avoid visual flicker.

**Q12. [Medium | Common] What is the difference between Controlled and Uncontrolled components (Two-Way Binding)?**
- In a **Controlled** component, React state drives the input (`value={text}` + `onChange`). In an **Uncontrolled** component, the DOM holds the value and you read it via `ref` or `FormData` on submit.

**Q13. [Easy | Common] In React Router DOM, why use `<Link>` instead of `<a>`?**
- `<a href="...">` triggers a full browser page reload, wiping out React state. `<Link to="...">` updates the URL and swaps components client-side without reloading.

**Q14. [Medium | Common] What is the difference between `useParams()` and `useNavigate()`?**
- `useParams()` extracts dynamic URL segments (like `:id` in `/products/:id`). `useNavigate()` returns a function to navigate programmatically (`navigate("/home")` or `navigate(-1)`).

**Q15. [Medium | Common] What problem does the Context API solve, and what is its main performance pitfall?**
- Context eliminates **Prop Drilling** by sharing global data (`createContext`, `Provider`, `useContext`). Its pitfall is that **all** consumers re-render whenever the Provider's `value` object changes — mitigate by splitting contexts or memoizing values.

**Q16. [Easy | Rare] What is `props.children` used for?**
- `props.children` lets you pass arbitrary JSX between a component's opening and closing tags (`<CardWrapper><p>Hi</p></CardWrapper>`), making reusable layout and wrapper components easy to build.

**Q17. [Easy | Common] What is an SPA (Single Page Application), and how does React implement it?**
- An SPA loads a single `index.html` shell and dynamically swaps React components on navigation without full browser page reloads, resulting in faster transitions.

**Q18. [Easy | Common] Why must React component names start with an uppercase letter (PascalCase)?**
- Lowercase tags (`<card />`) are treated by JSX as built-in HTML elements, whereas uppercase names (`<Card />`) tell React to render a custom component.

**Q19. [Medium | Common] What is a React Fragment (`<>...</>`), and why use it instead of `<div>`?**
- A Fragment groups multiple sibling JSX elements without adding an extra wrapper `<div>` to the real DOM, keeping markup cleaner and avoiding broken CSS Flexbox/Grid layouts.

**Q20. [Easy | Common] What is the difference between Named Exports and Default Exports in React?**
- A file can have **multiple** Named Exports (`export const add = ...`, imported with `{ add }`) and **at most one** Default Export (`export default App`, imported with any local name).

**Q21. [Medium | Common] What are CSS Modules (`.module.css`), and why use them?**
- CSS Modules automatically generate unique scoped class names at build time (e.g., `Button_btn__x9a1`), preventing style collisions across components.

**Q22. [Medium | Common] Why do we pass `onClick={() => handleDelete(id)}` instead of `onClick={handleDelete(id)}`?**
- Calling `handleDelete(id)` directly executes the function **immediately during render** instead of waiting for the click; wrapping it in an arrow function passes a callback reference.

**Q23. [Medium | Rare] What is Lazy State Initialization in `useState(() => ...)`?**
- Passing a function to `useState` runs the initializer **only once** on initial mount, preventing expensive operations like `JSON.parse(localStorage.getItem(...))` from re-running on every re-render.

**Q24. [Medium | Common] What is Lifting State Up in React?**
- Moving shared state to the closest common parent component and passing the state and setter down as props so sibling or child components stay synchronized.

**Q25. [Medium | Rare] How do Nested Routes and `<Outlet />` work in React Router DOM?**
- A parent route renders a shared layout containing `<Outlet />`, and `<Outlet />` acts as a placeholder where whichever child `<Route>` matches the URL renders.

**Q26. [Easy | Common] How do you handle 404 Not Found pages in React Router DOM?**
- Add `<Route path="*" element={<NotFound />} />` as a catch-all route inside `<Routes>` to match any undefined URL.
