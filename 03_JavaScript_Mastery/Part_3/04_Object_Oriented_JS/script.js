// ============================================================================
// 04 — Object-Oriented JavaScript (Constructor, Prototype, Class, Inheritance)
// ============================================================================

// 1. Constructor Function & Prototype
function CreatePencil(name, price, color) {
  this.name = name;
  this.price = price;
  this.color = color;
}

// Shared method attached to prototype (stored ONCE in memory, shared by all instances)
CreatePencil.prototype.write = function (text) {
  console.log(`[${this.name} - ${this.color}] writes: ${text}`);
};

const pencil1 = new CreatePencil("Nataraj", 10, "Black");
const pencil2 = new CreatePencil("Doms", 15, "Blue");
pencil1.write("Hello OOP");
pencil2.write("Shared prototype method");

// 2. ES6 Classes (`class`, `constructor`, `extends`, `super`)
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.role = "user";
  }

  describe() {
    return `${this.name} (${this.role})`;
  }
}

class Admin extends User {
  constructor(name, email) {
    super(name, email); // Calls parent User constructor
    this.role = "admin";
  }

  removeAccount(targetName) {
    return `Admin ${this.name} removed ${targetName}`;
  }
}

const u1 = new User("Rohan", "rohan@example.com");
const a1 = new Admin("Sneha", "sneha@example.com");
console.log(u1.describe());
console.log(a1.describe());
console.log(a1.removeAccount("Guest"));

// 3. Prototypal Inheritance via `Object.create()`
// Directly inherit properties/methods from another object without classes.
const baseCoffee = {
  sugar: false,
  drink() {
    console.log("Drinking coffee | sugar:", this.sugar);
  }
};

const darkCoffee = Object.create(baseCoffee);
darkCoffee.flavor = "Espresso";
darkCoffee.drink(); // Inherited from baseCoffee
