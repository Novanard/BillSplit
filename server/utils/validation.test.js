import { test } from "node:test";
import assert from "node:assert/strict";
import { validateRegister, validateLogin } from "./validation.js";

const valid = { name: "Khalil", email: "khalil@example.com", password: "password123" };

test("valid registration has no errors", () => {
  assert.deepEqual(validateRegister(valid), []);
});

test("password needs at least 8 characters and a number", () => {
  assert.equal(validateRegister({ ...valid, password: "short1" }).length, 1);
  assert.equal(validateRegister({ ...valid, password: "nonumbers" }).length, 1);
});

test("bad email and missing name are reported together", () => {
  const errors = validateRegister({ name: "", email: "not-an-email", password: "password123" });
  assert.equal(errors.length, 2);
});

test("login needs an email and a password", () => {
  assert.deepEqual(validateLogin({ email: "dani@example.com", password: "x" }), []);
  assert.equal(validateLogin({}).length, 2);
});
