import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, incrementByAmount } from "./redux/features/counterSlice";

export default function App() {
  // 1. Read value from the Redux Store
  const count = useSelector((state) => state.counter.value);
  // 2. Get dispatch function to send actions
  const dispatch = useDispatch();
  // Local state for controlled input (two-way binding)
  const [amount, setAmount] = useState(5);

  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui", maxWidth: "460px" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>Count: {count}</h1>

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1rem" }}>
        <button onClick={() => dispatch(increment())}>Increment (+1)</button>
        <button onClick={() => dispatch(decrement())}>Decrement (-1)</button>
      </div>

      <div style={{ display: "flex", gap: "0.5rem" }}>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          style={{ padding: "0.4rem", width: "90px" }}
        />
        <button onClick={() => dispatch(incrementByAmount(Number(amount)))}>
          Increase by {amount}
        </button>
      </div>
    </main>
  );
}
