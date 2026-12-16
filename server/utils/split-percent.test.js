import { test } from "node:test";
import assert from "node:assert/strict";
import { splitByPercent } from "./split.js";

test("50 / 30 / 20 of 100.01 shekels: the extra agora goes to the biggest rounding loss", () => {
  const shares = splitByPercent(10001, [
    { memberId: 1, percent: 50 },
    { memberId: 2, percent: 30 },
    { memberId: 3, percent: 20 },
  ]);

  assert.deepEqual(shares, [
    { memberId: 1, amount: 5001 },
    { memberId: 2, amount: 3000 },
    { memberId: 3, amount: 2000 },
  ]);
});

test("33.33 / 33.33 / 33.34 of 1 shekel: 33, 33, 34", () => {
  const shares = splitByPercent(100, [
    { memberId: 1, percent: 33.33 },
    { memberId: 2, percent: 33.33 },
    { memberId: 3, percent: 33.34 },
  ]);

  assert.deepEqual(shares.map((share) => share.amount), [33, 33, 34]);
});

test("the shares always add up to the total", () => {
  const shares = splitByPercent(9999, [
    { memberId: 4, percent: 12.5 },
    { memberId: 2, percent: 37.25 },
    { memberId: 7, percent: 50.25 },
  ]);
  const sum = shares.reduce((total, share) => total + share.amount, 0);

  assert.equal(sum, 9999);
});

test("a roommate with 0% pays nothing", () => {
  const shares = splitByPercent(5000, [
    { memberId: 1, percent: 100 },
    { memberId: 2, percent: 0 },
  ]);

  assert.deepEqual(shares, [
    { memberId: 1, amount: 5000 },
    { memberId: 2, amount: 0 },
  ]);
});

// Test case 5 from the spec: 50 + 30 + 15 = 95
test("case 5: percentages that don't add up to 100 are rejected", () => {
  assert.throws(
    () => splitByPercent(10000, [
      { memberId: 1, percent: 50 },
      { memberId: 2, percent: 30 },
      { memberId: 3, percent: 15 },
    ]),
    /add up to 100/,
  );
});
