const assert = require('node:assert/strict');
const {run} = require('../lab/experiment.js');
let trials = 0;
for (const n of [32, 64, 128, 256]) {
  for (let seed = 0; seed < 100; seed++) {
    const r = run({n, seed});
    assert.equal(r.train.length, n);
    assert.equal(r.test.length, 2*n);
    const observed = new Set(r.train.map(e => e.i + ':' + e.j));
    assert.ok(r.test.every(e => !observed.has(e.i + ':' + e.j)));
    assert.equal(r.results.exact.test.accuracy, 0);
    assert.equal(r.results.relational.test.accuracy, 1);
    trials++;
  }
}
const shuffled = run({n:64, seed:42, mode:'random'});
assert.ok(shuffled.results.relational.test.accuracy < .1);
console.log(trials + ' structured trials passed; shuffled negative control passed.');
