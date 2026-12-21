// ============================================================================
// 02 — The DOM (Selecting, Content, Attributes, Dynamic Elements, Classes)
// ============================================================================

// 1. Selecting Elements
const heading = document.getElementById("main-heading");
const subtitle = document.querySelector(".subtitle");
const link = document.querySelector("#docs-link");
const itemList = document.querySelector("#item-list");
const toggleBtn = document.querySelector("#toggle-theme-btn");
const addItemBtn = document.querySelector("#add-item-btn");

// 2. Updating Content (`textContent` vs `innerText` vs `innerHTML`)
heading.textContent = "DOM Manipulation in Action";
// `innerHTML` parses HTML tags inside the string:
subtitle.innerHTML = "Updated via <strong>innerHTML</strong>. Check <code>script.js</code> for details.";

// 3. Attribute Manipulation (`getAttribute`, `setAttribute`)
console.log("Original href:", link.getAttribute("href"));
link.setAttribute("href", "https://developer.mozilla.org");
link.textContent = "MDN Web Docs (Updated via setAttribute)";

// 4. Class Manipulation (`classList.add`, `remove`, `toggle`)
toggleBtn.addEventListener("click", () => {
  heading.classList.toggle("highlight");
});

// 5. Creating & Appending New Elements (`createElement`, `append`)
let counter = 3;
addItemBtn.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = `Dynamic Item ${counter++} (click to remove)`;

  // Clicking a dynamically created item removes it from the DOM
  li.addEventListener("click", () => li.remove());

  itemList.append(li);
});
