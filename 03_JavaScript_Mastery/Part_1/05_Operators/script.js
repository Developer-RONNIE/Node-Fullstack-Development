// ============================================================================
// 05 — Operators (Arithmetic, Comparison, Logical, Unary, Ternary)
// ============================================================================

// 1. Arithmetic Operators: +, -, *, /, % (modulo/remainder), ** (exponentiation)
console.log("10 % 3 (remainder):", 10 % 3); // 1
console.log("2 ** 4 (power):", 2 ** 4);     // 16

// 2. Assignment Operators: =, +=, -=, *=, /=, %=
let points = 10;
points += 5; // points = points + 5 => 15
console.log("Updated points:", points);

// 3. Comparison Operators: == vs ===, != vs !==, >, <, >=, <=
// `==` compares value after type coercion; `===` compares BOTH value and type (strict).
console.log('5 == "5":', 5 == "5");   // true
console.log('5 === "5":', 5 === "5"); // false (Always prefer === in production)

// 4. Logical Operators: && (AND), || (OR), ! (NOT)
let hasTicket = true;
let hasID = false;
console.log("Can enter (&&):", hasTicket && hasID); // false
console.log("Special access (||):", hasTicket || hasID); // true
console.log("Negation (!):", !hasID); // true

// 5. Ternary Operator: condition ? valueIfTrue : valueIfFalse
let age = 19;
let status = age >= 18 ? "Adult" : "Minor";
console.log("Age status:", status);

// ============================================================================
// 6. Common Confusion: Pre-Increment (++i) vs Post-Increment (i++)
// ============================================================================
// - `++i` (Pre-increment): Increments FIRST, then uses the new value immediately.
// - `i++` (Post-increment): Uses the CURRENT value first, then increments for the next step.

let i = 1;
console.log("++i =>", ++i); // 2 (incremented immediately)
console.log("i++ =>", i++); // 2 (prints current value 2, then becomes 3)
console.log("i after i++ =>", i); // 3

// Practice Predict-the-Output:
let n = 5;
let result = n++ + ++n; // 5 (n becomes 6) + 7 (n becomes 7) = 12
console.log("n++ + ++n (starting at 5) =>", result); // 12

let count = 5;
if (count-- === 5) {
  console.log("Matched! (count-- returned 5 before decrementing to 4)");
}
