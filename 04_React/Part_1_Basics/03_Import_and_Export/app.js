// Default import (can be named anything) + Named imports (must match exact names inside {})
import greetUser, { APP_NAME, add, multiply } from "./mathUtils.js";

console.log(greetUser("Learner"));
console.log("App:", APP_NAME);
console.log("add(4, 6):", add(4, 6));
console.log("multiply(3, 5):", multiply(3, 5));
