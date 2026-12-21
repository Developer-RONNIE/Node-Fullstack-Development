// ============================================================================
// 03 — Events & Event Handling (Listeners, Bubbling, Capturing, Delegation)
// ============================================================================

// 1. `input` and `keydown` Events
const liveInput = document.querySelector("#live-input");
const inputPreview = document.querySelector("#input-preview");
const keyPreview = document.querySelector("#key-preview");

liveInput.addEventListener("input", (e) => {
  inputPreview.textContent = `Typed text: ${e.target.value || "none"}`;
});

window.addEventListener("keydown", (e) => {
  keyPreview.textContent = `Last key pressed: ${e.key}`;
});

// 2. Event Bubbling
// Clicking #inner-box fires its handler first, then bubbles up to #outer-box.
const outerBox = document.querySelector("#outer-box");
const innerBox = document.querySelector("#inner-box");
const bubbleLog = document.querySelector("#bubble-log");

outerBox.addEventListener("click", () => {
  bubbleLog.textContent += " -> Outer Box fired (bubbled)";
});

innerBox.addEventListener("click", () => {
  bubbleLog.textContent = "Inner Box fired";
  // Uncomment the line below to stop bubbling to Outer Box:
  // event.stopPropagation();
});

// 3. Event Delegation
// Attach ONE listener to the parent <ul> instead of each <li>.
const taskList = document.querySelector("#task-list");
taskList.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("done");
  }
});
