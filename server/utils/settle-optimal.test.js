import { test } from "node:test";
import assert from "node:assert/strict";
import { settleOptimal } from "./settle.js";

// Test case 2 from the spec: Noa 1, Dani 2, Maya 3, Shira 4, Omer 5
test("case 2: 3 transfers instead of greedy's 4", () => {
    const balances = { 1: 5000, 2: 7000, 3: 9000, 4: -9000, 5: -12000 };

    assert.deepEqual(settleOptimal(balances), [
        { from: 4, to: 3, amount: 9000 },
        { from: 5, to: 2, amount: 7000 },
        { from: 5, to: 1, amount: 5000 },
    ]);
});

test("no equal pairs: 4 transfers instead of greedy's 5", () => {
    const balances = { 1: 6000, 2: -2000, 3: -4000, 4: 3500, 5: 3500, 6: -7000 };
    assert.equal(settleOptimal(balances).length, 4);
});

// Test case 6 from the spec
test("case 6: equal balances, 2 transfers, same result every run", () => {
    const balances = { 1: 10000, 2: 10000, 3: -10000, 4: -10000 };
    const first = settleOptimal(balances);

    assert.equal(first.length, 2);
    assert.deepEqual(settleOptimal(balances), first);
});

// Test case 7 from the spec
test("case 7: a single member, no transfers", () => {
    assert.deepEqual(settleOptimal({ 1: 0 }), []);
});

test("the transfers bring every balance to exactly 0", () => {
    const balances = { 1: 6000, 2: -2000, 3: -4000, 4: 3500, 5: 3500, 6: -7000 };
    const after = { ...balances };

    for (const transfer of settleOptimal(balances)) {
        after[transfer.from] += transfer.amount;
        after[transfer.to] -= transfer.amount;
    }

    assert.ok(Object.values(after).every((balance) => balance === 0));
});