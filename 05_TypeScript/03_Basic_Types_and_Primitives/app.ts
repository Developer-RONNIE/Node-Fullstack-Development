// ============================================================================
// 03 — Basic Types: Primitives, Reference Types, Arrays & Tuples
// Run: tsc app.ts && node app.js
// ============================================================================

// 1. Primitive Types (Copied by Value: number, string, boolean)
let age: number = 22;
let userName: string = "Alex";
let isActive: boolean = true;

let copyAge = age;
copyAge += 5;
console.log("Primitive original age:", age, "| copyAge:", copyAge); // 22, 27

// 2. Reference Types (Copied by Reference: arrays, objects, functions)
let numsA: number[] = [1, 2, 3, 4];
let numsB = numsA; // Both point to the SAME array in memory
numsB.pop();
console.log("Reference numsA after numsB.pop():", numsA); // [1, 2, 3]

// 3. Arrays
let scores: number[] = [90, 85, 78];
// Mixed array inferred as (string | number)[]
let mixed = [1, 2, "Alex"];
console.log("Scores:", scores, "| Mixed:", mixed);

// 4. Tuples (Fixed-length array with fixed types at each index)
let userTuple: [string, number] = ["Aarav", 24];
let recordTuple: [number, string] = [101, "Completed"];

// userTuple = [24, "Aarav"]; // Error: Type 'number' is not assignable to type 'string'
console.log("Tuples:", userTuple, recordTuple);
