// =========================================================
// 1. ARRAYS (Zero-Indexed Collections) & METHODS
// =========================================================
const arr = [10, 20, 40, 50];
console.log("First element (index 0):", arr[0]);
console.log("Length:", arr.length);

arr.push(99); // Adds to end -> [10, 20, 40, 50, 99]
console.log("After push:", arr);
arr.pop();    // Removes from end -> [10, 20, 40, 50]
console.log("After pop:", arr);

// Higher-Order Function: `forEach` takes a callback function
arr.forEach(function (elem) {
  console.log("forEach element:", elem);
});

// =========================================================
// 2. OBJECTS, METHODS & ARRAY OF OBJECTS
// - `()` -> Function/Method, `{}` -> Object, `[]` -> Array
// - A function inside an object is called a Method.
// =========================================================
const user = {
  userName: "Sarthak",
  age: 25,
  greet: function () {
    console.log("Good morning from", this.userName);
    return 10;
  },
};
console.log("User name:", user.userName);
user.greet();

// Array of Objects
const users = [
  { name: "Sarthak", age: 25 },
  { name: "Harsh", age: 20 },
  { name: "Aakarsh", age: 30 },
];
console.log("Second user's name:", users[1].name); // "Harsh"

// =========================================================
// 3. THE 4 PILLARS OF DOM (Document Object Model)
// =========================================================
// Pillar 1: Selection of an Element
const heading = document.querySelector("#main-heading");

// Pillar 4: Event Listener (waits for user action)
heading.addEventListener("click", function () {
  // Pillar 2: Changing HTML
  heading.innerHTML = "DOM Pillars Conquered!";

  // Pillar 3: Changing CSS (camelCase for hyphenated properties)
  heading.style.color = "black";
  heading.style.backgroundColor = "royalblue";

  console.log("Heading clicked and updated via DOM!");
});
