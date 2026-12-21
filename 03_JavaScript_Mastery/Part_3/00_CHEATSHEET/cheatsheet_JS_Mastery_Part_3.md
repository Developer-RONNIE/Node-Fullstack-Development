# 00 — JavaScript Mastery Part 3 Cheatsheet

- **Summary:** Complete revision guide for advanced JavaScript concepts — covering scope, execution context, closures, the `this` keyword (`call`, `apply`, `bind`), object-oriented JavaScript (`prototype`, `class`, `extends`), asynchronous programming (callbacks, promises, `async`/`await`), and the Fetch API.

---

## 1. Key Terminologies

- **Scope (Global, Function, Block):** Determines where a variable is accessible in code (`var` is function-scoped; `let` and `const` are block-scoped).
- **Execution Context:** The environment created by the JS engine whenever code runs, consisting of two phases: the **Memory Creation Phase** (allocates variables/functions) and the **Code Execution Phase** (runs code line by line).
- **Lexical Scoping:** A function's scope is determined by where it is physically written in the source code, not where it is called from.
- **Closure:** A function that retains access to variables from its outer lexical scope even after the outer function has returned.
- **The `this` Keyword:** A dynamic reference whose value depends on *how* a function is invoked (global object/undefined in strict mode, owning object in a method, DOM element in a regular event listener, new instance with `new`, or inherited lexically in arrow functions).
- **`call`, `apply`, and `bind`:** Methods used to explicitly set `this`:
  - `fn.call(obj, a, b)`: Invokes immediately with comma-separated arguments.
  - `fn.apply(obj, [a, b])`: Invokes immediately with an array of arguments.
  - `fn.bind(obj, a, b)`: Returns a *new* function with `this` permanently bound (does not invoke immediately).
- **Prototype & Prototypal Inheritance:** Every JS object has a hidden link (`[[Prototype]]`) to another object from which it can inherit shared properties and methods (`Object.create(proto)`).
- **Class (`class` / `extends` / `super`):** ES6 syntactic sugar over JavaScript's prototype system for creating objects and inheritance hierarchies cleanly.
- **Promise:** An object representing the eventual completion (`fulfilled`) or failure (`rejected`) of an asynchronous operation, starting in the `pending` state.
- **`async` / `await`:** Syntactic sugar over Promises that lets asynchronous code be written in a clean, readable synchronous-looking style with `try`/`catch`.
- **Fetch API:** Built-in browser interface (`fetch(url)`) that returns a Promise for making HTTP requests (`GET`, `POST`, `PUT`, `DELETE`).

---

## 2. Important Code Snippets

### Closure Toaster Notification
```javascript
function createToaster(config) {
  return function (message) {
    const div = document.createElement("div");
    div.textContent = message;
    document.body.append(div);
    setTimeout(() => div.remove(), config.duration * 1000);
  };
}
const toast = createToaster({ duration: 3 });
toast("Saved successfully!");
```

### Explicit `this` Binding (`call`, `apply`, `bind`)
```javascript
function introduce(city, role) {
  console.log(`${this.name} from ${city} (${role})`);
}
const user = { name: "Alex" };
introduce.call(user, "Delhi", "Developer");
introduce.apply(user, ["Delhi", "Developer"]);
const boundFn = introduce.bind(user, "Delhi", "Developer");
boundFn();
```

### ES6 Class & Inheritance
```javascript
class User {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return `Hello, ${this.name}`;
  }
}

class Admin extends User {
  constructor(name, level) {
    super(name);
    this.level = level;
  }
}
```

### `async`/`await` with `fetch` and Error Handling
```javascript
async function loadUsers() {
  try {
    const res = await fetch("https://randomuser.me/api/?results=3");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.results;
  } catch (err) {
    console.error("Fetch failed:", err.message);
  }
}
```

---

## 3. Interview Questions & Answers

**Q1. What is the difference between Lexical Scoping and Dynamic Scoping?**
- In lexical scoping (used by JavaScript), a function's variable lookup depends on where the function was defined in the source code. In dynamic scoping, it would depend on where the function was called from.

**Q2. How does the `this` keyword behave differently in regular functions vs arrow functions?**
- Regular functions determine `this` dynamically at call time based on how they are called. Arrow functions do not have their own `this`; they inherit `this` lexically from their enclosing scope.

**Q3. What is the difference between `call()`, `apply()`, and `bind()`?**
- `call` and `apply` invoke the function immediately with a specified `this` value (`call` takes individual arguments, `apply` takes an array). `bind` returns a new function with `this` permanently bound so it can be called later.

**Q4. How does Prototypal Inheritance differ from Classical Inheritance?**
- Classical inheritance (or ES6 `class` syntax) models blueprints (`class` -> `extends`) that instantiate objects. Prototypal inheritance links one object directly to another object via `Object.create()` or `prototype`, allowing direct property/method delegation without classes.

**Q5. What is Callback Hell, and how do Promises and `async`/`await` solve it?**
- Callback Hell happens when multiple asynchronous callbacks are nested inside each other, creating unreadable, hard-to-debug code. Promises flatten the chain with `.then()`/`.catch()`, and `async`/`await` makes async flows read sequentially with standard `try`/`catch` error handling.

**Q6. Why do we call `response.json()` after `await fetch(url)`?**
- `fetch()` resolves to a `Response` object containing headers and a readable stream, not the parsed data itself. `response.json()` asynchronously reads and parses the response body into a JavaScript object/array.
