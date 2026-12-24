// ============================================================================
// 05 — Type Inference & Type Annotations
// ============================================================================

// 1. Type Inference: TypeScript automatically infers the type from the initial value.
let inferredNumber = 12;     // Inferred as `number`
let inferredText = "Hello";  // Inferred as `string`
// inferredNumber = "abc";   // Error: Type 'string' is not assignable to type 'number'

// 2. Type Annotations: Explicitly declaring the expected type using `: Type`
let explicitCount: number;
explicitCount = 50;

// Union Type Annotation (accepts multiple specified types)
let flexibleValue: number | string | boolean;
flexibleValue = 12;
flexibleValue = "TypeScript";
flexibleValue = true;

// 3. Function Parameter & Return Type Annotations
function multiply(a: number, b: number): number {
  return a * b;
}

console.log("inferredNumber:", inferredNumber, "| inferredText:", inferredText);
console.log("explicitCount:", explicitCount, "| flexibleValue:", flexibleValue);
console.log("multiply(4, 5):", multiply(4, 5));
