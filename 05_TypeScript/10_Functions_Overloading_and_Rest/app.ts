// ============================================================================
// 10 — Functions: Function Types, Optional/Default Params, Rest & Overloading
// ============================================================================

// 1. Function Types (Typing a callback parameter)
function greetWithCallback(
  name: string,
  age: number,
  callback: (message: string) => void
): void {
  callback(`Hello ${name}, age ${age}`);
}

greetWithCallback("Alex", 25, (msg) => console.log("Callback:", msg));

// 2. Optional (`?`) and Default Parameters
function registerUser(
  name: string,
  gender: string = "Not disclosed",
  nickname?: string
): void {
  console.log({ name, gender, nickname });
}

registerUser("Sam");
registerUser("Priya", "Female", "Pihu");

// 3. Rest Parameters (`...nums`) vs Spread (`...arr`)
function sumAll(...nums: number[]): number {
  return nums.reduce((acc, n) => acc + n, 0);
}
console.log("Rest sumAll(1,2,3,4):", sumAll(1, 2, 3, 4));

const baseArr = [10, 20];
const copiedArr = [...baseArr, 30]; // Spread
console.log("Spread copiedArr:", copiedArr);

// 4. Function Overloading (Overload signatures + single implementation)
function processInput(a: string): void;
function processInput(a: string, b: number): number;
function processInput(a: string, b?: number): void | number {
  if (typeof a === "string" && b === undefined) {
    console.log("Overload 1 (string only):", a);
    return;
  }
  if (typeof a === "string" && typeof b === "number") {
    return a.length + b;
  }
}

processInput("TypeScript");
console.log("Overload 2 result:", processInput("TypeScript", 5));
