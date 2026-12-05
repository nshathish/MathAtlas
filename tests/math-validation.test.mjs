import { test } from 'node:test';
import assert from 'node:assert/strict';
import { VFile } from 'vfile';
import remarkValidateMath from '../src/lib/remark-validate-math.ts';

test('math validator accepts valid nested notation and rejects invalid notation', () => {
  const validate = remarkValidateMath();
  const tree = (value) => ({
    type: 'root',
    children: [{ type: 'paragraph', children: [{ type: 'inlineMath', value }] }],
  });

  assert.doesNotThrow(() => validate(tree('\\frac{1}{2}'), new VFile()));
  assert.throws(
    () => validate(tree('\\invalidcommand'), new VFile()),
    /Invalid mathematical notation/,
  );
});
