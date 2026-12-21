// ============================================================================
// 06 — Fetch API & HTTP Basics (GET, JSON Parsing, Error Handling)
// ============================================================================

const cardsGrid = document.querySelector("#cards-grid");
const statusText = document.querySelector("#status-text");
const refreshBtn = document.querySelector("#refresh-btn");

function renderCards(users) {
  cardsGrid.innerHTML = "";
  users.forEach((user) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${user.picture.large}" alt="${user.name.first}" />
      <h3>${user.name.first} ${user.name.last}</h3>
      <small>${user.email}</small>
    `;
    cardsGrid.append(card);
  });
}

async function fetchUsers() {
  statusText.textContent = "Fetching users from API...";
  try {
    const response = await fetch("https://randomuser.me/api/?results=3");
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    const data = await response.json();
    statusText.textContent = "Loaded live data via Fetch API:";
    renderCards(data.results);
  } catch (error) {
    statusText.textContent = `Could not reach API (${error.message}). Showing fallback sample.`;
    renderCards([
      {
        name: { first: "Sample", last: "User" },
        email: "sample@example.com",
        picture: { large: "https://via.placeholder.com/72" }
      }
    ]);
  }
}

refreshBtn.addEventListener("click", fetchUsers);
fetchUsers();

// Reference: Example of sending JSON with a POST request
async function createPostExample(payload) {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return res.json();
}
