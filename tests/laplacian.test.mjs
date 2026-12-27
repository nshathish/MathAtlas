import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { subjects } from '../src/config/subjects.ts';
import { laplacian } from '../src/lib/quizzes/algebraic-graph-theory/laplacian.ts';
const chapter = subjects
  .find((s) => s.id === 'algebraic-graph-theory')
  .chapters.find((c) => c.id === 'laplacian');
test('chapter five sequence and retained URLs', () => {
  assert.deepEqual(
    chapter.lessons.map((l) => l.path),
    [
      'incidence',
      'lapmatrix',
      'energy',
      'components',
      'trees',
      'connectivity',
      'fiedler',
      'families',
      'updates',
      'drawing',
    ].map((k) => 'laplacian/' + k),
  );
});
for (const { path, quiz } of chapter.lessons)
  test('practice and verification for ' + path, () => {
    const text = readFileSync(
      new URL(
        '../src/content/docs/subjects/algebraic-graph-theory/' + path + '.mdx',
        import.meta.url,
      ),
      'utf8',
    );
    assert.ok(text.includes('<LaplacianLab topic="' + quiz + '"'));
    assert.ok(text.includes('~~~python'));
    assert.ok(text.indexOf('## Independent practice') < text.indexOf('<Quiz'));
    assert.equal(new Set(laplacian[quiz].map((q) => q[0])).size, 6);
    for (const [, options, key, why] of laplacian[quiz]) {
      assert.equal(new Set(options).size, 3);
      assert.ok(options[key] && why);
    }
  });
import {
  matrices,
  cofactor,
  determinant,
  cutData,
  cycle,
  star,
  path as chain,
  complete,
} from '../src/lib/laplacian.ts';
test('orientation invariance and degree identity', () => {
  for (const edges of [chain, cycle, star, complete]) {
    const { A, D, L } = matrices(4, edges);
    assert.deepEqual(
      L,
      matrices(
        4,
        edges.map(([a, b]) => [b, a]),
      ).L,
    );
    assert.deepEqual(
      L,
      D.map((row, i) => row.map((d, j) => d - A[i][j])),
    );
    assert.ok(L.every((row) => row.reduce((a, b) => a + b, 0) === 0));
  }
});
test('all cofactor choices agree with known spanning tree counts', () => {
  for (const [edges, count] of [
    [chain, 1],
    [cycle, 4],
    [star, 1],
    [complete, 16],
    [[], 0],
  ]) {
    const { L } = matrices(4, edges);
    for (let i = 0; i < 4; i++)
      assert.equal(determinant(cofactor(L, i)), count);
  }
});
test('square cut profiles', () => {
  assert.equal(cutData(cycle, [1, 1, 0, 0]).conductance, 0.5);
  assert.equal(cutData(cycle, [1, 0, 1, 0]).conductance, 1);
});
