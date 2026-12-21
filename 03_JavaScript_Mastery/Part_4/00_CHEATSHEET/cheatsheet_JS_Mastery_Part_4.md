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

**Q1. What is the difference between Debouncing and Throttling?**
- Debouncing waits until the user stops triggering an event for `X` ms before executing once (e.g., search autocomplete). Throttling executes at most once every `X` ms while the event is continuously firing (e.g., scroll tracking).

**Q2. How does `DocumentFragment` improve DOM performance?**
- Appending 100 elements directly to the live DOM triggers up to 100 layout/reflow calculations. Appending them to an off-screen `DocumentFragment` first and then inserting the fragment once triggers only a single reflow.

**Q3. How does the Event Loop work in JavaScript?**
- JavaScript executes synchronous frames on a single Call Stack. Asynchronous operations (`setTimeout`, DOM events, `fetch`) are delegated to Browser Web APIs, which place their callbacks into queues once complete. The Event Loop continuously checks if the Call Stack is empty and moves the next queued task onto the stack.

**Q4. Why is Separation of Concerns important in frontend applications?**
- Mixing business/data logic with DOM manipulation makes code brittle and impossible to unit-test independently. Separating pure data helpers from UI rendering functions keeps modules reusable, readable, and easy to debug.

**Q5. What causes memory leaks in browser JavaScript, and how do you prevent them?**
- Common causes include uncancelled `setInterval` timers, forgotten `window` event listeners, and stale references to removed DOM nodes. Always store timer IDs and call `clearInterval` / `removeEventListener` when a component or task finishes.
