const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email) {
  return typeof email === "string" && email.length <= 120 && EMAIL_PATTERN.test(email.trim());
}

// Each function returns a list of error messages; an empty list means the input is valid.
export function validateRegister({ name, email, password }) {
  const errors = [];

  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 80) {
    errors.push("Name must be 2-80 characters");
  }
  if (!isValidEmail(email)) {
    errors.push("Email is not valid");
  }
  if (typeof password !== "string" || password.length < 8 || !/\d/.test(password)) {
    errors.push("Password must be at least 8 characters and include a number");
  }

  return errors;
}

export function validateLogin({ email, password }) {
  const errors = [];

  if (!isValidEmail(email)) {
    errors.push("Email is not valid");
  }
  if (typeof password !== "string" || password.length === 0) {
    errors.push("Password is required");
  }

  return errors;
}
