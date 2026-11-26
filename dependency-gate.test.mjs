import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const lockFile = path.join(root, 'package-lock.json');
const selected = {
  'wink-nlp': '2.4.0',
  'wink-eng-lite-web-model': '1.8.1',
  ahocorasick: '1.0.2',
  dexie: '4.4.7',
};
const toolchain = {
  next: '16.4.6', react: '19.3.1', 'react-dom': '19.3.1', typescript: '7.0.2',
  '@types/node': '26.6.11', '@types/react': '19.3.3', '@types/react-dom': '19.3.0',
  '@playwright/test': '1.65.1',
};
const allExpected = process.env.G1_INTENTIONAL_WRONG_VERSION === '1'
  ? { ...selected, 'wink-nlp': '0.0.0' }
  : { ...selected, ...toolchain };

function loadLock() {
  assert.ok(fs.existsSync(lockFile), 'selected-only package-lock.json is missing');
  return JSON.parse(fs.readFileSync(lockFile, 'utf8'));
}

test('exact direct versions are recorded in the lockfile', () => {
  const lock = loadLock();
  for (const [name, version] of Object.entries(allExpected)) {
    assert.equal(lock.packages[`node_modules/${name}`]?.version, version, `${name} version mismatch`);
  }
});

test('excluded R21 package is absent from the complete lock graph', () => {
  const lock = loadLock();
  assert.equal(Object.keys(lock.packages).some((p) => p.endsWith('/node_modules/@jimtkelly/aho-corasick') || p === 'node_modules/@jimtkelly/aho-corasick'), false);
});

test('every locked tarball has Subresource Integrity metadata', () => {
  const lock = loadLock();
  const missing = Object.entries(lock.packages).filter(([p, meta]) => p !== '' && meta.resolved && !meta.integrity).map(([p]) => p);
  assert.deepEqual(missing, []);
});

test('all direct entry points resolve', () => {
  const req = createRequire(import.meta.url);
  for (const name of Object.keys(allExpected)) {
    if (name.startsWith('@types/')) assert.ok(fs.existsSync(path.join(root, 'node_modules', name, 'package.json')), `${name} package is installed`);
    else assert.doesNotThrow(() => req.resolve(name), `${name} entry point`);
  }
});
