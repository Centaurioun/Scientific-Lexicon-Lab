# G1 dependency qualification artifacts

This directory contains a disposable, selected-only dependency probe and its evidence. It is not an application scaffold. No application source, datasets, or production data are present.

## Reproduce

Use Node.js 26.12.1 and npm 11.20.0, then from this directory run:

```sh
npm ci --ignore-scripts --no-audit --no-fund --strict-peer-deps
npm run test:gate
./node_modules/.bin/tsc --noEmit --strict --target ES2022 --module ESNext --moduleResolution bundler --jsx preserve compatibility-smoke.tsx
npm audit --json
npm ls --all
```

The lockfile is lockfileVersion 3 and pins the selected direct packages and their transitive graph. The regression gate intentionally fails when the lock is absent or a version differs. Browser installation/launch is deferred to the later S0 browser task.

## Contents

- `package.json`, `package-lock.json`: exact selected-only manifest and lock.
- `dependency-gate.test.mjs`, `compatibility-smoke.tsx`: synthetic qualification checks only.
- `intentional-wrong-version-test.log`: recorded expected failure proving the exact-version gate catches substitution.
- `license-inventory.csv`, `registry-metadata.json`: lock package license/integrity metadata and lifecycle hook review.
- `npm-tree.json`, `npm-audit.json`: clean dependency tree and audit response.
- `integrity-and-run-evidence.json`: environment, direct artifact SRI, lock digest, and results.
