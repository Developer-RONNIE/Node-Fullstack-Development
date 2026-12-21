// ============================================================================
// 08 — Functions (Declarations, Arrow, Default/Rest, HOF, Closures, IIFE)
// ============================================================================

// 1. Function Declaration (Hoisted — can be called before it is defined)
console.log("Hoisted greet:", greet("Learner"));

function greet(name = "Guest") { // Default parameter
  return `Hello, ${name}!`;
}

// 2. Function Expression & Arrow Function (NOT hoisted as callable before init)
// Calling `multiply(2, 3)` before this line would throw ReferenceError (TDZ).
const multiply = (a, b) => a * b;
console.log("Arrow multiply(4, 5):", multiply(4, 5));

// 3. Rest Parameter (`...nums` collects remaining arguments into an array)
function sumAll(...nums) {
  let total = 0;
  for (let n of nums) total += n;
  return total;
}
console.log("sumAll(10, 20, 30):", sumAll(10, 20, 30));

// 4. First-Class & Higher-Order Functions (HOF)
// A Higher-Order Function accepts a function as an argument OR returns a function.
function applyOperation(val, fn) {
  return fn(val);
}
console.log("applyOperation double:", applyOperation(5, (x) => x * 2));

// 5. Pure vs Impure Functions
// - Pure: Same input ALWAYS produces the same output and causes no side effects.
const doublePure = (val) => val * 2;
console.log("Pure doublePure(5):", doublePure(5));

// 6. Closures (Function + its remembered Lexical Environment)
// Unlike a plain HOF, a closure's returned function USES variables from its parent scope.
function createCounter() {
  let count = 0; // Private to this counter instance
  return function () {
    count++;
    return count;
  };
}

const counterA = createCounter();
const counterB = createCounter();
console.log("counterA:", counterA(), counterA(), counterA()); // 1, 2, 3
console.log("counterB:", counterB());                         // 1 (independent!)
console.log("counterA again:", counterA());                   // 4

// 7. IIFE (Immediately Invoked Function Expression)
// Used to isolate private variables so they do not pollute the global scope.
(function () {
  const secretPassword = "hidden_value";
  console.log("Inside IIFE:", secretPassword);
})();
// console.log(secretPassword); // ReferenceError: secretPassword is not defined

// ============================================================================
// 8. Common Confusion: Arrow vs Regular Functions
// ============================================================================
// Use arrow functions for callbacks and general utilities, but avoid them as
// object methods when you need `this` to refer to the object itself (covered in Part 3).
