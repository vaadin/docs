/**
 * Unit tests for check-feature-flags.js: choosing the Git ref to read the
 * framework's flags from, parsing the feature flags article, and comparing its
 * list with the flags the framework declares.
 *
 * Run with `npm test` from the repository root.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { compareFlags, gitRefsFor, parseArticleFlags } from './check-feature-flags.js';

const excluded = new Set(['copilotFlag']);

test('gitRefsFor uses the tag of a release', () => {
  assert.deepEqual(gitRefsFor('25.4.0'), ['25.4.0']);
  assert.deepEqual(gitRefsFor('25.5.0-alpha3'), ['25.5.0-alpha3']);
});

test('gitRefsFor uses the minor branch, then main, for a snapshot', () => {
  assert.deepEqual(gitRefsFor('25.5-SNAPSHOT'), ['25.5', 'main']);
  assert.deepEqual(gitRefsFor('25.5.1-SNAPSHOT'), ['25.5', 'main']);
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
  assert.deepEqual(compareFlags(['a', 'b'], new Set(['a', 'b']), excluded), {
    undocumented: [],
    stale: [],
  });
});

test('compareFlags reports declared flags missing from the article', () => {
  assert.deepEqual(compareFlags(['a', 'b'], new Set(['a']), excluded).undocumented, ['b']);
});

test('compareFlags reports listed flags that are not declared as stale', () => {
  assert.deepEqual(compareFlags(['a'], new Set(['a', 'gone']), excluded).stale, ['gone']);
});

test('compareFlags ignores excluded flags', () => {
  assert.deepEqual(compareFlags(['a', 'copilotFlag'], new Set(['a']), excluded).undocumented, []);
  assert.deepEqual(compareFlags(['a'], new Set(['a', 'copilotFlag']), excluded).stale, []);
});
