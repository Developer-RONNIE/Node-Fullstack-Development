# 04 — Real DOM vs Virtual DOM (React Part 1 Basics)

- **Summary:** Understanding why direct Real DOM updates can be slow, how React's Virtual DOM works as a lightweight in-memory copy, and how Diffing & Reconciliation update only what actually changed.

---

## 1. The Real DOM
- The **Real DOM** is the live browser tree of HTML elements (`document`).
- Updating the Real DOM directly on every tiny change can trigger expensive layout recalculations (**reflow**) and pixel redraws (**repaint**) across large trees.

---

## 2. The Virtual DOM (VDOM)
- The **Virtual DOM** is a lightweight **JavaScript object representation** of the Real DOM kept in memory by React.
- Creating and comparing JavaScript objects in memory is dramatically faster than touching the browser's live DOM directly.

---

## 3. Diffing & Reconciliation (How React Updates the UI)
1. **State/Props Change:** Something in a component updates (e.g., a counter increments).
2. **New Virtual DOM:** React builds a new Virtual DOM tree for the updated UI.
3. **Diffing:** React compares the **new Virtual DOM** with the **previous Virtual DOM** snapshot to find the exact minimal differences.
4. **Reconciliation (Commit):** React batches and applies **only those specific changes** to the Real DOM, leaving untouched nodes alone.
