// ============================================================================
// 05 — Callbacks, Promises & Async/Await
// ============================================================================

// 1. Synchronous vs Asynchronous Behavior
console.log("1. Sync start");
setTimeout(() => console.log("3. Async timer finished"), 500);
console.log("2. Sync end (runs before timer)");

// 2. Callback Pattern (and why nesting leads to Callback Hell)
function fetchUserCallback(id, callback) {
  setTimeout(() => {
    callback({ id, username: "alex_dev" });
  }, 400);
}

fetchUserCallback(1, (user) => {
  console.log("Callback user:", user);
});

// 3. Promises (`pending` -> `fulfilled` or `rejected`)
function checkServerStatus(isOnline) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isOnline) {
        resolve("Server is healthy (200 OK)");
      } else {
        reject("Server unreachable (503)");
      }
    }, 600);
  });
}

checkServerStatus(true)
  .then((msg) => console.log("Promise .then:", msg))
  .catch((err) => console.error("Promise .catch:", err));

// 4. `async` / `await` with `try` / `catch` (Cleanest Modern Pattern)
async function runAsyncFlow() {
  try {
    const status = await checkServerStatus(true);
    console.log("Async/Await result:", status);
  } catch (error) {
    console.error("Async/Await caught error:", error);
  }
}

runAsyncFlow();
