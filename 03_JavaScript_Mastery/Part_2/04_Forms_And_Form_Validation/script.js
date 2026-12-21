// ============================================================================
// 04 — Forms & Form Validation (preventDefault, Regex Validation)
// ============================================================================

const form = document.querySelector("#signup-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const emailError = document.querySelector("#email-error");
const passwordError = document.querySelector("#password-error");
const formStatus = document.querySelector("#form-status");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// At least 8 characters, 1 uppercase letter, and 1 digit
const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

form.addEventListener("submit", (e) => {
  // Prevents the browser from reloading the page on submit
  e.preventDefault();

  let isValid = true;
  emailError.textContent = "";
  passwordError.textContent = "";
  formStatus.textContent = "";

  const emailValue = emailInput.value.trim();
  const passwordValue = passwordInput.value;

  if (!emailRegex.test(emailValue)) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (!passwordRegex.test(passwordValue)) {
    passwordError.textContent = "Password must be 8+ chars with at least 1 uppercase letter and 1 number.";
    isValid = false;
  }

  if (isValid) {
    formStatus.textContent = "Validation passed! Form is ready to submit.";
    form.reset();
  }
});
