# 00 — JavaScript Mastery Part 1 Cheatsheet

- **Summary:** Complete revision guide for core JavaScript fundamentals — covering variables, hoisting, data types, coercion, operators, control flow, loops, functions, closures, arrays, and objects.

---

## 1. Key Terminologies

- **Identifier vs Keyword:** An identifier is a user-chosen name (`score`, `userName`), whereas a keyword is a reserved word with built-in meaning in JavaScript (`let`, `const`, `for`, `if`, `return`).
- **Declaration vs Initialization:** Declaration creates a variable (`let x;`), while initialization assigns its first value (`x = 10;`).
- **Hoisting:** JavaScript's behavior of moving declarations to the top of their scope before code execution (`var` initializes as `undefined`; `let`/`const` stay uninitialized).
- **Temporal Dead Zone (TDZ):** The zone between entering a scope and the line where a `let` or `const` variable is initialized; accessing the variable here throws a `ReferenceError`.
- **Primitive vs Reference Types:** Primitives (`String`, `Number`, `Boolean`, `Undefined`, `Null`, `BigInt`, `Symbol`) are copied by value; Reference types (`Object`, `Array`, `Function`) are copied by memory reference.
- **Type Coercion:** Automatic implicit conversion of one data type to another (e.g., `"5" + 1` becomes `"51"`, while `"5" - 1` becomes `4`).
- **Truthy & Falsy:** Falsy values are `0`, `-0`, `0n`, `""`, `false`, `null`, `undefined`, `NaN`, and `document.all`; every other value (including `-1`, `[]`, `{}`) is truthy.
- **Higher-Order Function (HOF):** A function that takes another function as an argument or returns a function.
- **Closure:** A function bundled with its lexical scope, allowing an inner function to remember and access outer variables even after the outer function has finished running.
- **IIFE (Immediately Invoked Function Expression):** A function that runs immediately after being defined, creating an isolated private scope.
- **Shallow Copy vs Deep Copy:** A shallow copy (`{ ...obj }`) duplicates only top-level properties and keeps references to nested objects; a deep copy (`structuredClone(obj)` or `JSON.parse(JSON.stringify(obj))`) duplicates nested levels independently.

---

## 2. Important Code Snippets

### Early Return Pattern
```javascript
function getGrade(score) {
  if (score < 0 || score > 100) return "Invalid marks";
  if (score >= 90) return "A+";
  if (score >= 60) return "B";
  if (score >= 33) return "Pass";
  return "Fail";
}
```

### Closure Counter
```javascript
function createCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
const counter = createCounter();
counter(); // 1
counter(); // 2
```

### Essential Array Transformations & Numeric Sort
```javascript
const nums = [100, 20, 3];
const sorted = [...nums].sort((a, b) => a - b); // [3, 20, 100]
const doubled = sorted.map((n) => n * 2);       // [6, 40, 200]
const sum = sorted.reduce((acc, n) => acc + n, 0); // 123
```

### Deep Cloning & Optional Chaining
```javascript
const deepCopy = JSON.parse(JSON.stringify(originalObj));
const city = user?.location?.city; // Safely returns undefined if missing
```

---

## 3. Interview Questions & Answers

**Q1. [Easy | Common] What is the difference between `var`, `let`, and `const`?**
- `var` is function-scoped, attaches to `window` in browsers, allows redeclaration, and is hoisted with `undefined`. `let` and `const` are block-scoped (`{}`), do not allow redeclaration in the same scope, and remain in the Temporal Dead Zone until initialized. `const` also disallows reassignment (`=`).

**Q2. [Medium | Common] What is Hoisting, and how does it differ between `var`, `let`/`const`, and function declarations?**
- Hoisting moves declarations to the top of their scope during the creation phase. `var` is initialized as `undefined`; `let` and `const` stay uninitialized in the **Temporal Dead Zone (TDZ)** (throwing `ReferenceError` if accessed early); function declarations are hoisted completely and can be called before their definition line, unlike function expressions.

**Q3. [Medium | Common] What is the Temporal Dead Zone (TDZ)?**
- The TDZ is the region between entering a block scope and the line where a `let` or `const` variable is initialized. Accessing the variable inside the TDZ throws a `ReferenceError: Cannot access '...' before initialization`.

**Q4. [Medium | Common] Why can you modify an object's properties when it is declared with `const`?**
- `const` prevents reassigning the variable reference itself (`person = {}`), not mutating properties inside the referenced object (`person.name = "Sam"`). Use `Object.freeze()` to prevent property mutations.

**Q5. [Easy | Common] What is the difference between `undefined` and `null`?**
- `undefined` is assigned automatically by JavaScript when a variable is declared without a value. `null` is explicitly assigned by a developer to indicate an intentionally empty value.

**Q6. [Medium | Common] Why is `typeof NaN` equal to `"number"`, and why is `typeof null` equal to `"object"`?**
- `NaN` stands for "Not-a-Number" and represents a failed numeric operation (e.g., `2 * "abc"`), so JS classifies it as `"number"`. `typeof null === "object"` is a famous legacy bug from JavaScript's first implementation that was kept for backward compatibility.

**Q7. [Easy | Common] What is the difference between `==` and `===`?**
- `==` (loose equality) performs type coercion before comparing values (`5 == "5"` is `true`), whereas `===` (strict equality) checks both value and data type without coercion (`5 === "5"` is `false`).

**Q8. [Medium | Common] Why does `"5" + 1` return `"51"` while `"5" - 1` returns `4`?**
- With `+`, if either operand is a string, JavaScript prefers string concatenation. With `-`, `*`, and `/`, JavaScript coerces string operands into numbers before performing arithmetic.

**Q9. [Easy | Common] List all Falsy values in JavaScript.**
- `0`, `-0`, `0n`, `""` (empty string), `false`, `null`, `undefined`, `NaN`, and `document.all`. Everything else — including `-1`, `"0"`, `"false"`, `[]`, and `{}` — is **truthy**.

**Q10. [Medium | Common] What is the difference between Pre-Increment (`++i`) and Post-Increment (`i++`)?**
- `++i` increments the value immediately and returns the new value; `i++` returns the current value first and increments it for the next evaluation.

**Q11. [Easy | Common] When should you use a `for` loop vs a `while` loop?**
- Use `for` when the start, end, and step size are known upfront; use `while` when you only know the stopping condition and not the exact iteration count.

**Q12. [Medium | Common] What is a Closure, and how does it differ from a Higher-Order Function?**
- A **Higher-Order Function** accepts or returns a function. A **Closure** occurs when an inner function remembers and accesses variables from its outer lexical scope even after the outer function has finished executing.

**Q13. [Medium | Rare] What is an IIFE, and why is it used?**
- An **Immediately Invoked Function Expression** `(function(){ ... })()` runs as soon as it is defined, creating a private scope that prevents variables from polluting the global namespace.

**Q14. [Easy | Common] What is the difference between `slice()` and `splice()` on an array?**
- `slice(start, end)` returns a new shallow-copied array without mutating the original array. `splice(start, deleteCount)` mutates the original array in place by removing or replacing elements.

**Q15. [Easy | Common] What is the difference between `forEach()` and `map()`?**
- `forEach()` iterates over elements for side effects and returns `undefined`. `map()` transforms each element and returns a **new array** of the same length.

**Q16. [Medium | Common] Why does `[100, 20, 3].sort()` give `[100, 20, 3]` instead of `[3, 20, 100]`?**
- Without a compare function, `.sort()` converts elements to strings and sorts them lexicographically (`"100"` comes before `"20"`). Passing `(a, b) => a - b` sorts numbers in ascending order.

**Q17. [Difficult | Common] What is the difference between a Shallow Copy and a Deep Copy of an object?**
- A shallow copy (`{ ...obj }`) duplicates only top-level properties, so nested objects still share the same memory reference. A deep copy (`structuredClone(obj)` or `JSON.parse(JSON.stringify(obj))`) duplicates nested objects independently.

**Q18. [Medium | Rare] What is Optional Chaining (`?.`), and why is it useful?**
- `user?.profile?.name` safely short-circuits to `undefined` if `user` or `profile` is `null` or `undefined`, preventing a runtime `TypeError`.

**Q19. [Easy | Common] What is the difference between `for...in` and `for...of` loops?**
- `for...in` iterates over enumerable **property keys** (best for objects); `for...of` iterates over **values** of iterables such as arrays, strings, and Maps.

**Q20. [Medium | Common] What is the difference between the Rest operator (`...`) and the Spread operator (`...`)?**
- Rest collects multiple remaining arguments or elements into a single array (`function sum(...nums)`), while Spread expands an array or object into individual elements/properties (`[...a, ...b]`).

**Q21. [Easy | Common] What is the Early Return Pattern, and why is it preferred over nested `if-else`?**
- Returning immediately when an edge case or condition matches keeps functions flat, readable, and easier to maintain than deeply nested `if-else` pyramids.

**Q22. [Medium | Common] Why should you avoid using arrow functions as object methods that rely on `this`?**
- Arrow functions do not bind their own `this`; they inherit `this` from the outer lexical scope instead of the object itself.

**Q23. [Medium | Rare] What is the difference between `Object.keys()`, `Object.values()`, and `Object.entries()`?**
- `Object.keys(obj)` returns an array of keys, `Object.values(obj)` returns an array of values, and `Object.entries(obj)` returns an array of `[key, value]` pairs.

**Q24. [Medium | Common] How does `reduce()` work, and what is the `initialValue` parameter for?**
- `arr.reduce((acc, curr) => ..., initialValue)` folds an array into a single value. Providing `initialValue` (e.g., `0`) sets the starting accumulator and prevents errors on empty arrays.

**Q25. [Easy | Common] What is the difference between `find()` and `filter()`?**
- `filter()` returns a **new array** containing all matching elements, while `find()` returns only the **first** matching element (or `undefined` if none match).

**Q26. [Medium | Rare] What is the difference between `some()` and `every()` on arrays?**
- `some()` returns `true` if **at least one** element satisfies the condition; `every()` returns `true` only if **all** elements satisfy the condition.
