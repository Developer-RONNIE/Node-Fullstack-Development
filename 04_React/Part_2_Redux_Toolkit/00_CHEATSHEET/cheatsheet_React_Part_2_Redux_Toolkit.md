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

**Q1. [Easy | Common] Is Redux a built-in part of React?**
- No. Redux is an independent JavaScript state-management library that can be used with React, vanilla JavaScript, or other frameworks. `react-redux` is the official binding package that connects Redux to React (`Provider`, `useSelector`, `useDispatch`).

**Q2. [Easy | Common] Why did Redux Toolkit (RTK) replace classic Redux?**
- Classic Redux required writing separate action types, action creators, switch-case reducers, and manual immutable spread updates. RTK's `configureStore` and `createSlice` eliminate that boilerplate and include Immer for safe immutable updates out of the box.

**Q3. [Medium | Common] Explain the unidirectional data flow in Redux Toolkit.**
- A user interacts with the **UI** -> an **event handler** calls `dispatch(action)` -> the **Store** forwards the action to the matching **Slice Reducer** -> the reducer updates the **State** -> `useSelector` notifies subscribed components to **re-render** with the new state.

**Q4. [Easy | Common] What is the difference between `useSelector` and `useDispatch`?**
- `useSelector` **reads** data from the Redux Store and subscribes the component to updates for that slice of state. `useDispatch` returns the `dispatch` function used to **send actions** to update the Store.

**Q5. [Medium | Common] Why does `state.value += 1` work in Redux Toolkit if Redux requires immutable updates?**
- Redux Toolkit uses **Immer** internally inside `createSlice` reducers. Immer wraps the draft state and automatically produces a new immutable state object behind the scenes.

**Q6. [Easy | Common] What is `action.payload`?**
- `action.payload` is the property holding the data passed when dispatching an action creator (e.g., `dispatch(setQuery("cats"))` sets `action.payload` to `"cats"`).

**Q7. [Medium | Common] When should you choose Redux Toolkit over React Context API?**
- Context API is great for low-frequency global values like theme or auth user. Redux Toolkit is better for large applications with frequent state updates, multiple interconnected slices (search, filters, cart, saved collections), and predictable DevTools debugging.

**Q8. [Difficult | Common] How do you handle asynchronous API calls in Redux Toolkit?**
- Either trigger async `fetch`/`axios` calls in a component/custom hook and dispatch sync actions (`setLoading`, `setResults`, `setError`), or use RTK's **`createAsyncThunk`** (which auto-generates `pending`, `fulfilled`, and `rejected` actions handled in `extraReducers`) or **RTK Query**.

**Q9. [Medium | Common] Why shouldn't you mutate Redux state directly outside of `createSlice`?**
- React-Redux relies on shallow reference comparisons (`===`) to detect changes; mutating state outside Immer breaks reference equality and prevents components from re-rendering.

**Q10. [Medium | Rare] What is API Normalization, and why is it useful in Redux?**
- API Normalization converts differently structured responses from multiple APIs (such as Unsplash, Pexels, and Tenor) into one consistent object shape (`{ id, type, title, src, url }`) so UI cards and Redux slices stay clean and uniform.

**Q11. [Medium | Rare] Why did Vite require `VITE_` prefixes on `.env` keys in the Media Search project?**
- Vite blocks non-prefixed environment variables from client bundles for security so server secrets aren't accidentally exposed; only variables prefixed with `VITE_` are exposed via `import.meta.env`.

**Q12. [Medium | Rare] How do you prevent duplicate items when saving to a Redux collection persisted in `localStorage`?**
- Check `state.items.find((item) => item.id === action.payload.id)` before pushing, then sync the updated array with `localStorage.setItem("collection", JSON.stringify(state.items))`.

**Q13. [Easy | Common] What is a Redux Store, and how many stores should an application have?**
- A Redux Store is the single centralized JavaScript object holding the app's shared state. Following the **Single Source of Truth** principle, a Redux app has **one** store (split internally into multiple slices).

**Q14. [Easy | Common] What is `configureStore()` in Redux Toolkit?**
- `configureStore({ reducer: { ... } })` creates the Redux Store, automatically combines slice reducers, enables Redux DevTools, and includes default middleware (such as thunk).

**Q15. [Easy | Common] What are the three main properties passed into `createSlice()`?**
- `name` (string identifier for action prefixes), `initialState` (default state object/value), and `reducers` (functions that update state and auto-generate action creators).

**Q16. [Medium | Common] What does `<Provider store={store}>` do?**
- Placed at the root (`main.jsx`), `<Provider>` uses React Context internally to make the Redux Store accessible to every component via `useSelector` and `useDispatch`.

**Q17. [Medium | Common] What happens if you forget to register a slice reducer inside `store.js`?**
- Dispatching actions from that slice will do nothing and `useSelector((state) => state.mySlice)` will return `undefined` because the Store does not know about that slice.

**Q18. [Medium | Common] What is the difference between `createSlice` `reducers` and `extraReducers`?**
- `reducers` defines synchronous actions owned by that slice (and generates action creators). `extraReducers` lets a slice respond to external actions, such as `createAsyncThunk` lifecycle actions (`pending`, `fulfilled`, `rejected`) or actions from other slices.

**Q19. [Difficult | Common] What is RTK Query, and when is it used?**
- RTK Query is Redux Toolkit's built-in data-fetching and caching tool (`createApi`) that eliminates manual `loading`/`error` state, `useEffect` fetching, and duplicate API request boilerplate.

**Q20. [Medium | Rare] Why does Redux warn "A non-serializable value was detected in an action"?**
- Redux expects actions and state to be plain serializable JSON data (not raw `Error` objects, Functions, or Promises) so time-travel debugging and state persistence work reliably. Pass `err.message` instead of `err`.

**Q21. [Easy | Common] Can you still use `useState` alongside Redux Toolkit?**
- Yes! Local UI state (such as controlled form input text like `const [text, setText] = useState("")` in `SearchBar`) should stay in `useState`, while shared app state lives in Redux.

**Q22. [Medium | Common] What is a Selector in Redux, and why keep `useSelector` specific?**
- A selector function extracts a slice of state (`state => state.search.activeTab`). Selecting only the exact field needed prevents unnecessary component re-renders when unrelated fields in the Store change.

**Q23. [Medium | Rare] What is Redux Middleware?**
- Middleware sits between `dispatch(action)` and the reducer, allowing side effects like logging, crash reporting, or handling async functions (e.g., Redux Thunk) before the action reaches the reducer.

**Q24. [Medium | Common] How do you combine Redux Toolkit with `react-router-dom`?**
- Wrap `<App />` in both `<Provider store={store}>` and `<BrowserRouter>` inside `main.jsx` so any routed page (`/`, `/collection`) can read and update the same centralized Redux Store.

**Q25. [Difficult | Rare] What is Redux DevTools, and how does it help debugging?**
- A browser extension automatically enabled by `configureStore()` that lets you inspect every dispatched action, see state diffs before/after each action, and time-travel between past states.

**Q26. [Medium | Common] How do you remove an item immutably inside a Redux Toolkit reducer?**
- Use `state.items = state.items.filter((item) => item.id !== action.payload)` (or `splice` safely via Immer), then sync with `localStorage` if persisted.
