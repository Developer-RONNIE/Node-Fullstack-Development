// ============================================================================
// 13 — Type Assertions, Type Casting & Non-Null Assertion (`!`)
// ============================================================================

// 1. Type Assertion (`as Type` or `<Type>value`)
// Tells TypeScript: "I know the exact type of this value better than you do."
let rawInput: unknown = "TypeScript";
let strLength = (rawInput as string).length;
console.log("Asserted string length:", strLength);

// Angle-bracket syntax (avoid in `.tsx` files because it clashes with JSX)
let numericUnknown: unknown = 123.456;
let fixedNum = (<number>numericUnknown).toFixed(2);
console.log("Angle-bracket assertion:", fixedNum);

// 2. Type Casting (Actually converting a runtime value to another type)
let numericValue = Number("42");
console.log("Cast number:", numericValue, "| typeof:", typeof numericValue);

// 3. Non-Null Assertion Operator (`!`)
// Guarantees to TypeScript that the value is NOT null or undefined.
let maybeName: string | null | undefined = "Alex";
console.log("Non-null asserted uppercase:", maybeName!.toUpperCase());
