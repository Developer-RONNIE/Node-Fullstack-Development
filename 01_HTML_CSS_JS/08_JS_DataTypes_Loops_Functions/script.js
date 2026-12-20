// =========================================================
// 1. PRIMITIVE vs REFERENCE DATA TYPES
// Primitives (single value): Number, String, Boolean, undefined, null, Symbol, NaN
// Reference (collections): Array, Object, Function
// =========================================================
var num = 10.5;
var str = "Sarthak";
var isReady = true;
var notAssigned;       // undefined (declared, no value yet)
var emptyValue = null; // null (intentionally empty — distinct from 0)

console.log("undefined:", notAssigned, "| null:", emptyValue);

// NaN (Not a Number) vs String Concatenation (+)
console.log("10 * 'abc' =", 10 * "abc");       // NaN
console.log("10 + 'Sarthak' =", 10 + str);     // "10Sarthak" (concatenation)

// =========================================================
// 2. CONDITIONALS (if / else) & EQUALITY (== vs ===)
// - `==` compares values only (loose equality, coerces types)
// - `===` compares both value AND data type (strict equality)
// =========================================================
var age = 20;
if (age > 18) {
  console.log("You can vote");
} else {
  console.log("You can't vote");
}

console.log('10 == "10":', 10 == "10");   // true
console.log('10 === "10":', 10 === "10"); // false (Number vs String)

// =========================================================
// 3. LOOPS (while & for)
// Always update the counter so you don't create an infinite loop!
// =========================================================
var count = 1;
while (count <= 3) {
  console.log("while loop:", count);
  count++;
}

for (var i = 0; i < 3; i++) {
  console.log("for loop:", i);
}

// =========================================================
// 4. FUNCTIONS (Declaration, Parameters, Return, First-Class, Arrow)
// =========================================================
function greet(person) {
  console.log("Good morning,", person);
  return 20;
}
var returnedVal = greet("Harsh");
console.log("Returned value:", returnedVal);

// First-Class Function (Function Expression)
var sayHello = function () {
  console.log("Hello from first-class function");
};
sayHello();

// ES6 Fat Arrow Function
var arrowGreet = () => {
  console.log("Hello from fat arrow function");
};
arrowGreet();

// =========================================================
// 5. `var` vs `let` vs `const` (ES5 -> ES6)
// - `var`: function/global scoped (leaks out of `{}` blocks)
// - `let`: block-scoped, value can be reassigned
// - `const`: block-scoped, value CANNOT be reassigned
// =========================================================
let mutableScore = 50;
mutableScore = 75;

const fixedName = "Salman";
// fixedName = "Vicky"; // Uncommenting throws TypeError: Assignment to constant variable
console.log("let:", mutableScore, "| const:", fixedName);
