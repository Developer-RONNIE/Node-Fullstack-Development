// ============================================================================
// 07 — Loops (for, while, do-while, break, continue, Logic Building)
// ============================================================================

// 1. When to Use `for` vs `while`
// - Use `for` when you know the START, END, and STEP (change).
// - Use `while` when you do not know how many iterations it will take,
//   only the STOP condition.

// `for` loop: Print numbers 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log("for loop i:", i);
}

// `while` loop: Run until a condition becomes false
let attempts = 0;
while (attempts < 3) {
  attempts++;
  console.log("while attempt:", attempts);
}

// `do-while` loop: Always executes at least ONCE even if the condition is false
let value = 10;
do {
  console.log("do-while ran once with value:", value);
} while (value < 5);

// 2. `break` and `continue`
for (let i = 1; i <= 6; i++) {
  if (i === 3) continue; // Skips iteration 3
  if (i === 5) break;    // Exits the loop completely at 5
  console.log("break/continue i:", i); // Prints 1, 2, 4
}

// ============================================================================
// 3. Practice Exercises
// ============================================================================

// Practice 1: Print all even numbers from 1 to 20
console.log("--- Even numbers 1 to 20 ---");
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// Practice 2: Sum of all odd numbers from 1 to 50
let oddSum = 0;
for (let i = 1; i <= 50; i++) {
  if (i % 2 !== 0) {
    oddSum += i;
  }
}
console.log("Sum of odd numbers (1 to 50):", oddSum);

// Practice 3: Count how many digits are in a number (using division by 10)
let number = 12345;
let digitCount = 0;
let temp = number;

while (temp > 0) {
  temp = Math.floor(temp / 10); // Removes the last digit
  digitCount++;
}
console.log(`Total digits in ${number}:`, digitCount); // 5
