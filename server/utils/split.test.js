import { test } from "node:test";
import assert from "node:assert/strict";
import { splitEqual } from "./split.js";

test("100 shekels between 3 roommates: 3334, 3333, 3333", () => {
    const shares = splitEqual(10000, [3, 1, 2]);
    assert.deepEqual(shares, [
        { memberId: 1, amount: 3334 },
        { memberId: 2, amount: 3333 },
        { memberId: 3, amount: 3333 },
    ]);
});

test("the extra agora goes to the smallest id", () => {
    const shares = splitEqual(1001, [5, 2]);
    assert.deepEqual(shares, [
        { memberId: 2, amount: 501 },
        { memberId: 5, amount: 500 },
    ]);
});

test("the shares always add up to the total", () => {
    const shares = splitEqual(10001, [1, 2, 3, 4, 5, 6, 7]);
    const sum = shares.reduce((total, share) => total + share.amount, 0);
    assert.equal(sum, 10001);
});