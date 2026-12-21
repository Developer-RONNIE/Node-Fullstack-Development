// ============================================================================
// 06 — Control Flow (if-else, switch-case, Early Return Pattern)
// ============================================================================

// 1. if / else if / else
let temperature = 28;
if (temperature > 35) {
  console.log("Very hot");
} else if (temperature >= 20) {
  console.log("Pleasant weather");
} else {
  console.log("Cold");
}

// ============================================================================
// 2. Early Return Pattern (Clean Code Practice)
// ============================================================================
// Instead of deeply nested `if-else` blocks, return early as soon as a condition matches.
function getGrade(score) {
  if (score < 0 || score > 100) return "Invalid marks";
  if (score >= 90) return "A+";
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  if (score >= 33) return "D";
  return "Fail";
}

console.log("Grade for 54:", getGrade(54)); // "D"
console.log("Grade for 95:", getGrade(95)); // "A+"

// ============================================================================
// 3. Practice Project: Rock-Paper-Scissors Logic
// ============================================================================
function rockPaperScissors(user, computer) {
  if (user === computer) return "Draw";

  if (
    (user === "rock" && computer === "scissors") ||
    (user === "scissors" && computer === "paper") ||
    (user === "paper" && computer === "rock")
  ) {
    return "User wins";
  }

  return "Computer wins";
}

console.log("RPS (rock vs scissors):", rockPaperScissors("rock", "scissors"));
console.log("RPS (rock vs paper):", rockPaperScissors("rock", "paper"));

// ============================================================================
// 4. Common Confusion: Fall-Through in switch-case
// ============================================================================
// Always include `break;` at the end of each `case` unless fall-through is intentional.
let dayNumber = 2;
switch (dayNumber) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break; // Without this break, case 3 would also run!
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Other day");
}
