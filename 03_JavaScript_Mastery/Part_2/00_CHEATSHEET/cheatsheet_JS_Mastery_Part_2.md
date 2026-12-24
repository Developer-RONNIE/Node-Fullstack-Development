# 00 — JavaScript Mastery Part 2 Cheatsheet

- **Summary:** Complete revision guide for browser JavaScript — covering the DOM tree, element selection and manipulation, event handling, bubbling/capturing/delegation, form validation, timers, browser storage (`localStorage`, `sessionStorage`, cookies), and interactive mini-projects.

---

## 1. Key Terminologies

- **DOM (Document Object Model):** A tree-like representation of the HTML document created by the browser where every tag, text, and comment is a node that JavaScript can read and modify.
- **DOM Manipulation:** Using JavaScript to dynamically change elements, text, attributes, or styles on a live web page without reloading.
- **`innerText` vs `textContent` vs `innerHTML`:**
  - `innerText`: Returns or sets only the visible text (respects CSS `display: none`).
  - `textContent`: Returns or sets all text inside an element, including hidden text (faster, ignores CSS).
  - `innerHTML`: Parses and renders HTML tags inside an element (use carefully with user input to avoid XSS).
- **Event Listener (`addEventListener`):** Attaches a callback function to run when a specific user or browser action occurs (e.g., `click`, `input`, `submit`, `keydown`).
- **Event Bubbling:** The default behavior where an event triggered on a child element propagates upward through its parent, grandparent, and up to `document`.
- **Event Capturing:** The opposite phase where an event travels downward from `document` to the target element (enabled by passing `{ capture: true }` as the third argument to `addEventListener`).
- **Event Delegation:** Attaching a single event listener to a parent container to handle events from multiple child elements using `event.target`.
- **`setTimeout` vs `setInterval`:** `setTimeout` runs a function once after a delay (ms); `setInterval` runs a function repeatedly at a fixed interval until stopped with `clearInterval`.
- **`localStorage` vs `sessionStorage` vs Cookies:**
  - `localStorage`: Stores ~5 MB of string data in the browser permanently until explicitly cleared.
  - `sessionStorage`: Stores ~5 MB of string data only for the current browser tab session.
  - `Cookies`: Small (~4 KB) key-value strings with optional expiration dates that are automatically sent with HTTP requests to the server.

---

## 2. Important Code Snippets

### Selecting & Updating Elements
```javascript
const heading = document.querySelector("#title");
heading.textContent = "Updated Heading";
heading.classList.toggle("active");
```

### Event Delegation
```javascript
document.querySelector("#task-list").addEventListener("click", (e) => {
  if (e.target.matches("li")) {
    e.target.classList.toggle("completed");
  }
});
```

### Form Validation with `preventDefault()` & Regex
```javascript
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value.trim())) {
    errorBox.textContent = "Please enter a valid email address.";
  }
});
```

### Storing Objects in `localStorage`
```javascript
const user = { name: "Alex", theme: "dark" };
localStorage.setItem("user", JSON.stringify(user));
const savedUser = JSON.parse(localStorage.getItem("user"));
```

---

## 3. Interview Questions & Answers

**Q1. [Easy | Common] What is the DOM (Document Object Model)?**
- The DOM is an in-memory tree representation of an HTML document created by the browser, where every element, attribute, text, and comment is a node that JavaScript can read and modify dynamically.

**Q2. [Easy | Common] What is the difference between `querySelector` and `getElementById`?**
- `getElementById` only matches an element by its `id` and is slightly faster. `querySelector` accepts any valid CSS selector (`#id`, `.class`, `div > p`) and returns the first matching element (`querySelectorAll` returns a static `NodeList` of all matches).

**Q3. [Medium | Common] What is the difference between `innerText`, `textContent`, and `innerHTML`?**
- `innerText` returns only visible text (respecting CSS like `display: none`). `textContent` returns all text inside an element regardless of CSS (faster). `innerHTML` parses and renders HTML tags inside the string (avoid passing unsanitized user input to prevent XSS).

**Q4. [Easy | Common] How do you add, remove, or toggle CSS classes on a DOM element cleanly?**
- Use `element.classList.add("active")`, `element.classList.remove("active")`, or `element.classList.toggle("active")` instead of overwriting the entire `className` string.

**Q5. [Medium | Common] What is the difference between `event.target` and `event.currentTarget`?**
- `event.target` is the exact element that triggered the event (e.g., a clicked `<li>`). `event.currentTarget` is the element to which the event listener is attached (e.g., the parent `<ul>`).

**Q6. [Medium | Common] Explain Event Bubbling and Event Capturing.**
- In **Event Bubbling** (default), an event fires on the innermost target element first and propagates upward to ancestors (`li -> ul -> body -> document`). In **Event Capturing** (`{ capture: true }`), the event travels downward from `document` to the target first.

**Q7. [Medium | Common] Why is Event Delegation useful?**
- Instead of attaching separate listeners to hundreds of child elements (which wastes memory and breaks for dynamically added children), you attach one listener to their parent and inspect `event.target`.

**Q8. [Easy | Common] How do you stop an event from bubbling up, and how do you stop default browser behavior?**
- Call `event.stopPropagation()` to stop bubbling to parent elements; call `event.preventDefault()` to stop default browser actions such as form submission page reloads or link navigation.

**Q9. [Medium | Rare] What is the difference between `input` and `change` events on form inputs?**
- `input` fires immediately on every keystroke or value change, making it ideal for real-time search filters; `change` fires only after the input loses focus (blur) or a `<select>`/`<input type="checkbox">` changes.

**Q10. [Easy | Common] What is the difference between `setTimeout` and `setInterval`?**
- `setTimeout(fn, ms)` executes `fn` once after `ms` milliseconds. `setInterval(fn, ms)` executes `fn` repeatedly every `ms` milliseconds until stopped with `clearInterval(id)`.

**Q11. [Medium | Rare] Why should you always store and clear timer IDs (`clearTimeout` / `clearInterval`)?**
- Uncancelled intervals keep running in the background and holding references in memory, causing memory leaks and unexpected duplicate executions when triggered multiple times.

**Q12. [Medium | Common] Why must objects and arrays be converted with `JSON.stringify()` before saving to `localStorage`?**
- `localStorage` can only store string values. Storing a raw object converts it to `"[object Object]"`. `JSON.stringify()` serializes it into a JSON string, and `JSON.parse()` restores it back into a JavaScript object/array.

**Q13. [Easy | Common] What is the difference between `localStorage`, `sessionStorage`, and Cookies?**
- `localStorage` persists across browser restarts (~5 MB, client-only). `sessionStorage` is cleared when the tab closes (~5 MB, client-only). Cookies (~4 KB) support expiration dates and are automatically sent to the server on every HTTP request.

**Q14. [Difficult | Rare] What happens if `JSON.parse()` receives invalid JSON or `null` from `localStorage`?**
- `JSON.parse(null)` returns `null`, so `JSON.parse(localStorage.getItem("key")) || []` safely falls back to `[]`. However, passing malformed JSON throws a `SyntaxError`, so wrap untrusted reads in `try/catch`.

**Q15. [Medium | Rare] How do `createElement` + `append` differ from `innerHTML +=` in loops?**
- `innerHTML +=` forces the browser to re-parse and destroy/recreate existing child DOM nodes (wiping out attached event listeners), whereas `document.createElement()` + `append()` inserts new nodes cleanly without touching existing ones.

**Q16. [Easy | Common] What is the difference between `append()` and `appendChild()`?**
- `append()` can insert multiple nodes or plain text strings at once and returns `undefined`; `appendChild()` accepts only a single DOM `Node` object and returns the appended node.

**Q17. [Medium | Common] What is the difference between `NodeList` (`querySelectorAll`) and `HTMLCollection` (`getElementsByClassName`)?**
- `querySelectorAll` returns a **static** `NodeList` (supports `.forEach()` directly and does not auto-update when the DOM changes); `getElementsByClassName` returns a **live** `HTMLCollection` that updates automatically.

**Q18. [Easy | Common] How do you read, set, and remove HTML attributes using JavaScript?**
- Use `el.getAttribute("href")`, `el.setAttribute("href", url)`, and `el.removeAttribute("disabled")` (or `el.dataset.id` for `data-*` attributes).

**Q19. [Medium | Common] How do you remove an event listener added with `addEventListener`, and why do anonymous functions fail?**
- Use `el.removeEventListener("click", handlerFn)`. Passing an anonymous arrow function creates a new function reference, so `removeEventListener` cannot match and remove it.

**Q20. [Medium | Common] Why should you validate forms in JavaScript even if HTML `required` attributes are used?**
- HTML attributes can be bypassed via DevTools; JS validation provides instant custom feedback, complex Regex rules (password strength/email format), and cleaner UX.

**Q21. [Medium | Rare] What is `event.key` vs `event.code` on keyboard events?**
- `event.key` gives the character produced (e.g., `"a"`, `"A"`, `"Enter"`), while `event.code` gives the physical key on the keyboard (e.g., `"KeyA"`), independent of Shift/layout.

**Q22. [Difficult | Rare] What is the `{ once: true }` option in `addEventListener`?**
- Passing `{ once: true }` automatically removes the event listener right after it fires for the first time, preventing duplicate executions.

**Q23. [Medium | Common] How do you clear all keys from `localStorage` vs removing just one key?**
- `localStorage.removeItem("key")` deletes a single entry, while `localStorage.clear()` wipes all entries for that origin.

**Q24. [Medium | Rare] Why can't `document.cookie` work reliably when opening HTML via `file://`?**
- Browsers restrict cookies to HTTP/HTTPS origins (`http://localhost` via Live Server) and often ignore cookies on `file://` URLs.

**Q25. [Easy | Common] How do you implement a live search filter efficiently in the DOM?**
- Listen to the `input` event on the search box, filter the in-memory data array using `.toLowerCase().includes(query)`, and re-render only the matching cards.

**Q26. [Medium | Rare] Why is `trim()` important when reading user form inputs?**
- `input.value.trim()` strips accidental leading and trailing spaces so `"   "` is not treated as valid non-empty input.
