export function splitEqual(totalAgorot, memberIds){
    const sortedIds = [...memberIds].sort((a, b) => a - b);
    const count = sortedIds.length;
    const base = Math.floor(totalAgorot / count);
    const reminder = totalAgorot % count;

    return sortedIds.map((memberId, index) => ({
        memberId,
        amount : index < reminder ? base + 1 : base,
    }));
}

