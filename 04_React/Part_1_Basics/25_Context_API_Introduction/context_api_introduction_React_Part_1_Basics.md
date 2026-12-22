# 25 — Context API Introduction (React Part 1 Basics)

- **Summary:** Understanding why Prop Drilling becomes painful in deeply nested component trees and how React's Context API provides centralized global data access.

---

## 1. The Problem: Prop Drilling
- Passing data from a top-level `App` component down to a deeply nested `Button` (`App -> Layout -> Sidebar -> Menu -> Button`) forces every intermediate component to accept and forward props it does not even use.

---

## 2. The Solution: Context API
React's built-in **Context API** lets you share values (such as theme, authenticated user, or language) across the entire component tree without manually passing props at every level.

### 3-Step Workflow
1. **Create Context:** `export const ThemeContext = createContext();`
2. **Provide Data:** Wrap components in `<ThemeContext.Provider value={...}>{children}</ThemeContext.Provider>`
3. **Consume Data:** Read the value anywhere inside with `const data = useContext(ThemeContext);`
