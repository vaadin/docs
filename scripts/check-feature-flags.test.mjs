/**
 * Unit tests for check-feature-flags.js: choosing the Git ref to read the
 * framework's flags from, parsing the feature flags article, and comparing its
 * list with the flags the framework declares.
 *
 * Run with `npm test` from the repository root.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { compareFlags, gitRefFor, parseArticleFlags } from './check-feature-flags.js';

const options = { excluded: new Set(['copilotFlag']), upcoming: new Set(['nextFlag']) };

test('gitRefFor uses the tag of a release', () => {
  assert.equal(
    gitRefFor('25.5.0-alpha3', () => true),
    '25.5.0-alpha3'
  );
});

test('gitRefFor uses the branch of the minor for a snapshot', () => {
  const branches = new Set(['25.5']);
  assert.equal(
    gitRefFor('25.5-SNAPSHOT', (branch) => branches.has(branch)),
    '25.5'
  );
});

test('gitRefFor uses main for a snapshot whose minor has no branch yet', () => {
  assert.equal(
    gitRefFor('25.5-SNAPSHOT', () => false),
    'main'
  );
});

test('parseArticleFlags reads the flag of every definition list entry', () => {
  const adoc = `== Experimental Feature Flags

\`tailwindCss\`::
Enables Tailwind CSS support.

Inline \`notAFlag\`:: text is ignored.

\`themeComponentStyles\`::
Legacy styles.
`;
  assert.deepEqual([...parseArticleFlags(adoc)], ['tailwindCss', 'themeComponentStyles']);
});

test('compareFlags passes when the article lists exactly the declared flags', () => {
  assert.deepEqual(compareFlags(['a', 'b'], new Set(['a', 'b']), options), {
    undocumented: [],
    stale: [],
    released: [],
  });
});

test('compareFlags reports declared flags missing from the article', () => {
  assert.deepEqual(compareFlags(['a', 'b'], new Set(['a']), options).undocumented, ['b']);
});

test('compareFlags reports listed flags that are not declared as stale', () => {
  assert.deepEqual(compareFlags(['a'], new Set(['a', 'gone']), options).stale, ['gone']);
});

test('compareFlags ignores excluded flags', () => {
  assert.deepEqual(compareFlags(['a', 'copilotFlag'], new Set(['a']), options).undocumented, []);
  assert.deepEqual(compareFlags(['a'], new Set(['a', 'copilotFlag']), options).stale, []);
});

test('compareFlags accepts an upcoming flag that is not declared yet', () => {
  assert.deepEqual(compareFlags(['a'], new Set(['a', 'nextFlag']), options), {
    undocumented: [],
    stale: [],
    released: [],
  });
});

test('compareFlags reports an upcoming flag once it is declared', () => {
  assert.deepEqual(compareFlags(['a', 'nextFlag'], new Set(['a', 'nextFlag']), options).released, [
    'nextFlag',
  ]);
});
