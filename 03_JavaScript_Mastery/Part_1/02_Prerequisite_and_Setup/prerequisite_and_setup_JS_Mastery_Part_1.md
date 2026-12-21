# 02 — Prerequisite and Setup (JavaScript Mastery Part 1)

- **Summary:** Setting up an HTML + JS project in VS Code, the history of JavaScript (Mocha -> JavaScript, ECMAScript, ES5 vs ES6), and the difference between ordinary words and reserved keywords.

---

## 1. Project Setup in VS Code
To run JavaScript in the browser:
1. Create a project folder and open it in **VS Code**.
2. Create an `index.html` file and generate the HTML boilerplate (`!` + `Enter`).
3. Create a `script.js` file in the same folder.
4. Link `script.js` inside `index.html` right before the closing `</body>` tag (or with `defer` in `<head>`):
   ```html
   <script src="script.js"></script>
   ```
5. Right-click `index.html` -> **Open with Live Server**, then open **Browser DevTools (`F12` -> Console)** to view JavaScript output.

---

## 2. Brief History of JavaScript
- **1995 (Netscape):** Created by **Brendan Eich** at Netscape in roughly 10–15 days to add interactivity and logic to static HTML/CSS web pages.
- **Mocha -> LiveScript -> JavaScript:** Originally named **Mocha**, later renamed **JavaScript** to ride the popularity of Java at the time.
  - **Important:** JavaScript and Java are completely different languages with no direct relationship.
- **ECMAScript (ES):** Because different browsers began creating incompatible scripting languages, the industry standardized JavaScript under **ECMA International** as **ECMAScript**.
- **ES5 vs ES6 (ES2015):**
  - **ES5 (Old JS):** Included `var` and had several design quirks/loopholes.
  - **ES6 (Modern JS):** A major update that fixed many of those issues and introduced `let`, `const`, arrow functions, classes, template literals, destructuring, and modules.

---

## 3. Words vs Keywords
- **Words (Identifiers):** Ordinary names you choose for variables or functions (e.g., `userName`, `age`, `score`).
- **Keywords (Reserved Words):** Special words built into JavaScript that have a predefined meaning and action (e.g., `var`, `let`, `const`, `for`, `if`, `return`, `function`).
- **Rule:** You cannot use a reserved keyword as a variable name because JavaScript already reserves it for a specific instruction.
