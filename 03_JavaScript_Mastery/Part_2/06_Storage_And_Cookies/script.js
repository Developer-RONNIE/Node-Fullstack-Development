// ============================================================================
// 06 — localStorage, sessionStorage & Cookies
// ============================================================================

const themeBtn = document.querySelector("#theme-btn");
const saveSessionBtn = document.querySelector("#save-session-btn");
const setCookieBtn = document.querySelector("#set-cookie-btn");
const output = document.querySelector("#storage-output");

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
}

function renderStatus() {
  output.textContent = JSON.stringify(
    {
      localStorageTheme: localStorage.getItem("theme") || "dark",
      sessionStorageNote: sessionStorage.getItem("sessionNote") || "(none)",
      cookies: document.cookie || "(none)"
    },
    null,
    2
  );
}

// 1. Restore saved theme on page load
const savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme);
renderStatus();

// 2. Toggle and persist theme in localStorage
themeBtn.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("light") ? "dark" : "light";
  localStorage.setItem("theme", nextTheme);
  applyTheme(nextTheme);
  renderStatus();
});

// 3. Save temporary data in sessionStorage (cleared when tab closes)
saveSessionBtn.addEventListener("click", () => {
  sessionStorage.setItem("sessionNote", "Active tab session saved!");
  renderStatus();
});

// 4. Set a cookie (note: cookies may require Live Server http:// instead of file://)
setCookieBtn.addEventListener("click", () => {
  document.cookie = "learner=active; max-age=3600; path=/";
  renderStatus();
});
