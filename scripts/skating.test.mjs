import assert from 'node:assert/strict';
import { skating } from '../public/assets/js/skating.mjs';

const places = (m) => skating(m).map((r) => r.place);

// The example final on the home page: 6 couples, 5 judges.
assert.deepEqual(places([[1, 1, 2, 1, 1], [2, 2, 1, 2, 3], [3, 3, 3, 4, 2], [4, 5, 4, 3, 4], [5, 4, 6, 5, 5], [6, 6, 5, 6, 6]]), [1, 2, 3, 4, 5, 6]);
// Rule 8 then rule 6: no majority of 1sts; at "2nd and higher" B has the bigger majority.
assert.deepEqual(places([[1, 2, 3], [2, 1, 2], [3, 3, 1]]), [2, 1, 3]);
// Rule 7: A and B both have 3 marks of "2nd and higher"; B's sum is lower (4 against 5).
assert.deepEqual(places([[2, 2, 1, 3, 3], [2, 1, 1, 3, 3], [3, 3, 3, 1, 1]]), [2, 1, 3]);
// Cannot be separated in any column: they share 1st–2nd.
assert.deepEqual(places([[1, 2], [2, 1]]), [1.5, 1.5]);
// Rule 6 at the first column: both have a majority of 1sts? Impossible; B with 3 of 5 wins, A is next.
assert.deepEqual(places([[1, 1, 2, 2, 3], [2, 2, 1, 1, 1], [3, 3, 3, 3, 2]]), [2, 1, 3]);
console.log('skating: ok');
