# 05 — Interview Prep & Web Vitals (JavaScript Mastery Part 4)

- **Summary:** Practical guidance on structuring interview preparation, measuring real browser performance with Core Web Vitals (such as LCP), and communicating engineering decisions confidently.

---

## 1. How Companies Evaluate JavaScript Candidates
1. **Core Mechanics:** Scope, hoisting, closures, `this` binding, prototypes, and Event Loop execution order.
2. **Practical Problem Solving:** Writing clean functions, handling edge cases (empty inputs, failed network calls), and avoiding unnecessary complexity.
3. **Code Structure & Performance:** Separating data logic from DOM updates, using debouncing/throttling where appropriate, and avoiding memory leaks.

---

## 2. Checking Performance with Chrome DevTools & Web Vitals
- **Performance / Lighthouse Tab:** Measure page load speed and **LCP (Largest Contentful Paint)** — how quickly the main visible content renders.
- **Network Tab:** Verify lazy-loaded images and dynamically imported modules (`import()`) load only when needed instead of blocking initial load.
- **Memory & Console:** Check for detached DOM nodes, uncancelled `setInterval` loops, and runtime errors.

---

## 3. Standing Out in Technical Rounds
- **Think Out Loud:** Explain *why* you chose a data structure or pattern (e.g., "I am using a `DocumentFragment` here to avoid 100 separate DOM reflows").
- **Start Simple, Then Optimize:** Get a clear working solution first, then discuss time/space complexity and edge cases.
- **Keep Projects Clean:** Organize files into logical folders, name variables clearly, and handle API errors gracefully.
