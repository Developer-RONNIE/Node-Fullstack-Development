// ============================================================================
// 11 — Generics (Generic Functions, Generic Interfaces & Generic Classes)
// ============================================================================

// 1. Generic Function (`<T>` acts as a type placeholder resolved at call time)
function logValue<T>(val: T): T {
  console.log("Logged:", val);
  return val;
}

logValue<string>("Hello Generics");
logValue(42); // TypeScript infers <number> automatically!

// Returning a literal as T requires `as T`
function pickFirst<T>(a: T, b: T): T {
  return a;
}
console.log("pickFirst:", pickFirst<string>("Alpha", "Beta"));

// 2. Generic Interface
interface ApiResponse<T> {
  status: number;
  data: T;
}

const userResponse: ApiResponse<{ name: string; age: number }> = {
  status: 200,
  data: { name: "Alex", age: 24 }
};
console.log("Generic Interface response:", userResponse);

// 3. Generic Class
class Box<T> {
  constructor(public content: T) {}
}

const textBox = new Box<string>("Gift");
const numberBox = new Box<number>(100);
console.log("Generic Boxes:", textBox.content, numberBox.content);
