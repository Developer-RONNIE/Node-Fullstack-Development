// ============================================================================
// 02 — Scope, Execution Context & Closures
// ============================================================================

// 1. Lexical Scoping
// A function looks up variables based on WHERE it was defined, not where it is called.
const globalVal = "Global";

function outer() {
  const outerVal = "Outer";
  function inner() {
    console.log("Lexical lookup:", outerVal, "|", globalVal);
  }
  return inner;
}

const innerFn = outer();
innerFn(); // Still remembers `outerVal` because of its Closure!

// 2. Real-World Closure Project: Reusable Toaster Notification Factory
function createToaster(config) {
  const container = document.querySelector("#toast-container");

  // Returned function closes over `config` and `container`
  return function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.style.borderLeftColor = config.accentColor || "#38bdf8";
    toast.textContent = message;

    container.append(toast);

    setTimeout(() => {
      toast.remove();
    }, (config.durationSeconds || 3) * 1000);
  };
}

const successToast = createToaster({ durationSeconds: 3, accentColor: "#4ade80" });
const infoToast = createToaster({ durationSeconds: 2, accentColor: "#38bdf8" });

document.querySelector("#success-toast-btn").addEventListener("click", () => {
  successToast("Operation completed successfully!");
});

document.querySelector("#info-toast-btn").addEventListener("click", () => {
  infoToast("New notification received.");
});
