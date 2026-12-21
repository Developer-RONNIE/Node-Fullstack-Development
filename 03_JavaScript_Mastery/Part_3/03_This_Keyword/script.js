// ============================================================================
// 03 — The `this` Keyword (Method, Arrow vs Regular, call, apply, bind)
// ============================================================================

// 1. `this` in Object Methods vs Arrow Functions
const developer = {
  name: "Alex",
  sayHiRegular() {
    console.log("Regular method `this.name`:", this.name); // "Alex"
  },
  sayHiArrow: () => {
    // Arrow function inherits `this` from outer/global scope, NOT `developer`!
    console.log("Arrow method `this.name`:", this.name); // undefined
  }
};

developer.sayHiRegular();
developer.sayHiArrow();

// 2. Explicit Binding: call, apply, bind
function describe(city, stack) {
  console.log(`${this.name} works from ${city} using ${stack}`);
}

const person = { name: "Priya" };
describe.call(person, "Bengaluru", "MERN");
describe.apply(person, ["Bengaluru", "MERN"]);
const boundDescribe = describe.bind(person, "Bengaluru", "MERN");
boundDescribe();

// 3. Practice Project: User Manager using `bind(this)`
const userManager = {
  users: [],
  form: document.querySelector("#user-form"),
  nameInput: document.querySelector("#username"),
  roleInput: document.querySelector("#role"),
  listEl: document.querySelector("#users-list"),

  init() {
    // `bind(this)` ensures `this` inside `handleSubmit` refers to `userManager`,
    // NOT the <form> DOM element!
    this.form.addEventListener("submit", this.handleSubmit.bind(this));
  },

  handleSubmit(e) {
    e.preventDefault();
    this.users.push({
      name: this.nameInput.value.trim(),
      role: this.roleInput.value.trim()
    });
    this.form.reset();
    this.render();
  },

  removeUser(index) {
    this.users.splice(index, 1);
    this.render();
  },

  render() {
    this.listEl.innerHTML = "";
    this.users.forEach((user, idx) => {
      const div = document.createElement("div");
      div.className = "user-item";
      div.innerHTML = `<span><strong>${user.name}</strong> — ${user.role}</span>`;

      const btn = document.createElement("button");
      btn.className = "remove-btn";
      btn.textContent = "Remove";
      btn.addEventListener("click", () => this.removeUser(idx));

      div.append(btn);
      this.listEl.append(div);
    });
  }
};

userManager.init();
