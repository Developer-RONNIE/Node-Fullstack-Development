# 00 — JavaScript Mastery Part 4 Cheatsheet

- **Summary:** Complete revision guide for production-grade JavaScript engineering — covering design patterns, frontend performance optimization, browser internals (Call Stack, Web APIs, Event Loop), clean architecture, and technical interview preparation.

---

## 1. Key Terminologies

- **Module Pattern (IIFE):** Wraps private state inside an Immediately Invoked Function Expression and returns only an intentional public API.
- **Revealing Module Pattern:** Same encapsulation as the Module Pattern, but explicitly maps internal private functions to chosen public property names at the return statement.
- **Factory Function Pattern:** A function that creates and returns new independent object instances without requiring `new` or `class`.
- **Observer Pattern:** A publish-subscribe architecture where a Subject (e.g., a channel) maintains a list of Subscribers and notifies all of them automatically when state changes.
- **Debouncing:** Delays function execution until a specified pause (`delay` ms) has passed since the *last* event (ideal for search inputs).
- **Throttling:** Ensures a function runs at most *once* every fixed interval (`limit` ms) during continuous events (ideal for scroll or resize handlers).
- **Lazy Loading (`IntersectionObserver`):** Defers loading off-screen images or heavy resources until they enter the viewport.
- **Code Splitting (Dynamic `import()`):** Loads non-critical JavaScript modules on demand instead of bundling everything upfront.
- **Reflow & Repaint (`DocumentFragment`):** Reflow recalculates element geometry/layout; Repaint redraws pixels. Batching DOM insertions inside `document.createDocumentFragment()` prevents repeated reflows.
- **Memory Leak:** Unused timers (`setInterval`) or detached event listeners that remain active in memory and degrade performance over time.
- **Call Stack, Web APIs & Event Loop:** The Call Stack runs synchronous code LIFO; async tasks (`setTimeout`, `fetch`) are handled by Browser Web APIs and queued into the Task/Microtask Queues; the Event Loop pushes queued callbacks onto the Call Stack only when it is empty.

---

## 2. Important Code Snippets

### Debounce Utility
```javascript
function debounce(fn, delay = 400) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), delay);
  };
}
```

### Throttle Utility
```javascript
function throttle(fn, limit = 500) {
  let lastRun = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastRun >= limit) {
      lastRun = now;
      fn.apply(this, args);
    }
  };
}
```

### Batching DOM Updates with `DocumentFragment`
```javascript
const fragment = document.createDocumentFragment();
for (let i = 1; i <= 100; i++) {
  const li = document.createElement("li");
  li.textContent = `Item ${i}`;
  fragment.append(li);
}
listEl.append(fragment); // Single DOM reflow!
```

### Observer Pattern
```javascript
class Channel {
  constructor() {
    this.subscribers = [];
  }
  subscribe(user) {
    this.subscribers.push(user);
  }
  notify(message) {
    this.subscribers.forEach((sub) => sub.update(message));
  }
}
```

---

## 3. Interview Questions & Answers

**Q1. [Medium | Common] What is the difference between Debouncing and Throttling?**
- Debouncing waits until the user stops triggering an event for `X` ms before executing once (e.g., search autocomplete). Throttling executes at most once every `X` ms while the event is continuously firing (e.g., scroll tracking).

**Q2. [Difficult | Common] How do you implement a `debounce` function from scratch?**
- Store a `timerId` inside a closure; on each invocation, call `clearTimeout(timerId)` and schedule a new `setTimeout(() => fn.apply(this, args), delay)`.

**Q3. [Medium | Common] What is the difference between the Module Pattern (IIFE) and the Revealing Module Pattern?**
- Both use an IIFE closure to keep internal state private. The **Revealing Module Pattern** defines all functions privately inside the closure and returns a clean object mapping public names to selected private functions.

**Q4. [Medium | Rare] When should you use the Factory Function Pattern vs `class`?**
- Factory functions return new object instances without `new` or `this` binding pitfalls, making private state via closures effortless and composition simpler than deep class inheritance.

**Q5. [Medium | Common] Explain the Observer Pattern with a real-world example.**
- A Subject (e.g., a YouTube channel or event emitter) keeps a list of Observers (subscribers) and notifies all of them automatically whenever state changes (`subscribe`, `unsubscribe`, `notify`).

**Q6. [Medium | Common] How does `DocumentFragment` improve DOM performance?**
- Appending 100 elements directly to the live DOM triggers up to 100 layout/reflow calculations. Appending them to an off-screen `DocumentFragment` first and then inserting the fragment once triggers only a single reflow.

**Q7. [Difficult | Common] What is the difference between Reflow (Layout) and Repaint?**
- **Reflow** recalculates element positions and geometry (width, height, layout) and is expensive. **Repaint** redraws visual styles like `color` or `background-color` without changing geometry.

**Q8. [Medium | Common] How does Lazy Loading with `IntersectionObserver` work?**
- Store the real image URL in `data-src`, observe images with `new IntersectionObserver(...)`, and assign `img.src = img.dataset.src` + `observer.unobserve(img)` only when `entry.isIntersecting` becomes `true`.

**Q9. [Medium | Common] What is Code Splitting, and how is it done in native JS?**
- Code Splitting breaks large JavaScript bundles into smaller chunks loaded on demand via dynamic `import("./module.js")`, reducing initial load time and improving First/Largest Contentful Paint.

**Q10. [Difficult | Common] How does the Event Loop work with Call Stack, Microtask Queue, and Macrotask (Task) Queue?**
- Synchronous code runs on the **Call Stack** (LIFO). Async tasks (`setTimeout`, `fetch`) are handled by Browser Web APIs: Promise `.then`/`await` callbacks go to the **Microtask Queue**, while timers/DOM events go to the **Macrotask Queue**. Whenever the Call Stack is empty, the Event Loop drains **all** Microtasks before taking the next Macrotask.

**Q11. [Medium | Common] Why is Separation of Concerns important in frontend applications?**
- Mixing business/data logic with DOM manipulation makes code brittle and impossible to unit-test independently. Separating pure data helpers from UI rendering functions keeps modules reusable, readable, and easy to debug.

**Q12. [Medium | Common] What causes memory leaks in browser JavaScript, and how do you prevent them?**
- Common causes include uncancelled `setInterval` timers, forgotten `window` event listeners, and stale references to detached DOM nodes. Always store timer IDs and call `clearInterval` / `removeEventListener` during cleanup.

**Q13. [Difficult | Rare] What is Memoization, and when does it help?**
- Memoization caches a pure function's return value keyed by its arguments inside a closure (`Map`/`Object`), returning the cached result immediately on repeated calls with the same inputs.

**Q14. [Medium | Common] What is LCP (Largest Contentful Paint), and how do you improve it?**
- LCP measures how long it takes for the largest visible content element (hero image or heading) to render. Improve it by lazy-loading below-the-fold images, code-splitting heavy scripts, and optimizing hero assets.

**Q15. [Medium | Common] How do you implement a `throttle` function from scratch?**
- Track `lastRun = 0` in a closure; on each call, compute `now = Date.now()` and invoke `fn.apply(this, args)` only if `now - lastRun >= limit`, then update `lastRun = now`.

**Q16. [Medium | Rare] What is the Singleton Pattern, and when is it used?**
- Ensures a class or module produces only **one shared instance** across the entire application (commonly used for database connections, config stores, or logger services).

**Q17. [Medium | Common] Why should you avoid mutating DOM elements inside a `for` loop?**
- Each DOM insertion can trigger a separate layout recalculation (thrashing); batching into a `DocumentFragment` or building HTML once outside the loop reduces reflows to one.

**Q18. [Difficult | Rare] What is Layout Thrashing, and how do you avoid it?**
- Layout Thrashing occurs when code alternates reading layout properties (`offsetHeight`, `getBoundingClientRect()`) and writing styles in a loop, forcing the browser to recalculate layout repeatedly. Batch all reads first, then all writes.

**Q19. [Medium | Common] What does `observer.unobserve(img)` do in Lazy Loading?**
- Once a lazy-loaded image enters the viewport and its `src` is set, calling `unobserve(img)` stops watching it so the browser doesn't waste resources re-checking already-loaded images.

**Q20. [Easy | Common] Why is `type="module"` required on `<script>` when using static or dynamic `import()`?**
- Standard `<script>` tags treat files as classic scripts; `type="module"` enables ES Module scope, `import`/`export`, and dynamic `import()`.

**Q21. [Difficult | Common] How do you implement a custom `Array.prototype.myMap`?**
- Create an empty `result = []` array, loop `for (let i = 0; i < arr.length; i++)`, push `callback(arr[i], i, arr)`, and return `result`.

**Q22. [Medium | Common] In Event Loop order, what runs first: `console.log`, `Promise.then()`, or `setTimeout(..., 0)`?**
- `console.log` runs first (synchronous Call Stack), `Promise.then()` runs second (Microtask Queue), and `setTimeout(..., 0)` runs last (Macrotask Queue).

**Q23. [Medium | Rare] How does Garbage Collection work in JavaScript, and why do detached DOM nodes leak memory?**
- JS uses mark-and-sweep garbage collection to free unreachable objects. If a JavaScript variable or unremoved event listener still references a DOM node removed from the page, GC cannot free it.

**Q24. [Easy | Common] What is the difference between `FCP` (First Contentful Paint) and `LCP` (Largest Contentful Paint)?**
- `FCP` measures when the **first** text or image appears on screen; `LCP` measures when the **largest** primary content element finishes rendering.

**Q25. [Medium | Common] How do you inspect memory leaks and slow frames in Chrome DevTools?**
- Use the **Performance** tab to record frame timings/reflows and the **Memory** tab (Heap Snapshots) to find retained detached DOM nodes or growing arrays.

**Q26. [Easy | Common] What should you explain first when solving a coding problem in a technical interview?**
- Clarify requirements and edge cases, state a brute-force working approach out loud, then optimize time/space complexity and explain trade-offs clearly.
