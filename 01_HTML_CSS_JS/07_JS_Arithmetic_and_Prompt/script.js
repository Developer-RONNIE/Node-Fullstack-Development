// =========================================================
// 1. VARIABLE LIFECYCLE: Declaration, Initialization, Re-initialization
// =========================================================
var a;       // Declaration: reserves memory named `a`
a = 10;      // Initialization: stores initial value 10
a = 20;      // Re-initialization: updates value to 20

// Literal string vs. variable lookup
console.log("a"); // Prints literal: "a"
console.log(a);   // Looks up variable `a` in memory -> prints: 20

// =========================================================
// 2. ARITHMETIC OPERATORS
// =========================================================
var x = 10;
var y = 3;

console.log("x + y =", x + y); // Addition: 13
console.log("x - y =", x - y); // Subtraction: 7
console.log("x * y =", x * y); // Multiplication: 30
console.log("x / y =", x / y); // Division (quotient): 3.333...
console.log("x % y =", x % y); // Modulus (remainder): 1

// =========================================================
// 3. BROWSER DIALOGS: alert, confirm, prompt
// Note: Avoid naming variables `name` globally (reserved by window.name).
// =========================================================
alert("Welcome! Check the Console after these dialogs.");

var isAdult = confirm("Are you 18+?");
console.log("Confirmed 18+:", isAdult); // true or false

var userName = prompt("Enter your name:");
console.log("Username is", userName);
