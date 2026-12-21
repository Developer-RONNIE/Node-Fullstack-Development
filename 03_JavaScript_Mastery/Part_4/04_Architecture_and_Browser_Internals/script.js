// ============================================================================
// 04 — Architecture & Browser Internals (SoC, Custom myMap, Event Loop)
// ============================================================================

// 1. Separation of Concerns (Pure Data Logic vs DOM Rendering)
// Pure helper function: easy to test and reuse without touching the DOM.
function addNumbers(a, b) {
  return a + b;
}

// UI layer handles only DOM updates
const resultList = document.querySelector("#result-list");
const li = document.createElement("li");
li.textContent = `Pure calculation 15 + 25 = ${addNumbers(15, 25)}`;
resultList.append(li);

// 2. Building Your Own Custom `myMap` (Understanding Array.prototype.map)
function myMap(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i], i, arr));
  }
  return result;
}

const nums = [1, 2, 3, 4];
console.log("Custom myMap (x * 10):", myMap(nums, (val) => val * 10));

// 3. Call Stack, Web APIs, Microtask Queue, and Event Loop Order
console.log("1. Call Stack: Sync Start");

setTimeout(() => {
  console.log("4. Task Queue (Macrotask): setTimeout 0ms");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Microtask Queue: Promise.then (runs BEFORE setTimeout)");
});

console.log("2. Call Stack: Sync End");
