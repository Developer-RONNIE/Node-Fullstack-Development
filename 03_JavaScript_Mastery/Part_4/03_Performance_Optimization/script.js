// ============================================================================
// 03 — Performance Optimization (Debounce, Throttle, Lazy Load, Code Split, Fragment)
// ============================================================================

// 1. Debounce Utility
function debounce(fn, delay = 500) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), delay);
  };
}

const debounceInput = document.querySelector("#debounce-input");
const debounceStatus = document.querySelector("#debounce-status");

debounceInput.addEventListener(
  "input",
  debounce((e) => {
    debounceStatus.textContent = `API searched for: "${e.target.value}"`;
  }, 500)
);

// 2. Throttle Utility (runs at most once per `limit` ms)
function throttle(fn, limit = 1000) {
  let lastRun = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastRun >= limit) {
      lastRun = now;
      fn.apply(this, args);
    }
  };
}

window.addEventListener(
  "mousemove",
  throttle(() => {
    console.log("Throttled mousemove tick");
  }, 1500)
);

// 3. Code Splitting with Dynamic `import()`
// Note: Requires serving via Live Server (http://) for ES module imports.
const loadHeavyBtn = document.querySelector("#load-heavy-btn");
const moduleStatus = document.querySelector("#module-status");

loadHeavyBtn.addEventListener("click", async () => {
  const module = await import("./heavyModule.js");
  moduleStatus.textContent = module.runHeavyFeature();
});

// 4. Avoiding Reflows with `document.createDocumentFragment()`
const renderListBtn = document.querySelector("#render-list-btn");
const fastList = document.querySelector("#fast-list");

renderListBtn.addEventListener("click", () => {
  const fragment = document.createDocumentFragment();
  for (let i = 1; i <= 50; i++) {
    const li = document.createElement("li");
    li.textContent = `Item #${i}`;
    fragment.append(li);
  }
  fastList.innerHTML = "";
  fastList.append(fragment); // Triggers only ONE DOM reflow!
});

// 5. Lazy Loading Images with IntersectionObserver
const lazyImages = document.querySelectorAll(".lazy-img");
const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add("loaded");
        obs.unobserve(img);
      }
    });
  },
  { threshold: 0.1 }
);

lazyImages.forEach((img) => observer.observe(img));
