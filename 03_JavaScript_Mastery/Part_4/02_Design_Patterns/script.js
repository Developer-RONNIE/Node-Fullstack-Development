// ============================================================================
// 02 — Design Patterns (Module, Revealing Module, Factory, Observer)
// ============================================================================

// 1. Module Pattern (IIFE) & Revealing Module Pattern
// Private state (`balance`) cannot be tampered with from outside.
const BankAccount = (function () {
  let balance = 1000; // Private variable

  function checkBalance() {
    console.log("Current balance:", balance);
  }

  function deposit(amount) {
    if (amount > 0) balance += amount;
    console.log(`Deposited ${amount}. New balance: ${balance}`);
  }

  // Revealing Module: explicitly expose only the public API
  return {
    getBalance: checkBalance,
    deposit
  };
})();

BankAccount.getBalance();
BankAccount.deposit(500);

// 2. Factory Function Pattern
// Creates independent instances without `new` or `class`.
function createProduct(name, price) {
  let stock = 10;
  return {
    name,
    price,
    buy(qty) {
      if (qty <= stock) {
        stock -= qty;
        console.log(`Bought ${qty}x ${name}. Remaining stock: ${stock}`);
      } else {
        console.log(`Insufficient stock for ${name}`);
      }
    }
  };
}

const laptop = createProduct("Laptop", 75000);
laptop.buy(2);

// 3. Observer Pattern (Publish / Subscribe)
class YouTubeChannel {
  constructor(channelName) {
    this.channelName = channelName;
    this.subscribers = [];
  }

  subscribe(user) {
    this.subscribers.push(user);
    user.update(`Subscribed to ${this.channelName}`);
  }

  unsubscribe(user) {
    this.subscribers = this.subscribers.filter((sub) => sub !== user);
  }

  notify(message) {
    this.subscribers.forEach((sub) => sub.update(`[${this.channelName}] ${message}`));
  }
}

class Subscriber {
  constructor(name) {
    this.name = name;
  }
  update(msg) {
    console.log(`${this.name} received -> ${msg}`);
  }
}

const techChannel = new YouTubeChannel("Dev Academy");
const user1 = new Subscriber("Aarav");
const user2 = new Subscriber("Priya");

techChannel.subscribe(user1);
techChannel.subscribe(user2);
techChannel.notify("New JavaScript Architecture video uploaded!");
