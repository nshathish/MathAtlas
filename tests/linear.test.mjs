import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { linear } from '../src/lib/quizzes/algebraic-graph-theory/linear.ts';

for (const [topic, questions] of Object.entries(linear)) {
  test('linear algebra practice and experiment for ' + topic, () => {
    const lesson = readFileSync(
      new URL(
        '../src/content/docs/subjects/algebraic-graph-theory/linear/' +
          topic +
          '.mdx',
        import.meta.url,
      ),
      'utf8',
    );
    const lab = lesson.indexOf('<LinearLab topic="' + topic + '"');
    assert.ok(lab >= 0 && lab < lesson.indexOf('<Quiz'));
    assert.ok(lesson.includes('<details>'));
    assert.equal(new Set(questions.map((q) => q[0])).size, questions.length);
    assert.ok(questions.length >= 6);
    for (const [, choices, correct, reason] of questions) {
      assert.equal(new Set(choices).size, choices.length);
      assert.ok(choices[correct] && reason.trim());
    }
  });
}
