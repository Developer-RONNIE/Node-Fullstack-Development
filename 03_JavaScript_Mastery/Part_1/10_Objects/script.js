// ============================================================================
// 10 — Objects (Properties, Destructuring, Loops, Shallow vs Deep Clone, Optional Chaining)
// ============================================================================

// 1. Dynamic / Computed Property Keys
const keyName = "role";
const user = {
  "first-name": "Alex",
  [keyName]: "Admin", // Evaluates `keyName` -> becomes `role: "Admin"`
  location: {
    city: "Delhi",
    coordinates: { lat: 28.61, lng: 77.2 }
  }
};
console.log("User object:", user);

// 2. Destructuring (Including Hyphenated Keys & Nested Keys)
const { "first-name": firstName } = user;
const {
  location: {
    city,
    coordinates: { lat }
  }
} = user;
console.log("Destructured:", firstName, city, lat);

// 3. Looping Over Objects (`for...in` and `Object.entries`)
const course = {
  title: "JavaScript",
  duration: "4 Weeks"
};

for (let key in course) {
  console.log("for...in key:", key, "=>", course[key]);
}

Object.entries(course).forEach(([key, val]) => {
  console.log(`${key}: ${val}`);
});

// ============================================================================
// 4. Common Confusion: Shallow Copy vs Deep Copy
// ============================================================================
// Spread (`{ ...obj }`) creates a SHALLOW copy: top-level primitives are copied,
// but nested objects STILL share the same reference in memory!
const obj1 = {
  name: "Student",
  info: { score: 80 }
};

const shallowCopy = { ...obj1 };
shallowCopy.info.score = 100; // Mutates obj1.info.score as well!
console.log("obj1.info.score after shallow copy mutation:", obj1.info.score); // 100

// Deep Clone using JSON.parse(JSON.stringify(obj)) (or structuredClone(obj))
const obj2 = {
  name: "Student",
  info: { score: 80 }
};
const deepCopy = JSON.parse(JSON.stringify(obj2));
deepCopy.info.score = 100;
console.log("obj2.info.score after deep copy mutation:", obj2.info.score); // Still 80!

// 5. Optional Chaining (`?.`)
// Safely access deeply nested properties without crashing if a parent is null/undefined.
const emptyPerson = {};
console.log("Optional chaining:", emptyPerson?.profile?.name); // undefined (no TypeError)
