#!/usr/bin/env node

import { execSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPOS = [
  { name: 'flow', url: 'https://github.com/vaadin/flow.git', artifact: 'com.vaadin:flow-server' },
  {
    name: 'flow-components',
    url: 'https://github.com/vaadin/flow-components.git',
    artifact: 'com.vaadin:vaadin-flow-components-base',
  },
];

// Feature flags to exclude from both undocumented and stale checks
const EXCLUDED_FLAGS = new Set(['copilotExperimentalFeatures']);

// Flags documented ahead of the Vaadin release that adds them. They are not
// reported as stale; the check fails once the version the docs build against
// has them, so that they get removed from this list.
const UPCOMING_FLAGS = new Set(['viewTransitions']);

const SPI_SERVICE = 'META-INF/services/com.vaadin.experimental.FeatureFlagProvider';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_DIR = join(__dirname, '..');
const ARTICLE_PATH = join(
  __dirname,
  '..',
  'articles',
  'flow',
  'configuration',
  'feature-flags.adoc'
);

function resolveVersions() {
  console.log('Resolving dependency versions...');
  const tree = execSync('mvn dependency:tree -DoutputType=text', {
    encoding: 'utf-8',
    cwd: PROJECT_DIR,
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  const versions = {};
  for (const repo of REPOS) {
    const match = new RegExp(
      `${repo.artifact.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}:jar:([^:]+):`
    ).exec(tree);
    if (!match) {
      throw new Error(`Could not resolve version for ${repo.artifact} from Maven dependency tree`);
    }
    versions[repo.name] = match[1];
    console.log(`  ${repo.artifact} -> ${match[1]}`);
  }
  return versions;
}

// A release is checked against its tag. A snapshot such as 25.5-SNAPSHOT has no
// tag, so it is checked against the branch of its minor, or against main while
// that minor is still developed there and has no branch yet.
export function gitRefFor(version, branchExists) {
  const snapshot = /^(\d+\.\d+)(?:\.\d+)?-SNAPSHOT$/.exec(version);
  if (!snapshot) {
    return version;
  }
  return branchExists(snapshot[1]) ? snapshot[1] : 'main';
}

function remoteBranchExists(url, branch) {
  try {
    return (
      execSync(`git ls-remote --heads ${url} refs/heads/${branch}`, {
        encoding: 'utf-8',
        stdio: ['pipe', 'pipe', 'pipe'],
      }).trim() !== ''
    );
  } catch (e) {
    throw new Error(`Failed to list the branches of ${url}: ${e.stderr?.toString().trim()}`);
  }
}

function cloneRepo(url, version, dest) {
  const ref = gitRefFor(version, (branch) => remoteBranchExists(url, branch));
  try {
    execSync(`git clone --bare --single-branch --branch ${ref} --depth 1 ${url} ${dest}`, {
      stdio: 'pipe',
    });
  } catch (e) {
    throw new Error(`Failed to clone ${url} (ref: ${ref}): ${e.stderr?.toString().trim()}`);
  }
  return ref;
}

function gitShow(repoPath, path) {
  try {
    return execSync(`git --git-dir=${repoPath} show HEAD:${path}`, {
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'pipe'],
    });
  } catch (_e) {
    return null;
  }
}

const treeCache = new Map();

function gitFindFiles(repoPath, pathSuffix) {
  if (!treeCache.has(repoPath)) {
    try {
      const tree = execSync(`git --git-dir=${repoPath} ls-tree -r --name-only HEAD`, {
        encoding: 'utf-8',
        stdio: ['pipe', 'pipe', 'pipe'],
      })
        .split('\n')
        .filter(Boolean);
      treeCache.set(repoPath, tree);
    } catch {
      treeCache.set(repoPath, []);
    }
  }
  return treeCache.get(repoPath).filter((l) => l.endsWith(pathSuffix));
}

// Find all SPI service files and return the provider class names listed in them
function findProviderClasses(repoPath) {
  const spiFiles = gitFindFiles(repoPath, SPI_SERVICE);
  const classes = [];
  for (const spiFile of spiFiles) {
    // Skip test resources (src/test/) and test modules (e.g. flow-tests/)
    if (/(^|\/)[\w-]*tests?\//.test(spiFile)) continue;
    const content = gitShow(repoPath, spiFile);
    if (!content) continue;
    for (const line of content.split('\n')) {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        classes.push(trimmed);
      }
    }
  }
  return classes;
}

// Convert a FQCN to a source file path suffix, e.g.
// com.vaadin.experimental.CoreFeatureFlagProvider -> com/vaadin/experimental/CoreFeatureFlagProvider.java
function fqcnToPathSuffix(fqcn) {
  return `${fqcn.replace(/\./g, '/')}.java`;
}

// Find the full path for a Java class in the repo tree
function resolveClassPath(repoPath, fqcn) {
  const suffix = fqcnToPathSuffix(fqcn);
  const matches = gitFindFiles(repoPath, suffix);
  // Prefer src/main/java over test sources
  return matches.find((m) => m.includes('src/main/java')) ?? matches[0];
}

// Extract feature flag IDs from a provider's Java source
function extractFeatureIds(source) {
  // Strip inline comments to avoid interference with parsing
  const cleaned = source.replace(/\/\/.*$/gm, '');
  // Build a map of string constants (e.g. FEATURE_FLAG_ID = "aiComponents")
  const constantsMap = {};
  const constRegex = /static\s+final\s+String\s+(\w+)\s*=\s*"([^"]+)"/g;
  let m;
  while ((m = constRegex.exec(cleaned)) !== null) {
    constantsMap[m[1]] = m[2];
  }

  // Find all new Feature(...) calls and extract the second argument (the ID)
  // Collapse whitespace so multi-line constructors become single-line
  const collapsed = cleaned.replace(/\s+/g, ' ');
  const featureRegex = /new\s+Feature\(\s*"[^"]*"\s*,\s*(?:"([^"]+)"|(\w+))\s*,/g;
  const ids = [];
  while ((m = featureRegex.exec(collapsed)) !== null) {
    if (m[1]) {
      ids.push(m[1]);
    } else if (m[2] && constantsMap[m[2]]) {
      ids.push(constantsMap[m[2]]);
    } else if (m[2]) {
      console.warn(`  Warning: unresolved constant "${m[2]}"`);
    }
  }
  return ids;
}

function extractRepoFeatureFlags(repoPath, repoName) {
  const providerClasses = findProviderClasses(repoPath);
  if (providerClasses.length === 0) {
    console.warn(`  Warning: no SPI service files found in ${repoName}`);
    return [];
  }

  const allIds = [];
  for (const fqcn of providerClasses) {
    const filePath = resolveClassPath(repoPath, fqcn);
    if (!filePath) {
      console.warn(`  Warning: could not find source for ${fqcn}`);
      continue;
    }
    const source = gitShow(repoPath, filePath);
    if (!source) {
      console.warn(`  Warning: could not read ${filePath}`);
      continue;
    }
    const ids = extractFeatureIds(source);
    for (const id of ids) {
      console.log(`    ${fqcn} -> ${id}`);
    }
    allIds.push(...ids);
  }
  return allIds;
}

export function parseArticleFlags(adoc) {
  const ids = new Set();
  const regex = /^`([^`]+)`::$/gm;
  let match;
  while ((match = regex.exec(adoc)) !== null) {
    ids.add(match[1]);
  }
  return ids;
}

// Compares the flags declared in the framework with the ones listed in the
// article. Returns the flags missing from the article (undocumented), the
// listed flags that the framework doesn't declare (stale), and the upcoming
// flags that the framework now declares (released).
export function compareFlags(
  repoFlags,
  articleFlags,
  { excluded = EXCLUDED_FLAGS, upcoming = UPCOMING_FLAGS } = {}
) {
  const documented = new Set([...articleFlags].filter((id) => !excluded.has(id)));
  const repoFlagSet = new Set(repoFlags);
  return {
    undocumented: repoFlags.filter((id) => !documented.has(id) && !excluded.has(id)),
    stale: [...documented].filter((id) => !repoFlagSet.has(id) && !upcoming.has(id)),
    released: [...upcoming].filter((id) => repoFlagSet.has(id)),
  };
}

function readArticle() {
  return readFileSync(ARTICLE_PATH, 'utf-8');
}

function main() {
  const tmpDir = mkdtempSync(join(tmpdir(), 'vaadin-feature-flags-'));
  const cleanup = () => {
    try {
      rmSync(tmpDir, { recursive: true, force: true });
    } catch {}
  };
  process.on('exit', cleanup);
  process.on('SIGINT', () => {
    cleanup();
    process.exit(2);
  });

  // Resolve versions from Maven dependency tree
  const versions = resolveVersions();

  // Clone repos and extract feature flags
  console.log('Cloning repos...');
  const allRepoFlags = [];
  for (const repo of REPOS) {
    const version = versions[repo.name];
    const dest = join(tmpDir, `${repo.name}.git`);
    const ref = cloneRepo(repo.url, version, dest);
    console.log(`  ${repo.name} (${ref === version ? ref : `${version} -> ${ref}`}):`);
    const flags = extractRepoFeatureFlags(dest, repo.name);
    console.log(`  ${repo.name}: found ${flags.length} feature flag(s)`);
    allRepoFlags.push(...flags);
  }

  if (allRepoFlags.length === 0) {
    console.warn('Warning: No feature flags found in repos. This may indicate a parsing issue.');
  }

  // Read and parse article
  console.log(`Reading article from ${ARTICLE_PATH}...`);
  const adoc = readArticle();
  const articleFlags = parseArticleFlags(adoc);
  console.log(`  article: found ${articleFlags.size} feature flag(s)`);

  const { undocumented, stale, released } = compareFlags(allRepoFlags, articleFlags);
  let failed = false;

  if (undocumented.length > 0) {
    console.error(`\nUndocumented feature flags (${undocumented.length}):`);
    for (const id of undocumented) {
      console.error(`  - ${id}`);
    }
    failed = true;
  }

  if (stale.length > 0) {
    console.error(`\nStale feature flags in article (${stale.length}):`);
    for (const id of stale) {
      console.error(`  - ${id}`);
    }
    console.error(
      'If a flag is documented ahead of the Vaadin release that adds it, add it to UPCOMING_FLAGS in scripts/check-feature-flags.js.'
    );
    failed = true;
  }

  if (released.length > 0) {
    console.error(
      `\nUpcoming feature flags that the Vaadin version now declares; remove them from UPCOMING_FLAGS (${released.length}):`
    );
    for (const id of released) {
      console.error(`  - ${id}`);
    }
    failed = true;
  }

  if (failed) {
    process.exit(1);
  }

  console.log('\nAll feature flags are in sync.');
}

// Only run when invoked as a script, so that the tests can import the comparison.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
