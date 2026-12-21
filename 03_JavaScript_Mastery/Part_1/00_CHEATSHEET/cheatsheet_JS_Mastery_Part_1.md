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

**Q1. What is the difference between `var`, `let`, and `const`?**
- `var` is function-scoped, attaches to `window` in browsers, allows redeclaration, and is hoisted with `undefined`. `let` and `const` are block-scoped (`{}`), do not allow redeclaration in the same scope, and remain in the Temporal Dead Zone until initialized. `const` also disallows reassignment (`=`).

**Q2. Why can you modify an object's properties when it is declared with `const`?**
- `const` prevents reassigning the variable reference itself (`person = {}`), not mutating properties inside the referenced object (`person.name = "Sam"`). Use `Object.freeze()` to prevent property mutations.

**Q3. What is the difference between `undefined` and `null`?**
- `undefined` is assigned automatically by JavaScript when a variable is declared without a value. `null` is explicitly assigned by a developer to indicate an intentionally empty value.

**Q4. Why is `typeof NaN` equal to `"number"`?**
- `NaN` stands for "Not-a-Number" and represents the result of a failed numeric operation (such as `2 * "abc"`). Because it originates from a numeric operation, JavaScript classifies its type as `"number"`.

**Q5. What is the difference between `==` and `===`?**
- `==` (loose equality) performs type coercion before comparing values (`5 == "5"` is `true`), whereas `===` (strict equality) checks both value and data type without coercion (`5 === "5"` is `false`).

**Q6. What is the difference between `slice()` and `splice()` on an array?**
- `slice(start, end)` returns a new shallow-copied array without mutating the original array. `splice(start, deleteCount)` mutates the original array in place by removing or replacing elements.

**Q7. Why does `[100, 20, 3].sort()` give `[100, 20, 3]` instead of `[3, 20, 100]`?**
- Without a compare function, `.sort()` converts elements to strings and sorts them lexicographically (`"100"` comes before `"20"`). Passing `(a, b) => a - b` sorts numbers in ascending order.
