import { test } from "node:test";
import assert from "node:assert/strict";
import { computeBalances } from "./balances.js";
import { splitEqual } from "./split.js";

test("one expense: the payer is owed, the others owe", () => {
    const expenses = [
        { paidBy: 1, amount: 30000, shares: splitEqual(30000, [1, 2, 3]) },
    ];

    const balances = computeBalances([1, 2, 3], expenses, []);

    assert.deepEqual(balances, { 1: 20000, 2: -10000, 3: -10000 });
});

test("a paid settlement moves both balances toward zero", () => {
    const expenses = [
        { paidBy: 1, amount: 30000, shares: splitEqual(30000, [1, 2, 3]) },
    ];
    const settlements = [{ fromMemberId: 2, toMemberId: 1, amount: 10000 }];

    const balances = computeBalances([1, 2, 3], expenses, settlements);

    assert.deepEqual(balances, { 1: 10000, 2: 0, 3: -10000 });
});

test("all balances always add up to zero", () => {
    const expenses = [
        { paidBy: 1, amount: 10000, shares: splitEqual(10000, [1, 2, 3]) },
        { paidBy: 2, amount: 4550, shares: splitEqual(4550, [1, 2, 3]) },
        { paidBy: 3, amount: 777, shares: splitEqual(777, [2, 3]) },
    ];

    const balances = computeBalances([1, 2, 3], expenses, []);
    const sum = Object.values(balances).reduce((total, b) => total + b, 0);

    assert.equal(sum, 0);
});