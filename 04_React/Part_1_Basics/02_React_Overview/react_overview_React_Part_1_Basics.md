# 02 — React Overview (React Part 1 Basics)

- **Summary:** What React is, why Meta (Facebook) created it in 2013, how Component-Based Architecture and Single Page Applications (SPAs) improve user experience, and the JavaScript prerequisites required before starting.

---

## 1. What Is React?
- **React** (created by **Jordan Walke** at Meta/Facebook in **2013**) is a **JavaScript library** for building interactive User Interfaces (UIs).
- **Library vs Framework:** React focuses strictly on the UI/view layer (it is a library), whereas frameworks like Angular or Next.js prescribe routing, build tools, and full app architecture out of the box.

---

## 2. Why Was React Created?
- In early web apps built with plain HTML/CSS/JS, updating a small piece of UI (like a notification badge or message count) often required reloading or manually hunting down and mutating multiple DOM elements.
- React solved this using **Component-Based Architecture**:
  - The UI is split into small, independent, reusable pieces (**Components**) such as `Navbar`, `Sidebar`, `PostCard`, and `NotificationBadge`.
  - When data changes in one component, **only that component re-renders** instead of reloading the entire page.
- **SPA (Single Page Application):** React loads one `index.html` and swaps components dynamically as you navigate, making transitions feel smooth and instant without full-page browser refreshes.

---

## 3. Essential JavaScript Prerequisites
Make sure you are comfortable with these JavaScript concepts (covered in `03_JavaScript_Mastery`) before writing React:
- `let` & `const`, Arrow Functions
- Object & Array Destructuring
- Spread (`...`) & Rest (`...`) operators
- Array methods: `.map()`, `.filter()`, `.reduce()`
- ES Modules (`import` / `export`)
- Promises & `async` / `await`
