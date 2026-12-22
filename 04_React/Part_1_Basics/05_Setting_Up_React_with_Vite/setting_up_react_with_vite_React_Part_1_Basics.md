# 05 — Setting Up React with Vite (React Part 1 Basics)

- **Summary:** Creating a fast modern React project using Vite, understanding the generated project folder structure (`package.json`, `node_modules`, `src/`), and knowing the rules of JSX.

---

## 1. Creating a React App with Vite
Run these commands in your terminal:
```bash
npm create vite@latest my-react-app
# Select: React -> JavaScript
cd my-react-app
npm install
npm run dev
```

---

## 2. Key Files & Folders in a Vite React Project
- **`package.json`:** Lists project metadata, scripts (`dev`, `build`), and dependencies (`react`, `react-dom`).
- **`node_modules/`:** Stores all installed third-party packages (never commit this to Git; add it to `.gitignore`).
- **`index.html`:** The single HTML shell containing `<div id="root"></div>` and `<script type="module" src="/src/main.jsx"></script>`.
- **`src/main.jsx`:** Entry point that mounts React onto `#root` using `createRoot(document.getElementById("root")).render(<App />)`.
- **`src/App.jsx`:** The root React component where your UI starts.

---

## 3. JSX (JavaScript XML) Rules
JSX lets you write HTML-like syntax inside JavaScript functions:
1. **Single Root Element:** A component must return a single parent element (or wrap siblings in a Fragment `<>...</>`).
2. **Use `className` instead of `class`** (since `class` is a reserved keyword in JS).
3. **Close Every Tag:** Self-closing tags like `<img />`, `<input />`, and `<br />` must include `/`.
4. **JavaScript Expressions in `{}`:** Embed variables or expressions inside curly braces (e.g., `<h1>{userName}</h1>`).
