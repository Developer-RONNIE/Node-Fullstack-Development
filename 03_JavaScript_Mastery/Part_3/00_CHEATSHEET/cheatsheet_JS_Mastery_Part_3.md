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

**Q1. [Medium | Common] What is the difference between Lexical Scoping and Dynamic Scoping?**
- In lexical scoping (used by JavaScript), a function's variable lookup depends on where the function was defined in the source code. In dynamic scoping, it would depend on where the function was called from.

**Q2. [Difficult | Common] What happens inside an Execution Context's two phases?**
- In the **Memory Creation Phase**, JavaScript allocates memory for variables (`undefined` for `var`, uninitialized for `let`/`const`) and stores function declarations in full. In the **Code Execution Phase**, code runs line by line and assigns actual values.

**Q3. [Medium | Common] Classic Output Trap: Why does a `for` loop with `var` + `setTimeout` print the final number every time, while `let` prints `0, 1, 2...`?**
- `var` is function-scoped, so all `setTimeout` callbacks share the exact same `i` variable (which has reached the end value by the time timers run). `let` is block-scoped, creating a fresh binding per iteration.

**Q4. [Medium | Common] How does the `this` keyword behave differently in regular functions vs arrow functions?**
- Regular functions determine `this` dynamically at call time based on how they are called. Arrow functions do not have their own `this`; they inherit `this` lexically from their enclosing scope.

**Q5. [Medium | Common] Why does `this` get lost inside a DOM event listener or callback, and how do you fix it?**
- In `btn.addEventListener("click", obj.method)`, `this` inside `method` becomes `btn` (the DOM element) instead of `obj`. Fix it using `obj.method.bind(obj)` or wrapping in an arrow function `() => obj.method()`.

**Q6. [Medium | Common] What is the difference between `call()`, `apply()`, and `bind()`?**
- `call` and `apply` invoke the function immediately with a specified `this` value (`call` takes individual arguments, `apply` takes an array). `bind` returns a new function with `this` permanently bound so it can be called later.

**Q7. [Difficult | Rare] What does the `new` keyword do when calling a constructor function?**
- It creates a new empty object `{}`, links its `[[Prototype]]` to the constructor's `prototype`, binds `this` to that new object, executes the constructor body, and implicitly returns `this`.

**Q8. [Medium | Common] What is the difference between `prototype` and `__proto__`?**
- `prototype` is a property on constructor functions/classes where shared methods are defined. `__proto__` (or `Object.getPrototypeOf(obj)`) is the internal link on an instance pointing to its constructor's `prototype`.

**Q9. [Medium | Common] How does Prototypal Inheritance differ from Classical Inheritance?**
- Classical inheritance (or ES6 `class` syntax) models blueprints (`class` -> `extends`) that instantiate objects. Prototypal inheritance links one object directly to another object via `Object.create()` or `prototype`, allowing direct property/method delegation without classes.

**Q10. [Easy | Common] What is the role of `super()` inside a subclass constructor?**
- `super()` invokes the parent class's `constructor` to initialize inherited properties and must be called before accessing `this` in the subclass constructor.

**Q11. [Medium | Common] What is Callback Hell, and how do Promises and `async`/`await` solve it?**
- Callback Hell happens when multiple asynchronous callbacks are nested inside each other, creating unreadable, hard-to-debug code. Promises flatten the chain with `.then()`/`.catch()`, and `async`/`await` makes async flows read sequentially with standard `try`/`catch` error handling.

**Q12. [Easy | Common] What are the three states of a Promise?**
- `pending` (initial state), `fulfilled` (operation succeeded via `resolve`), and `rejected` (operation failed via `reject`). Once settled, a Promise cannot change state again.

**Q13. [Medium | Common] What is the difference between `Promise.all()`, `Promise.race()`, and `Promise.allSettled()`?**
- `Promise.all` resolves when all promises succeed (or rejects immediately if any one fails); `Promise.allSettled` waits for all to finish regardless of pass/fail; `Promise.race` settles as soon as the first promise settles.

**Q14. [Medium | Common] Why do we call `response.json()` after `await fetch(url)`?**
- `fetch()` resolves to a `Response` object containing headers and a readable stream, not the parsed data itself. `response.json()` asynchronously reads and parses the response body into a JavaScript object/array.

**Q15. [Medium | Rare] Does `fetch()` reject on HTTP 404 or 500 errors?**
- No! `fetch()` only rejects on network failures or aborted requests. For 4xx/5xx responses, `response.ok` is `false`, so you should explicitly check `if (!response.ok) throw new Error(...)`.

**Q16. [Easy | Common] What is the difference between Global Scope, Function Scope, and Block Scope?**
- **Global scope** is accessible everywhere; **Function scope** (`var`) is restricted to the enclosing function; **Block scope** (`let`, `const`) is restricted to `{ ... }` blocks such as `if` and `for`.

**Q17. [Medium | Common] What is the Scope Chain in JavaScript?**
- When a variable is referenced, JavaScript checks the current local scope first and walks outward through parent lexical scopes until it finds the variable or reaches the global scope (throwing `ReferenceError` if missing).

**Q18. [Medium | Common] What is `this` in the global scope (browser) vs inside a regular function in strict mode?**
- In the browser global scope, `this` refers to `window`. Inside a standalone regular function, `this` is `window` in non-strict mode and `undefined` in `"use strict"` mode.

**Q19. [Difficult | Common] How do you implement a custom `Function.prototype.myBind` polyfill?**
- Return a wrapper function that captures `context` and preset `args`, and calls `fn.apply(context, [...args, ...laterArgs])`.

**Q20. [Medium | Common] Why are methods in ES6 classes placed on `ClassName.prototype` rather than copied onto every instance?**
- Placing methods on the prototype stores them **once in memory** and shares them across all instances, saving memory compared to creating duplicate functions inside `constructor`.

**Q21. [Medium | Rare] What does `Object.create(proto)` do?**
- It creates a brand-new empty object whose hidden `[[Prototype]]` points directly to `proto`, enabling pure prototypal inheritance without constructor functions or classes.

**Q22. [Easy | Common] What is the difference between Synchronous and Asynchronous code?**
- Synchronous code runs sequentially one line at a time (blocking until finished); asynchronous code initiates long-running work (timers, network requests) without blocking the main thread.

**Q23. [Medium | Common] How does `try / catch / finally` work with `async / await`?**
- `try` wraps awaited Promises; if any awaited Promise rejects, control jumps to `catch (err)`; `finally` always runs afterward regardless of success or failure (ideal for hiding loading spinners).

**Q24. [Easy | Common] What are the four main HTTP methods and their purposes?**
- `GET` retrieves data, `POST` creates new data, `PUT`/`PATCH` updates existing data, and `DELETE` removes data.

**Q25. [Medium | Rare] Why do we set `headers: { "Content-Type": "application/json" }` on `fetch` `POST` requests?**
- It tells the backend server that the `JSON.stringify(payload)` body should be parsed as JSON rather than plain text.

**Q26. [Medium | Common] What is the difference between `.then()/.catch()` chaining and `async/await`?**
- Both handle Promises under the hood, but `async/await` avoids nested `.then()` chains and lets you handle both synchronous and asynchronous errors uniformly inside `try/catch`.
