// Skating System, rules 5–8: places in one dance from judges' marks.
// marks: one array per couple, one mark per judge (1 = first place).
// Returns, per couple, { place, from, to, shared, column, count, sum }: the place (2.5 when 2nd and 3rd are shared),
// and the column where the majority was found with the number and sum of marks there.
export function skating(marks) {
  const n = marks.length, judges = marks[0].length, majority = Math.floor(judges / 2) + 1;
  const cnt = (x, col) => marks[x].filter((m) => m <= col).length;
  const sum = (x, col) => marks[x].filter((m) => m <= col).reduce((a, b) => a + b, 0);
  // Rules 6 and 7: bigger majority first, then lower sum, then the same test in the next columns.
  const cmp = (a, b, from) => {
    for (let col = from; col <= n; col++) {
      if (cnt(a, col) !== cnt(b, col)) return cnt(b, col) - cnt(a, col);
      if (sum(a, col) !== sum(b, col)) return sum(a, col) - sum(b, col);
    }
    return 0;
  };
  const out = Array(n);
  let left = marks.map((_, i) => i), place = 1;
  while (left.length) {
    let col = place;
    let group = left.filter((x) => cnt(x, col) >= majority);
    // Rule 8: nobody has a majority yet, look at the next column.
    while (!group.length && col < n) { col++; group = left.filter((x) => cnt(x, col) >= majority); }
    if (!group.length) group = left;
    group.sort((a, b) => cmp(a, b, col));
    // Rule 5/6: the best of the group takes this place (with anyone it can't be separated from).
    const tied = group.filter((x) => cmp(x, group[0], col) === 0);
    const shared = tied.length > 1;
    for (const x of tied) out[x] = { place: place + (tied.length - 1) / 2, from: place, to: place + tied.length - 1, shared, column: col, count: cnt(x, col), sum: sum(x, col) };
    place += tied.length;
    left = left.filter((x) => !tied.includes(x));
  }
  return out;
}
