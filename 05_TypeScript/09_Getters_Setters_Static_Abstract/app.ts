// ============================================================================
// 09 — Getters & Setters, Static Members & Abstract Classes
// ============================================================================

// 1. Getters & Setters (Accessed like properties, not method calls)
class UserProfile {
  constructor(private _name: string, public age: number) {}

  get name(): string {
    return this._name;
  }

  set name(newName: string) {
    if (newName.trim().length < 2) {
      throw new Error("Name must be at least 2 characters.");
    }
    this._name = newName;
  }
}

const user = new UserProfile("Aarav", 25);
console.log("Getter user.name:", user.name);
user.name = "Aarav Sharma"; // Uses setter
console.log("Updated user.name:", user.name);

// 2. Static Members (Accessible directly on the class without `new`)
class MathHelper {
  static version = 1.0;

  static getRandom(): number {
    return Math.random();
  }
}

console.log("Static version:", MathHelper.version);
console.log("Static random:", MathHelper.getRandom());

// 3. Abstract Classes (Base blueprint — cannot be instantiated directly with `new`)
abstract class Payment {
  constructor(protected amount: number) {}

  isValidAmount(): boolean {
    return this.amount > 0;
  }

  // Subclasses MUST implement abstract methods
  abstract processPayment(): void;
}

class UpiPayment extends Payment {
  constructor(amount: number, private upiId: string) {
    super(amount);
  }

  processPayment(): void {
    if (this.isValidAmount()) {
      console.log(`Processed UPI payment of ${this.amount} to ${this.upiId}`);
    }
  }
}

// const p = new Payment(100); // Error: Cannot create an instance of an abstract class
const upi = new UpiPayment(500, "alex@upi");
upi.processPayment();
