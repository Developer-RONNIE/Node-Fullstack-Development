# 03 — Redux Architecture (React Part 2: Redux Toolkit)

- **Summary:** Step-by-step breakdown of Redux Toolkit's unidirectional data flow — from a user clicking a button in the UI to dispatching an action, running a reducer, updating the Store, and re-rendering the UI.

---

## 1. Unidirectional Data Flow

```mermaid
flowchart LR
  UI["UI Layer (Component)"] -->|"User clicks button"| Handler["Event Handler"]
  Handler -->|"dispatch(action)"| Store["Redux Store"]
  Store -->|"Routes to matching"| Reducer["Slice Reducer (state, action)"]
  Reducer -->|"Updates"| State["Centralized State"]
  State -->|"useSelector notifies"| UI
```

---

## 2. Step-by-Step Walkthrough (Example: Theme Toggle)
1. **UI Layer:** Displays the current theme (`"light"`) read from the Store via `useSelector`.
2. **Event Handler:** User clicks the **Change Theme** button (`onClick`).
3. **Dispatch Action:** The handler calls `dispatch(toggleTheme())` to send an action to the Store.
4. **Store & Reducer:** The Redux Store routes the action to the matching reducer function inside your slice.
5. **State Update & Re-render:** The reducer updates `state.theme` to `"dark"`, and every component subscribed via `useSelector` automatically re-renders with the new value.
