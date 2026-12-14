import { test } from "node:test";
import assert from "node:assert/strict";
import { settleGreedy } from "./settle.js";

// Test case 1 from the spec: Dani 1, Khalil 2, Shira 3, Omer 4
test("case 1: 3 transfers, largest debtor pays largest creditor", () => {
    const balances = { 1: 34000, 2: 4000, 3: -12000, 4: -26000 };

    assert.deepEqual(settleGreedy(balances), [
        { from: 4, to: 1, amount: 26000 },
        { from: 3, to: 1, amount: 8000 },
        { from: 3, to: 2, amount: 4000 },
    ]);
});

// Test case 2 from the spec: Noa 1, Dani 2, Maya 3, Shira 4, Omer 5
test("case 2: greedy alone needs 4 transfers (the optimum is 3)", () => {
    const balances = { 1: 5000, 2: 7000, 3: 9000, 4: -9000, 5: -12000 };

    assert.equal(settleGreedy(balances).length, 4);
});

// Test case 3 from the spec
test("case 3: everyone is balanced, no transfers", () => {
    assert.deepEqual(settleGreedy({ 1: 0, 2: 0, 3: 0 }), []);
});