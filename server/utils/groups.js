import * as readline from "node:readline";

export function findZeroSumGroups(people) {
    const n = people.length;
    const groupCount = 2 ** n;
    const sum = new Array(groupCount).fill(0);
    const best = new Array(groupCount).fill(0);

    for (let group = 1; group < groupCount; group++) {
        let bestBefore = 0;

        for (let j = 0; j < n; j++) {
            const value = 2 ** j;
            if ((group & value) !== 0) {
                sum[group] += people[j].balance;
                bestBefore = Math.max(bestBefore, best[group - value]);
            }
        }

        best[group] = sum[group] === 0 ? bestBefore + 1 : bestBefore;
    }

    const row = [];
    let remaining = groupCount - 1;

    while (remaining > 0){
        const closes = sum[remaining] === 0 ? 1 : 0;
        for(let j = 0; j < n; j++){
            const value = 2 ** j;
            if((remaining & value) !== 0 && best[remaining - value] + closes === best[remaining]){
                row.unshift(people[j]);
                remaining = remaining - value;
                break;
            }
        }
    }

    const groups = [];
    let current = [];
    let runningSum = 0;

    for(const person of row){
        current.push(person);
        runningSum += person.balance;
        if(runningSum === 0){
            groups.push(current);
            current = [];
        }
    }
    return groups;
}