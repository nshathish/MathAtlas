import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyse,
  additions,
  preset,
  remove,
  toggle,
  power,
  csv,
  label,
  families,
} from '../src/lib/spectralLab.ts';
const near = (x, y) => assert.ok(Math.abs(x - y) < 1e-9, x + ' vs ' + y);
test('every preset produces orthonormal eigenpairs in the stated order', () => {
  for (let n = 2; n <= 12; n++)
    for (const kind of families) {
      const { A, L, adj, lap, components } = analyse(preset(n, kind));
      assert.equal(components, kind === 'Empty' ? n : 1);
      for (const [M, modes] of [
        [A, adj],
        [L, lap],
      ]) {
        modes.forEach(({ value, vector }, i) => {
          if (i)
            assert.ok(
              M === A
                ? value <= modes[i - 1].value
                : value >= modes[i - 1].value,
            );
          M.forEach((row, j) =>
            near(
              row.reduce((s, v, k) => s + v * vector[k], 0),
              value * vector[j],
            ),
          );
          modes.forEach((m, j) =>
            near(
              m.vector.reduce((s, v, k) => s + v * vector[k], 0),
              Number(i === j),
            ),
          );
        });
      }
    }
});
test('enumerate all missing edges without modifying the source', () => {
  const g = preset(6, 'Path'),
    r = additions(g);
  assert.equal(r.length, 10);
  assert.equal(label(r[0].edge), 'AF');
  near(r[0].value, 1);
  near(analyse(g).alpha, 2 - Math.sqrt(3));
  for (const t of r) near(t.value, analyse(toggle(g, ...t.edge)).alpha);
  assert.equal(additions(preset(6, 'Complete')).length, 0);
  assert.ok(additions(preset(4, 'Empty')).every((t) => t.gain === 0));
});
test('editor removes incident edges and relabels remaining endpoints', () => {
  const g = preset(4, 'Path');
  assert.deepEqual(remove(g, 1), { n: 3, edges: [[1, 2]] });
  assert.deepEqual(toggle(toggle(g, 3, 0), 0, 3), g);
  assert.equal(toggle(g, 2, 2), g);
});
test('matrix powers count walks', () => {
  const { A } = analyse(preset(3, 'Path'));
  assert.deepEqual(power(A, 0), [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ]);
  assert.equal(power(A, 6)[0][2], 4);
});
test('CSV includes all tied optima and both reference graphs', () => {
  const rows = csv(preset(4, 'Cycle'), preset(4, 'Path')).trim().split('\r\n');
  assert.equal(rows.length, 5);
  assert.ok(rows.slice(3).every((r) => r.endsWith(',true')));
});
