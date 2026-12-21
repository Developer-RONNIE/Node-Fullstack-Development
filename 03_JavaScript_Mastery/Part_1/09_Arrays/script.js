// ============================================================================
// 09 — Arrays (Methods, map/filter/reduce, find/some/every, Spread, Destructuring)
// ============================================================================

// 1. Basic Mutation Methods: push, pop, shift, unshift
const fruits = ["Apple", "Banana"];
fruits.push("Mango");     // Add to end
fruits.unshift("Orange"); // Add to start
console.log("Fruits:", fruits);

// 2. Common Confusion: `splice` vs `slice`
// - `splice(start, deleteCount)`: MUTATES the original array and removes/replaces items.
// - `slice(start, end)`: Returns a NEW shallow copy without changing the original array.
const numbers = [1, 2, 3, 4, 5];
const sliced = numbers.slice(1, 4); // [2, 3, 4], original untouched
console.log("slice(1, 4):", sliced, "| original:", numbers);

const splicedCopy = [...numbers];
splicedCopy.splice(1, 2); // Removes 2 items starting at index 1
console.log("after splice(1, 2):", splicedCopy);

// 3. `forEach` vs `map`
// - `forEach`: Loops over items (does NOT return a new array).
// - `map`: Loops over items and returns a NEW transformed array of the same length.
const doubled = numbers.map((val) => val * 2);
console.log("map doubled:", doubled);

// 4. `filter`, `reduce`, `find`, `some`, `every`
const scores = [10, 20, 30];
const totalScore = scores.reduce((acc, val) => acc + val, 0);
console.log("reduce sum:", totalScore); // 60

const mixedNums = [15, 3, 22, 8];
console.log("find first < 10:", mixedNums.find((val) => val < 10)); // 3

const marks = [45, 72, 28, 90];
console.log("some below 35:", marks.some((val) => val < 35)); // true

const evenNums = [2, 4, 6, 8];
console.log("every is even:", evenNums.every((val) => val % 2 === 0)); // true

// 5. Common Confusion: `sort()` on Numbers
// By default, `.sort()` converts elements to strings and sorts alphabetically!
// Always provide a compare function for numbers: (a, b) => a - b
const unsorted = [100, 20, 3];
console.log("Default string sort (WRONG for numbers):", [...unsorted].sort());
console.log("Numeric ascending sort:", [...unsorted].sort((a, b) => a - b));
console.log("Numeric descending sort:", [...unsorted].sort((a, b) => b - a));

// 6. Destructuring & Spread Operator (`...`)
const fullName = ["Alex", "Morgan"];
const [firstName, lastName] = fullName;
console.log("Destructured:", firstName, lastName);

const a = [1, 2];
const b = [3, 4];
const merged = [...a, ...b]; // [1, 2, 3, 4]
console.log("Merged with spread:", merged);

const countries = ["USA", "UK"];
const updatedCountries = ["India", ...countries];
console.log("Prepended with spread:", updatedCountries);

// Clone an array properly (not by reference)
const original = [10, 20, 30];
const cloned = [...original];
cloned.push(40);
console.log("Original:", original, "| Cloned:", cloned);
