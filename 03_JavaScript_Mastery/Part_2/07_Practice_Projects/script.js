// ============================================================================
// 07 — Practice Projects: Real-Time Search Filter & Call Reminder Notes
// ============================================================================

// --- Project 1: Real-Time User Search Filter ---
const users = [
  { name: "Aarav Mehta", role: "Frontend Developer" },
  { name: "Priya Nair", role: "UI/UX Designer" },
  { name: "Rohan Verma", role: "Backend Engineer" },
  { name: "Sneha Kapoor", role: "Full-Stack Developer" },
  { name: "Kabir Malhotra", role: "DevOps Engineer" }
];

const searchInput = document.querySelector("#search-input");
const userGrid = document.querySelector("#user-grid");

function renderUsers(list) {
  userGrid.innerHTML = "";
  if (list.length === 0) {
    userGrid.innerHTML = "<p>No matching users found.</p>";
    return;
  }

  list.forEach((user) => {
    const card = document.createElement("div");
    card.className = "user-card";
    card.innerHTML = `<h3>${user.name}</h3><small>${user.role}</small>`;
    userGrid.append(card);
  });
}

renderUsers(users);

searchInput.addEventListener("input", (e) => {
  const query = e.target.value.trim().toLowerCase();
  const filtered = users.filter(
    (u) => u.name.toLowerCase().includes(query) || u.role.toLowerCase().includes(query)
  );
  renderUsers(filtered);
});

// --- Project 2: Call Reminder Notes App (localStorage) ---
const reminderForm = document.querySelector("#reminder-form");
const reminderName = document.querySelector("#reminder-name");
const reminderPurpose = document.querySelector("#reminder-purpose");
const reminderList = document.querySelector("#reminder-list");

let reminders = JSON.parse(localStorage.getItem("callReminders")) || [];

function saveAndRenderReminders() {
  localStorage.setItem("callReminders", JSON.stringify(reminders));
  reminderList.innerHTML = "";

  reminders.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span><strong>${item.name}</strong> — ${item.purpose}</span>
      <button class="delete-btn" data-index="${index}">Done</button>
    `;
    reminderList.append(li);
  });
}

reminderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  reminders.push({
    name: reminderName.value.trim(),
    purpose: reminderPurpose.value.trim()
  });
  reminderForm.reset();
  saveAndRenderReminders();
});

// Event delegation for removing completed reminders
reminderList.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const idx = Number(e.target.dataset.index);
    reminders.splice(idx, 1);
    saveAndRenderReminders();
  }
});

saveAndRenderReminders();
