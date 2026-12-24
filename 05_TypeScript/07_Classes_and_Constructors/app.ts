// ============================================================================
// 07 — Classes, Constructors, `this` Keyword & Parameter Properties
// ============================================================================

// 1. Standard Class & Constructor
class Device {
  name: string;
  price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }

  describe(): void {
    // `this` refers to the current class instance
    console.log(`Device: ${this.name} ($${this.price})`);
  }
}

const d1 = new Device("Monitor", 250);
d1.describe();

// 2. Parameter Properties (Shorthand in TypeScript)
// Adding `public` directly in constructor parameters automatically declares
// and initializes the class properties in one line!
class BottleMaker {
  constructor(
    public brand: string,
    public price: number,
    public material: string = "Steel" // Default value
  ) {}
}

const b1 = new BottleMaker("Milton", 1200, "Metal");
const b2 = new BottleMaker("Cello", 200);
console.log("Bottle 1:", b1);
console.log("Bottle 2:", b2);
