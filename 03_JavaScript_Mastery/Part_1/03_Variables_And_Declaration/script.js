// ============================================================================
// 03 — Variables & Declaration (var, let, const, Scope, Hoisting, TDZ)
// ============================================================================

// 1. Declaration vs Initialization
var score;              // Declaration (default value is undefined)
score = 100;            // Initialization (assigning the first value)
let playerName = "Alex"; // Declaration + Initialization in one line
const PI = 3.14159;     // Constant: MUST be declared and initialized together

console.log("Score:", score, "| Player:", playerName, "| PI:", PI);

// Avoid creating variables without a keyword (e.g., `age = 20;`) because it
// leaks directly onto the global window object and causes bugs.

// ============================================================================
// 2. var vs let vs const Comparison
// ============================================================================
// - var (ES5): Function-scoped, hoisted with `undefined`, allows redeclaration,
//              attaches to the global `window` object in browsers. Avoid in modern JS.
// - let (ES6): Block-scoped (`{}`), hoisted WITHOUT initialization (TDZ),
//              cannot be redeclared in the same scope, can be reassigned.
// - const (ES6): Block-scoped (`{}`), hoisted WITHOUT initialization (TDZ),
//                cannot be redeclared or reassigned.

let count = 1;
count = 2; // Allowed: reassignment with let

// PI = 3.14; // TypeError: Assignment to constant variable (const cannot be reassigned)

// ============================================================================
// 3. Hoisting & Temporal Dead Zone (TDZ)
// ============================================================================
// Hoisting: JavaScript moves declarations to the top of their scope before execution.

// Example A: var hoisting (prints `undefined`, does NOT throw an error)
console.log("Hoisted var nm:", nm); // Output: undefined
var nm = "Learner";
console.log("After assignment nm:", nm); // Output: "Learner"

// Example B: let/const Temporal Dead Zone (TDZ)
// The TDZ is the region between the start of the scope and the variable's initialization line.
// Accessing a `let` or `const` variable inside its TDZ throws a ReferenceError:
// console.log(age); // ReferenceError: Cannot access 'age' before initialization
let age = 22;
console.log("Initialized age:", age);

// ============================================================================
// 4. Common Confusion Topics
// ============================================================================

// Confusion 1: Why `var` leaks outside an `if` block, but `let` does not
if (true) {
  var leakedVar = "I leak outside if-blocks (function-scoped)";
  let blockLet = "I stay inside this if-block (block-scoped)";
  console.log("Inside block:", blockLet);
}
console.log("Outside block:", leakedVar); // Works!
// console.log(blockLet); // ReferenceError: blockLet is not defined

// Confusion 2: Block shadowing with `let`
let a = 10;
{
  let a = 20;
  console.log("Inside block a:", a); // 20
}
console.log("Outside block a:", a); // 10

// Confusion 3: Why `const` allows modifying object properties
// `const` prevents REASSIGNMENT (`=`), not internal MUTATION of an object/array.
const person = { name: "Alex" };
person.name = "Sam"; // Allowed: updating a property inside the object
console.log("Updated person.name:", person.name);

// person = { name: "Jordan" }; // TypeError: Assignment to constant variable (reassignment)
// Tip: Use `Object.freeze(person)` if you want to prevent property updates too.
