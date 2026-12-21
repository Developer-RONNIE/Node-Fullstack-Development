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

**Q1. What is the difference between `querySelector` and `getElementById`?**
- `getElementById` only matches an element by its `id` and is slightly faster. `querySelector` accepts any valid CSS selector (`#id`, `.class`, `div > p`) and returns the first matching element (`querySelectorAll` returns a static `NodeList` of all matches).

**Q2. What is the difference between `event.target` and `event.currentTarget`?**
- `event.target` is the exact element that triggered the event (e.g., a clicked `<li>`). `event.currentTarget` is the element to which the event listener is attached (e.g., the parent `<ul>`).

**Q3. Why is Event Delegation useful?**
- Instead of attaching separate listeners to hundreds of child elements (which wastes memory and breaks for dynamically added children), you attach one listener to their parent and inspect `event.target`.

**Q4. How do you stop an event from bubbling up to parent elements?**
- Call `event.stopPropagation()` inside the child's event handler.

**Q5. Why must objects and arrays be converted with `JSON.stringify()` before saving to `localStorage`?**
- `localStorage` can only store string values. Storing a raw object converts it to `"[object Object]"`. `JSON.stringify()` serializes it into a JSON string, and `JSON.parse()` restores it back into a JavaScript object/array.

**Q6. What is the difference between `localStorage`, `sessionStorage`, and Cookies?**
- `localStorage` persists across browser restarts (~5 MB, client-only). `sessionStorage` is cleared when the tab closes (~5 MB, client-only). Cookies (~4 KB) can have expiry dates and are automatically sent to the server on HTTP requests.
