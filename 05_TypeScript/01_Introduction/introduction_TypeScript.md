# 01 — Introduction to TypeScript

- **Summary:** What TypeScript is, why it was created as a strongly typed superset of JavaScript, and how compile-time type safety prevents runtime bugs in large applications.

---

## 1. What Is TypeScript?
- **TypeScript (TS)** is an improved, **statically typed superset of JavaScript** developed by Microsoft.
- Every valid JavaScript file is valid TypeScript, **plus** TypeScript adds **type safety** and modern language features (interfaces, enums, generics, access modifiers, abstract classes).

---

## 2. TypeScript vs JavaScript
- **JavaScript (Dynamic Typing):**
  - Allows changing a variable's type freely (`let a = 12; a = "hello";`) and even redeclaring `var` without complaints.
  - Errors are often discovered only at **runtime** when the code runs in the browser or Node.js.
- **TypeScript (Static Type Checking):**
  - Catches type mismatches **before the code runs** inside your editor and during compilation (`Type 'string' is not assignable to type 'number'`).
  - Provides rich editor **IntelliSense** (auto-complete for object properties and methods).
  - Browsers cannot execute `.ts` files directly — the TypeScript compiler (`tsc`) compiles `.ts` into standard `.js`.
