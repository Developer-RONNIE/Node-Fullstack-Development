// ============================================================================
// 05 — Timers & Intervals (setTimeout, setInterval, clearInterval)
// ============================================================================

const delayBtn = document.querySelector("#delay-btn");
const delayMsg = document.querySelector("#delay-msg");

let timeoutId = null;

delayBtn.addEventListener("click", () => {
  delayMsg.textContent = "Scheduled! Please wait 2 seconds...";
  // Clear any pending timer before starting a new one
  clearTimeout(timeoutId);

  timeoutId = setTimeout(() => {
    delayMsg.textContent = "2 seconds elapsed! (setTimeout executed)";
  }, 2000);
});

// Download Progress Bar using setInterval + clearInterval
const downloadBtn = document.querySelector("#download-btn");
const progressFill = document.querySelector("#progress-fill");
const progressLabel = document.querySelector("#progress-label");

let intervalId = null;

downloadBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  let percent = 0;
  progressFill.style.width = "0%";
  progressLabel.textContent = "0%";

  intervalId = setInterval(() => {
    percent += 2;
    progressFill.style.width = `${percent}%`;
    progressLabel.textContent = `${percent}%`;

    if (percent >= 100) {
      clearInterval(intervalId);
      progressLabel.textContent = "100% — Download Complete!";
    }
  }, 50);
});
