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


// Splits an amount (in agorot) by percentages, e.g. 50 / 30 / 20.
// percents: [{ memberId, percent }], where the percents add up to exactly 100
// (up to 2 decimal places, like the DECIMAL(5,2) column).
// Each share is rounded down; the leftover agorot go one each to the shares
// that lost the most in the rounding, so the total is always exact.
export function splitByPercent(totalAgorot, percents) {
  // Work in hundredths of a percent, so 33.33% becomes the whole number 3333.
  const parts = percents.map((p) => ({
    memberId: p.memberId,
    points: Math.round(p.percent * 100),
  }));

  const totalPoints = parts.reduce((sum, part) => sum + part.points, 0);
  if (totalPoints !== 10000) {
    throw new Error("Percentages must add up to 100");
  }

  const shares = parts.map((part) => {
    const exact = totalAgorot * part.points; // the share, times 10000
    return {
      memberId: part.memberId,
      amount: Math.floor(exact / 10000),
      lost: exact % 10000, // how much was cut off by rounding down
    };
  });

  let leftover = totalAgorot - shares.reduce((sum, share) => sum + share.amount, 0);

  const mostLostFirst = [...shares].sort((a, b) => b.lost - a.lost || a.memberId - b.memberId);
  for (const share of mostLostFirst) {
    if (leftover === 0) break;
    share.amount += 1;
    leftover -= 1;
  }

  return shares
    .sort((a, b) => a.memberId - b.memberId)
    .map((share) => ({ memberId: share.memberId, amount: share.amount }));
}
