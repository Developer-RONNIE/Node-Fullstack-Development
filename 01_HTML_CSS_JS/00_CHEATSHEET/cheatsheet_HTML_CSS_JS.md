# Module 01 — HTML, CSS & JavaScript Cheatsheet

---

## 1. Key Terminologies

### Web & Environment
- **Frontend Development:** Everything a user sees and interacts with in the browser (built with HTML, CSS, and JavaScript).
- **Backend Development:** Server-side logic, databases, and APIs running behind the scenes.
- **Code Editor (VS Code):** A text editor with built-in developer features like Emmet shortcuts, syntax highlighting, and extensions.
- **File vs. Folder:** A **file** stores a single type of data (e.g., `.html`, `.css`, `.js`); a **folder** is a container that organizes multiple files.
- **File Extension:** The suffix after the dot (e.g., `.html`, `.css`, `.js`) that tells the OS and browser how to interpret the file.
- **Boilerplate:** Default starter code required to structure a document before writing main logic (e.g., `!` + `Enter` in VS Code for HTML5).
- **Live Server:** A VS Code extension that auto-reloads the browser whenever you save changes.

### HTML
- **HTML (HyperText Markup Language):** A **markup language** (not a programming language) that structures webpage content using tags (`<tag>...</tag>`).
- **Tag vs. Element:** Tags are the markers (`<p>`, `</p>`); the opening tag, content, and closing tag together form an element.
- **Self-Closing Tag:** A tag that does not wrap content and needs no closing tag (e.g., `<br>`, `<hr>`, `<img>`, `<input>`).
- **Attribute:** Extra configuration inside an opening tag (`src`, `alt`, `href`, `type`, `placeholder`, `id`, `class`).
- **Ordered List (`<ol>`) vs. Unordered List (`<ul>`):** Numbered list vs. bulleted list; both use `<li>` for list items.
- **`<div>` (Division):** A generic block-level container used to group elements and build layouts.
- **Semantic HTML:** Meaningful container tags (`<main>`, `<nav>`, `<section>`, `<header>`, `<aside>`, `<footer>`) that improve SEO and accessibility.
- **SEO (Search Engine Optimization):** Practices (like Semantic HTML) that help search engines understand and rank a page.

### CSS
- **CSS (Cascading Style Sheets):** A **stylesheet language** used to control presentation, layout, colors, and typography.
- **Selectors:** Patterns used to target HTML elements — **Tag** (`h1`), **ID** (`#id`, unique), **Class** (`.class`, reusable), **Descendant** (`nav a`), and **Universal** (`*`).
- **Units (`px` vs. `%`):** `px` is a fixed pixel unit; `%` is relative to the parent element's size.
- **Box Model:** Every element is a box with **content**, **padding** (inner space), **border**, and **margin** (outer space).
- **`box-sizing: border-box`:** Keeps an element's total `width` and `height` fixed by including `padding` and `border` inside them.
- **`:hover`:** A pseudo-class that applies styles when the cursor hovers over an element.
- **`position: absolute`:** Lifts an element out of normal document flow, unlocking `top`, `left`, `right`, `bottom`.
- **`position: relative`:** Keeps an element in flow and acts as the positioning boundary for `position: absolute` children.
- **`z-index`:** Controls stacking order along the Z-axis (higher value appears on top).
- **Flexbox (`display: flex`):** Applied to a **parent** container to align children along the **Main Axis** (`justify-content`) and **Cross Axis** (`align-items`).

### JavaScript & DOM
- **JavaScript:** A **dynamically typed** programming/scripting language (no type annotations required; semicolons optional).
- **Browser DevTools (`Console`):** Built-in browser panel used to inspect elements, view `console` logs, and debug errors.
- **Variable (`var`, `let`, `const`):** A named container in memory (RAM) storing data:
  - **Declaration:** Reserving a name (`let a;`).
  - **Initialization:** Assigning an initial value (`a = 10;`).
  - **Re-initialization:** Updating the value (`a = 20;`).
- **Primitive Data Types:** Single-value types — `Number`, `String`, `Boolean`, `undefined` (declared, no value), `null` (intentionally empty), `Symbol`, `NaN` (Not a Number).
- **Reference Data Types:** Complex/collection types — `Array` (`[]`), `Object` (`{}`), `Function` (`()`).
- **Concatenation:** Joining strings using `+` (e.g., `"Hello " + "World"`).
- **Loose (`==`) vs. Strict (`===`) Equality:** `==` compares values only; `===` compares both value and data type.
- **Loops (`while`, `for`, `forEach`):** Structures that repeat a block of code until a condition becomes false.
- **Function:** A reusable block of code that runs when called (accepts **parameters**, receives **arguments**, and can `return` a value).
- **First-Class Function & Fat Arrow (`=>`):** Functions stored in variables (`const fn = function() {}` or `const fn = () => {}`).
- **Higher-Order Function:** A function that accepts another function as a callback (e.g., `forEach`, `map`, `filter`, `reduce`).
- **Array:** A zero-indexed list storing multiple values (`arr[0]`).
- **Object & Method:** An object stores `key: value` pairs; a **method** is a function stored inside an object.
- **DOM (Document Object Model):** Frontend JavaScript's interface to read and manipulate live HTML and CSS via `document`.
- **Event & Event Listener:** An **event** is a user action (`click`, `dblclick`, `mouseenter`); an **event listener** runs a callback when that event occurs.

---

## 2. Important Code Snippets

### HTML Boilerplate & Links
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Document</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <!-- Visible content goes here -->
  <script src="script.js"></script>
</body>
</html>
```

### Essential HTML Tags
```html
<h1>Main Heading</h1>
<p>Paragraph text<br />New line</p>
<hr />

<ol><li>First</li></ol>
<ul><li>Bullet</li></ul>

<img src="./photo.jpg" alt="Image not found" />
<a href="https://example.com">Visit Site</a>
<video src="./clip.mp4" autoplay loop muted controls></video>

<form>
  <input type="text" placeholder="Enter your name" />
  <input type="password" placeholder="Enter password" />
  <input type="checkbox" /> Agree
  <input type="radio" name="gender" /> Male
</form>
```

### CSS Boilerplate, Centering & Flexbox
```css
/* Standard Reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
html, body {
  height: 100%;
  width: 100%;
}

/* Perfect Centering with Position Absolute */
.center-box {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

/* Flexbox Parent Alignment */
.parent {
  display: flex;
  justify-content: space-between; /* Main axis */
  align-items: center;            /* Cross axis */
  gap: 20px;
}

/* Background Image Cover */
.banner {
  background-image: url("./bg.jpg");
  background-size: cover;
  background-position: center;
}
```

### JavaScript Essentials
```js
// Variables
var legacy = 10;       // Function/global scoped
let score = 20;        // Block scoped, reassignable
const pi = 3.14;       // Block scoped, constant

// Console & Browser Dialogs
console.log("Info");
console.warn("Warning");
console.error("Error");
const name = prompt("Enter your name");
const ok = confirm("Continue?");

// Conditionals & Equality
if (score > 18) {
  console.log("Pass");
} else {
  console.log("Try again");
}
10 == "10";   // true (value only)
10 === "10";  // false (value + type)

// Loops
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// Functions
function add(a, b) {
  return a + b;
}
const greet = (user) => console.log("Hello", user);

// Arrays & Objects
const nums = [10, 20, 30];
nums.push(40);
nums.pop();
nums.forEach((el) => console.log(el));

const user = {
  userName: "Alex",
  greet: function () {
    return "Hi " + this.userName;
  },
};
```

### The 4 Pillars of DOM
```js
// 1. Select Element
const heading = document.querySelector("h1");

// 2. Change HTML
heading.innerHTML = "Updated Heading";

// 3. Change CSS (use camelCase)
heading.style.color = "white";
heading.style.backgroundColor = "royalblue";

// 4. Event Listener
heading.addEventListener("click", function () {
  heading.innerHTML = "Clicked!";
});
```

---

## 3. Interview Questions & Answers

1. **[Easy | Common] Is HTML a programming language?**
   - **A:** No. HTML is a **Markup Language** that uses tags to structure content; it does not execute logic, loops, or computations.

2. **[Easy | Common] What is the purpose of the `<!DOCTYPE html>` declaration?**
   - **A:** It tells the browser to render the document in **standards mode** (HTML5) instead of falling back to legacy quirks mode.

3. **[Easy | Common] What is the difference between `<head>` and `<body>` in HTML?**
   - **A:** `<head>` stores document metadata and external links (title, charset, viewport, CSS), whereas `<body>` holds all content rendered visibly on the page.

4. **[Easy | Common] Why use Semantic HTML (`<nav>`, `<main>`, `<section>`, `<article>`) instead of only `<div>`?**
   - **A:** Semantic tags communicate structure and meaning to browsers, search engines (**SEO**), and screen readers (**accessibility**).

5. **[Easy | Common] What is the difference between `block`, `inline`, and `inline-block` elements?**
   - **A:** `block` elements take full width and start on a new line (`<div>`, `<p>`); `inline` elements sit on the same line and ignore `width`/`height` (`<span>`, `<a>`); `inline-block` sits inline while respecting `width`, `height`, `margin`, and `padding`.

6. **[Medium | Rare] Why does `<video autoplay>` often fail without `muted`?**
   - **A:** Modern browsers block auto-playing videos with audio to protect user experience; adding `muted` allows `autoplay` to run.

7. **[Easy | Common] What is the difference between `margin` and `padding`?**
   - **A:** `margin` adds space **outside** an element's border (separating it from neighbors), while `padding` adds space **inside** the border (between the border and content).

8. **[Medium | Common] Explain the CSS Box Model and `box-sizing: border-box` vs `content-box`.**
   - **A:** Every element is a box of content + padding + border + margin. Under `content-box` (default), `width`/`height` apply only to content; under `border-box`, `padding` and `border` are included inside the declared `width` and `height`.

9. **[Medium | Common] How does CSS Specificity work?**
   - **A:** When multiple rules target the same element, specificity decides the winner in order: Inline styles > IDs (`#id`) > Classes/attributes/pseudo-classes (`.class`) > Elements/pseudo-elements (`div`). (`!important` overrides normal specificity.)

10. **[Medium | Common] What is the difference between `display: none`, `visibility: hidden`, and `opacity: 0`?**
    - **A:** `display: none` removes the element from layout flow (takes no space); `visibility: hidden` hides it while preserving its space; `opacity: 0` makes it transparent while keeping both its space and click interactivity.

11. **[Easy | Common] When should you use `id` vs. `class` in CSS?**
    - **A:** Use `id` (`#`) for a single unique element, and `class` (`.`) to apply shared styles across multiple elements.

12. **[Medium | Common] How do you center an element using `position: absolute`, and how do you keep it inside a parent?**
    - **A:** Set `top: 50%; left: 50%; transform: translate(-50%, -50%);`. To anchor it to a specific parent instead of the viewport, give the parent `position: relative;`.

13. **[Easy | Common] In Flexbox, what is the difference between `justify-content` and `align-items`?**
    - **A:** `justify-content` aligns items along the **main axis** (horizontal by default), while `align-items` aligns items along the **cross axis** (vertical by default). `display: flex` is always placed on the **parent**.

14. **[Easy | Common] Where should `<script src="script.js"></script>` be placed in HTML, and why?**
    - **A:** Right before the closing `</body>` tag (or in `<head>` with `defer`), so the HTML DOM is parsed before JavaScript runs and queries elements.

15. **[Easy | Common] What is the difference between `==` and `===` in JavaScript?**
    - **A:** `==` checks **value** equality with type coercion (`10 == "10"` is `true`), while `===` checks **both value and type** (`10 === "10"` is `false`).

16. **[Easy | Common] What is the difference between `var`, `let`, and `const`?**
    - **A:** `var` is older (ES5) and function-scoped (leaks out of `{}` blocks); `let` and `const` (ES6) are block-scoped, and `const` prevents reassignment.

17. **[Medium | Common] What is the difference between `undefined`, `null`, and `NaN`?**
    - **A:** `undefined` means a variable was declared without a value; `null` is an intentional empty value; `NaN` (Not a Number) is the result of a failed numeric operation (e.g., `10 * "abc"`).

18. **[Medium | Common] What is a Higher-Order Function and a Method?**
    - **A:** A **Higher-Order Function** takes a function as an argument or returns one (e.g., `arr.forEach(...)`). A **Method** is a function stored as a property inside an object.

19. **[Easy | Common] What are the 4 Pillars of DOM Manipulation?**
    - **A:** Selecting an element (`querySelector`), changing HTML (`innerHTML`), changing CSS (`.style` in camelCase), and attaching event listeners (`addEventListener`).

20. **[Easy | Common] What is the `alt` attribute on `<img>` tags used for?**
    - **A:** It provides fallback text if the image fails to load and is read aloud by screen readers for accessibility and image SEO.

21. **[Medium | Common] What is the difference between `<script>`, `<script async>`, and `<script defer>`?**
    - **A:** Normal `<script>` pauses HTML parsing to download and execute. `async` downloads in parallel and executes immediately when ready (order not guaranteed). `defer` downloads in parallel and executes in order after HTML parsing finishes.

22. **[Medium | Rare] What is the difference between `<ol>`, `<ul>`, and `<dl>` in HTML?**
    - **A:** `<ol>` creates a numbered ordered list, `<ul>` creates a bulleted unordered list, and `<dl>` creates a description list of `<dt>` terms and `<dd>` definitions.

23. **[Easy | Common] What does `position: relative` vs `position: fixed` vs `position: sticky` do?**
    - **A:** `relative` offsets an element from its normal position while keeping its space; `fixed` pins it to the viewport even on scroll; `sticky` acts relative until a scroll threshold is reached, then sticks like `fixed` inside its parent.

24. **[Medium | Common] What is `z-index`, and when does it work?**
    - **A:** `z-index` controls the vertical stacking order of overlapping elements, but it only works on positioned elements (`relative`, `absolute`, `fixed`, `sticky`) or flex/grid children.

25. **[Medium | Rare] What is the difference between `overflow: hidden`, `overflow: scroll`, and `overflow: auto`?**
    - **A:** `hidden` clips overflowing content; `scroll` always shows scrollbars; `auto` shows scrollbars only when content actually overflows.

26. **[Easy | Common] What is the difference between `textContent` and `innerHTML`?**
    - **A:** `textContent` inserts/reads plain text safely without parsing HTML tags; `innerHTML` parses and renders HTML tags inside the string.

27. **[Medium | Common] What is the difference between `push()`/`pop()` and `shift()`/`unshift()` in JavaScript arrays?**
    - **A:** `push`/`pop` add or remove elements at the **end** of an array; `unshift`/`shift` add or remove elements at the **beginning** of an array.
