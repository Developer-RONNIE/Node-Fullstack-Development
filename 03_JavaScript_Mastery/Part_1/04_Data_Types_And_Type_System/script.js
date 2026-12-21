// ============================================================================
// 04 — Data Types & Type System (Primitives, References, Coercion, Truthy/Falsy)
// ============================================================================

// 1. Primitive Data Types (Copied by Value)
// Stored directly; copying creates an independent copy.
let str = "JavaScript";          // String
let num = 42;                    // Number (integers and decimals)
let isActive = true;             // Boolean
let notAssigned;                 // Undefined (default when no value is given)
let selectedUser = null;         // Null (intentionally empty value)
let bigNum = 9007199254740991n;  // BigInt (for very large integers)
let uniqueId = Symbol("id");     // Symbol (unique, immutable identifier)

console.log("Primitive types:", typeof str, typeof num, typeof isActive, typeof notAssigned);
// Note: `typeof null === "object"` is a famous historical bug in JavaScript.
console.log("typeof null quirk:", typeof selectedUser);

// 2. Reference Data Types (Copied by Reference)
// Arrays `[]`, Objects `{}`, and Functions `function(){}`
let arr1 = [1, 2, 3];
let arr2 = arr1; // Both point to the SAME array in memory
arr2.push(4);
console.log("arr1 after modifying arr2:", arr1); // [1, 2, 3, 4]

// ============================================================================
// 3. Type Coercion (Implicit Conversion)
// ============================================================================
// With `+`, if either side is a String, JS prefers concatenation (String).
console.log('"5" + 1 =>', "5" + 1);   // "51" (string)
// With `-`, `*`, `/`, JS converts strings to Numbers.
console.log('"5" - 1 =>', "5" - 1);   // 4 (number)

console.log("true + false =>", true + false); // 1 + 0 = 1
console.log("null + 1 =>", null + 1);         // 0 + 1 = 1

// ============================================================================
// 4. Truthy vs Falsy Values
// ============================================================================
// Falsy values in JavaScript (only these evaluate to `false` in conditions):
// 0, -0, 0n, "", false, null, undefined, NaN, document.all
// Everything else (including -1, "0", "false", [], {}) is Truthy!

// Trick: Use `!!value` (double negation) to inspect any value's boolean nature
console.log('!!" " (non-empty) =>', !!"hello");     // true
console.log('!!"" (empty) =>', !!"");               // false
console.log("!!0 =>", !!0);                         // false
console.log("!!-1 =>", !!-1);                       // true (negative numbers are truthy!)
console.log("!!undefined =>", !!undefined);         // false
console.log("!!NaN =>", !!NaN);                     // false

// ============================================================================
// 5. Common Confusion Topics
// ============================================================================
// Confusion 1: Why `typeof NaN === "number"`
// NaN (Not-a-Number) represents a failed numeric operation (e.g., 2 * "abc").
// Because it originates from a numeric context, JS categorizes its type as "number".
console.log('2 * "abc" =>', 2 * "abc", "| typeof NaN:", typeof NaN);

// Confusion 2: `undefined` vs `null`
// - `undefined`: Assigned automatically by JS when a variable is declared without a value.
// - `null`: Assigned intentionally by the developer to represent "no value yet".
