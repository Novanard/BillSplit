export function computeBalances(memberIds, expenses, settlements) {
    const balances = {};

    for(const memberId of memberIds){
        balances[memberId] = 0;
    }

    for(const expense of expenses){
        balances[expense.paidBy] += expense.amount;

        for(const share of expense.shares){
            balances[share.memberId] -= share.amount;
        }
    }

    for(const settlement of settlements){
        balances[settlement.fromMemberId] += settlement.amount;
        balances[settlement.toMemberId] -= settlement.amount;
    }

    return balances;
}