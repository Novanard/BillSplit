import { findZeroSumGroups } from "./groups.js";

export function settleGreedy(balances){
    const people = Object.entries(balances).map(([id,balance])=>({
        id: Number(id),
        balance,
    }));
    const transfers = [];

    while (people.some((person) => person.balance < 0)){
        const debtor = findLargestDebtor(people);
        const creditor = findLargestCreditor(people);
        const amount = Math.min(-debtor.balance, creditor.balance);

        transfers.push({from: debtor.id, to: creditor.id, amount});
        debtor.balance += amount;
        creditor.balance -= amount;
    }
    return transfers;
}

function findLargestDebtor(people){
    let largest = null;
    for(const person of people){
        if(person.balance < 0 && (largest === null || person.balance < largest.balance)){
            largest = person;
        }
    }
    return largest;
}

function findLargestCreditor(people){
    let largest = null;
    for(const person of people){
        if(person.balance > 0 && (largest === null || person.balance > largest.balance)){
            largest = person;
        }
    }
    return largest;
}

export function settleOptimal(balances) {
    const people = Object.entries(balances)
        .map(([id, balance]) => ({ id: Number(id), balance }))
        .filter((person) => person.balance !== 0);

    if (people.length > 15) {
        return settleGreedy(balances);
    }

    const transfers = [];

    for (const group of findZeroSumGroups(people)) {
        const groupBalances = {};
        for (const person of group) {
            groupBalances[person.id] = person.balance;
        }
        transfers.push(...settleGreedy(groupBalances));
    }

    return transfers;
}