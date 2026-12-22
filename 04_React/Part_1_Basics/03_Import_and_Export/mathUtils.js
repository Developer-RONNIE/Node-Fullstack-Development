// Named Exports: a file can have multiple named exports.
export const APP_NAME = "React Mastery";
export const add = (a, b) => a + b;
export const multiply = (a, b) => a * b;

// Default Export: a file can have AT MOST ONE default export.
const greetUser = (name) => `Hello, ${name}! Welcome to ${APP_NAME}.`;
export default greetUser;
