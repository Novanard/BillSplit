import { test } from "node:test";
import assert from "node:assert/strict";
import { findZeroSumGroups } from "./groups.js";

// Turns [50, 70, ...] into [{ id: 1, balance: 50 }, { id: 2, balance: 70 }, ...]
function toPeople(balances) {
    return balances.map((balance, index) => ({ id: index + 1, balance }));
}

// The ids in each group, so the result is easy to compare
function groupIds(groups) {
    return groups.map((group) => group.map((person) => person.id).sort((a, b) => a - b));
}

test("case 1 from the spec: everyone is one group", () => {
    const groups = findZeroSumGroups(toPeople([340, 40, -120, -260]));
    assert.equal(groups.length, 1);
});

test("case 2 from the spec: {Shira, Maya} and {Omer, Dani, Noa}", () => {
    // Noa 1, Dani 2, Maya 3, Shira 4, Omer 5
    const groups = findZeroSumGroups(toPeople([50, 70, 90, -90, -120]));
    assert.deepEqual(groupIds(groups), [[3, 4], [1, 2, 5]]);
});

test("no equal pairs, but two groups of three", () => {
    const groups = findZeroSumGroups(toPeople([60, -20, -40, 35, 35, -70]));
    assert.equal(groups.length, 2);
});

test("three pairs: three groups", () => {
    const groups = findZeroSumGroups(toPeople([50, -50, 30, -30, 20, -20]));
    assert.equal(groups.length, 3);
});

test("every group sums to 0 and everyone appears exactly once", () => {
    const people = toPeople([60, -20, -40, 35, 35, -70]);
    const groups = findZeroSumGroups(people);

    for (const group of groups) {
        const sum = group.reduce((total, person) => total + person.balance, 0);
        assert.equal(sum, 0);
    }
    assert.equal(groups.flat().length, people.length);
});