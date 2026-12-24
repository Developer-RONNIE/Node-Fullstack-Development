// ============================================================================
// 04 — Enums & Special Types (any, unknown, void, null, undefined, never)
// ============================================================================

// 1. Enums (Enumerations): Named constants in key-value style
enum UserRoles {
  ADMIN = "admin",
  GUEST = "guest",
  SUPER_ADMIN = "super_admin"
}

enum StatusCodes {
  OK = 200,
  NOT_FOUND = 404,
  SERVER_ERROR = 500
}

console.log("Role:", UserRoles.SUPER_ADMIN, "| Status:", StatusCodes.NOT_FOUND);

// 2. `any` vs `unknown`
// - `any`: Disables all TypeScript type checking (avoid using it!).
let looseValue: any = 12;
looseValue = "hello";
// looseValue.toUpperCase(); // No compile error, even if looseValue were a number!

// - `unknown`: Safer alternative to `any`. Accepts any value, but REQUIRES
//   a type check (type narrowing) before calling type-specific methods.
let safeValue: unknown = "TypeScript";
if (typeof safeValue === "string") {
  console.log("Safe uppercase:", safeValue.toUpperCase());
}

// 3. `void` (Functions that return nothing)
function logMessage(msg: string): void {
  console.log("Log:", msg);
}
logMessage("Void function executed");

// 4. `null` and `undefined`
let emptyResult: string | null = null;
emptyResult = "Found user";
let notInitialized: undefined = undefined;
console.log("emptyResult:", emptyResult, "| notInitialized:", notInitialized);

// 5. `never` (Functions that NEVER finish or always throw an error)
function throwFatalError(message: string): never {
  throw new Error(message);
}
// throwFatalError("Critical failure");
