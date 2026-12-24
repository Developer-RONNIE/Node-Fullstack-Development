# 00 — React Part 2: Redux Toolkit Cheatsheet

- **Summary:** Complete revision guide for state management with Redux Toolkit (RTK) — covering why Redux exists, its unidirectional data flow architecture, `configureStore`, `createSlice`, `Provider`, `useSelector`, `useDispatch`, `action.payload`, API normalization, and `localStorage` persistence.

---

## 1. Key Terminologies

- **State Management:** Tracking and updating data (such as notification counts, themes, cart items, or search results) so the UI always reflects the latest application state.
- **Prop Drilling:** Passing data from a top-level parent down through multiple intermediate components that do not need it just to reach a deeply nested child.
- **Redux vs Redux Toolkit (RTK):** Redux is a standalone state-management library (not tied exclusively to React). **Redux Toolkit** is the official modern standard that removes classic Redux's heavy boilerplate and complex setup.
- **Store (`configureStore`):** The single centralized JavaScript object holding the entire application's shared state.
- **Slice (`createSlice`):** A modular feature bundle containing the feature's `name`, `initialState`, and `reducers`, which automatically generates action creators.
- **Reducer:** A function inside a slice that receives `(state, action)` and updates the slice's state (RTK uses Immer under the hood, allowing safe "mutating" syntax like `state.value += 1`).
- **Action & `action.payload`:** An object describing *what* happened; `action.payload` carries any data passed when dispatching (e.g., `dispatch(incrementByAmount(5))`).
- **`useDispatch`:** React-Redux hook returning the `dispatch` function used to send actions from UI components to the Store.
- **`useSelector`:** React-Redux hook that subscribes a component to read specific data from the Redux Store (`state.counter.value`).
- **`<Provider store={store}>`:** Wrapper component (placed in `main.jsx`) that makes the Redux Store accessible to the entire React component tree.
- **API Normalization:** Transforming differently shaped responses from multiple APIs (e.g., Unsplash, Pexels, Tenor) into one uniform object shape (`{ id, type, title, thumbnail, src, url }`).

---

## 2. Important Code Snippets

### Creating a Slice (`counterSlice.js`)
```javascript
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    }
  }
});

export const { increment, incrementByAmount } = counterSlice.actions;
export default counterSlice.reducer;
```

### Configuring the Store (`store.js`)
```javascript
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer
  }
});
```

### Providing the Store (`main.jsx`)
```jsx
import { Provider } from "react-redux";
import { store } from "./redux/store";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>
);
```

### Reading & Updating State in a Component
```jsx
import { useSelector, useDispatch } from "react-redux";
import { increment, incrementByAmount } from "./redux/features/counterSlice";

const count = useSelector((state) => state.counter.value);
const dispatch = useDispatch();

<button onClick={() => dispatch(increment())}>+1</button>
<button onClick={() => dispatch(incrementByAmount(5))}>+5</button>
```

---

## 3. Interview Questions & Answers

**Q1. Is Redux a built-in part of React?**
- No. Redux is an independent JavaScript state-management library that can be used with React, vanilla JavaScript, or other frameworks. `react-redux` is the official binding package that connects Redux to React (`Provider`, `useSelector`, `useDispatch`).

**Q2. Why did Redux Toolkit (RTK) replace classic Redux?**
- Classic Redux required writing separate action types, action creators, switch-case reducers, and manual immutable spread updates. RTK's `configureStore` and `createSlice` eliminate that boilerplate and include Immer for safe immutable updates out of the box.

**Q3. Explain the data flow in Redux Toolkit.**
- A user interacts with the **UI** -> an **event handler** calls `dispatch(action)` -> the **Store** forwards the action to the matching **Slice Reducer** -> the reducer updates the **State** -> `useSelector` notifies subscribed components to **re-render** with the new state.

**Q4. What is the difference between `useSelector` and `useDispatch`?**
- `useSelector` **reads** data from the Redux Store and subscribes the component to updates for that slice of state. `useDispatch` returns the `dispatch` function used to **send actions** to update the Store.

**Q5. Why does `state.value += 1` work in Redux Toolkit if Redux requires immutable updates?**
- Redux Toolkit uses **Immer** internally inside `createSlice` reducers. Immer wraps the draft state and automatically produces a new immutable state object behind the scenes.

**Q6. When should you choose Redux Toolkit over React Context API?**
- Context API is great for low-frequency global values like theme or auth user. Redux Toolkit is better for large applications with frequent state updates, multiple interconnected slices (search, filters, cart, saved collections), and predictable debugging.
