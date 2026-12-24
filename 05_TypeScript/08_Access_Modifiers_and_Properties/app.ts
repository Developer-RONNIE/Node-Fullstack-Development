// ============================================================================
// 08 — Access Modifiers (public, private, protected), readonly & Optional Props
// ============================================================================

class Bottle {
  constructor(
    public readonly id: string,   // Cannot be reassigned after initialization
    private secretFormula: string, // Accessible ONLY inside `Bottle`
    protected material: string,    // Accessible inside `Bottle` AND subclasses
    public label?: string          // Optional property (?)
  ) {}

  revealFormula(): string {
    return this.secretFormula;
  }
}

class MetalBottle extends Bottle {
  constructor(id: string, secretFormula: string, material: string) {
    super(id, secretFormula, material);
  }

  getMaterial(): string {
    // Allowed: `protected` is accessible in subclasses
    return this.material;
    // return this.secretFormula; // Error: `private` is NOT accessible in subclasses
  }
}

const mb = new MetalBottle("B-101", "Alloy-X", "Stainless Steel");
console.log("ID:", mb.id);
console.log("Material (via subclass):", mb.getMaterial());
console.log("Formula (via public method):", mb.revealFormula());

// mb.id = "B-999"; // Error: Cannot assign to 'id' because it is a read-only property
