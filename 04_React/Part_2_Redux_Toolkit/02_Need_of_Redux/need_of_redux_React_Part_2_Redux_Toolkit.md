# 02 — Need of Redux (React Part 2: Redux Toolkit)

- **Summary:** Understanding state management, why prop drilling makes large React applications hard to maintain, and how Redux Toolkit (RTK) centralizes state cleanly.

---

## 1. What Is State Management?
- **State** is any dynamic data shown or tracked in your application (e.g., notification count `6 -> 7`, active theme `light -> dark`, or items in a shopping cart).
- **State Management** is the system that stores this data, updates it predictably when users interact with the UI, and keeps components synchronized.

---

## 2. The Problem: Prop Drilling in Large Apps
- In React, data flows **top-down** (Parent -> Child).
- If `App` holds shared data that a deeply nested `Badge` needs (`App -> Header -> Navbar -> Badge`), every intermediate component must accept and forward that prop even if it never uses it itself.
- As apps grow to dozens of features (auth, cart, notifications, filters), passing props up and down becomes tangled and error-prone.

```mermaid
flowchart TD
  App["App (holds data)"] -->|"passes prop"| Header["Header (unused)"]
  Header -->|"passes prop"| Navbar["Navbar (unused)"]
  Navbar -->|"passes prop"| Badge["Badge (needs data)"]
```

---

## 3. The Solution: Centralized Store & Redux Toolkit
- **Redux** (introduced in 2015, independent of React) solves this by placing shared state in a **single centralized Store** so any component can read or update it directly without prop chains.

```mermaid
flowchart LR
  Store["Centralized Redux Store"] --> App["App"]
  Store --> Header["Header"]
  Store --> Navbar["Navbar"]
  Store --> Badge["Badge (reads directly)"]
```
- **Why Redux Toolkit (RTK)?**
  - Classic Redux required heavy boilerplate (manual action types, switch statements, complex setup).
  - **Redux Toolkit** is the modern official upgrade ("Redux 2.0") that cuts boilerplate dramatically using `configureStore()` and `createSlice()`.
