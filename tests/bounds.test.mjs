import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { subjects } from '../src/config/subjects.ts';
import { bounds } from '../src/lib/quizzes/algebraic-graph-theory/bounds.ts';
const chapter = subjects
  .find((s) => s.id === 'algebraic-graph-theory')
  .chapters.find((c) => c.id === 'bounds');
test('chapter four sequence and retained URLs', () => {
  assert.deepEqual(
    chapter.lessons.map((l) => l.path),
    [
      'deletion',
      'rayleigh',
      'minmax',
      'interlace',
      'tight',
      'equitable',
      'quotient',
      'average',
    ].map((k) => 'bounds/' + k),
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
    assert.ok(text.includes('<BoundsLab topic="' + quiz + '"'));
    assert.ok(text.includes('~~~python'));
    assert.ok(text.indexOf('## Independent practice') < text.indexOf('<Quiz'));
    assert.equal(new Set(bounds[quiz].map((q) => q[0])).size, 6);
    for (const [, options, key, why] of bounds[quiz]) {
      assert.equal(new Set(options).size, 3);
      assert.ok(options[key] && why);
    }
  });
