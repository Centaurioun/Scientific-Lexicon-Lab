# TermForge G1 Dependency Qualification Report

**Status:** PASS (bounded to selected package and toolchain qualification)
**Date:** 2026-11-26
**Base:** `research/s0-g1-preflight` at `5d4301c4bf01a3985a21b614b4566457643b1473`
**Scope:** S0 Task 0.1 only. No application scaffold or implementation was created.

## Decision

The approved selected packages are installable as exact versions in a selected-only npm lock graph on Node.js 26.12.1 / npm 11.20.0. Registry tarball SRI matched for each of the four selected packages; a clean scripts-disabled install, strict peer resolution, direct entry-point smoke checks, and a synthetic React/TypeScript compile all passed. `npm audit` returned zero known advisories for the locked graph on the date above.

**Recommendation:** carry these exact versions into the controlled S0 qualification environment, with the toolchain below. This is a G1 qualification result, not production adoption or a completed S0 integration. Preserve upstream license notices. The selected Next.js graph includes optional `sharp`/libvips artifacts whose lock metadata includes LGPL-3.0-or-later expressions; track the relevant notices and distribution obligations before packaging/distribution. No project-wide license is assigned here.

## Qualified versions

| Component | Exact version | Role / result |
|---|---:|---|
| `wink-nlp` | `2.4.0` | Selected NLP library; PASS |
| `wink-eng-lite-web-model` | `1.8.1` | Selected English model; PASS |
| `ahocorasick` | `1.0.2` | Selected matching library; PASS |
| `dexie` | `4.4.7` | Selected browser storage library; PASS |
| `next` | `16.4.6` | Framework/build and dev server; PASS for package/peer/entry-point qualification |
| `react`, `react-dom` | `19.3.1` | UI runtime and server renderer; PASS for package/peer/entry-point qualification |
| `typescript` | `7.0.2` | TypeScript compiler; PASS for synthetic React type check |
| `@types/node` | `26.6.11` | Node declarations |
| `@types/react` | `19.3.3` | React declarations |
| `@types/react-dom` | `19.3.0` | React DOM declarations |
| `@playwright/test` | `1.65.1` | Minimum browser test runner; package and CLI PASS, browser launch NOT TESTED |
| Node.js / npm | `26.12.1` / `11.20.0` | Qualification runtime |

All versions are exact in the probe manifest and lock. Next’s published minimum is Node 20.9; Playwright currently lists Node 22.x, 24.x, or 26.x. The local Node 26 runtime satisfies both published constraints. Next’s React peer range accepted React 19.3.1 under `--strict-peer-deps`. References: [Next.js installation requirements](https://nextjs.org/docs/app/getting-started/installation), [Next.js TypeScript guidance](https://nextjs.org/docs/app/api-reference/config/typescript), [Playwright system requirements](https://playwright.dev/docs/intro), and [React 19.3 release](https://react.dev/blog/2026/09/09/react-19-3).

## Required check results

| Check | Status | Evidence / boundary |
|---|---|---|
| Starting ref and isolated branch | PASS | Dedicated worktree branched from the stated starting commit; main was not changed. |
| Exact selected versions | PASS | Four selected packages and toolchain versions are exact in `package.json` and lock. |
| R21 (`@jimtkelly/aho-corasick`) excluded | PASS | Exact-name scan of the complete 87-entry lock graph and regression gate found no R21 package. |
| Selected-only dependency graph | PASS | Lockfile v3 contains the four selected runtime packages plus only the stated Next/React/TypeScript/Playwright qualification toolchain and transitive dependencies. `npm ls --all` reports no problems. Optional platform artifacts are represented in the lock. |
| Lock integrity metadata | PASS | All 87 resolved lock entries have integrity values; no missing integrity entries. `npm ci` validated fetched artifacts for this macOS arm64 run; platform-optional tarballs for other OS/CPU targets were not downloaded. |
| Direct registry artifact integrity | PASS | `npm pack --ignore-scripts --json` SRI values for all four selected packages match registry metadata and the lock. See `integrity-and-run-evidence.json`. |
| Direct package license/notice files | PASS | wink-nlp, wink-eng-lite-web-model, and ahocorasick tarballs include `LICENSE`; Dexie includes `LICENSE` and `NOTICE`. Direct metadata is MIT for the first three and Apache-2.0 for Dexie. |
| Complete lock license metadata | PASS | All 87 lock entries and corresponding registry metadata have a license expression; inventory is in `license-inventory.csv`. This records metadata; it is not legal advice or a substitute for preserving package notices. |
| Attribution and conditional license review | PASS | Notice-preservation requirement recorded. Optional `@img/sharp-libvips-*` / sharp packages in the Next graph include LGPL-3.0-or-later expressions; review notices and distribution obligations before product packaging. No project license was added. |
| Lifecycle scripts | PASS | Registry metadata checked for all 87 exact package/version entries; none declare `preinstall`, `install`, `postinstall`, or `prepare`. Installed manifests were also inspected. Installation used `--ignore-scripts`. |
| Install and peer compatibility | PASS | `npm ci --ignore-scripts --strict-peer-deps` completed; no peer conflict. |
| Vulnerability scan | PASS | `npm audit --json` completed with exit 0 and 0 info/low/moderate/high/critical findings. This is a time-bounded npm advisory result, not a guarantee against undisclosed or future vulnerabilities. |
| Selected package entry points | PASS | `require.resolve` and load smoke checks succeeded for the four selected packages and the selected framework, runtime, compiler, types, and Playwright package. Version CLIs for Next, TypeScript, and Playwright matched the lock. |
| React/TypeScript compatibility smoke | PASS | Synthetic React 19 type/import file compiled with TypeScript 7.0.2 in strict mode. No product/app file was created. |
| Previously completed NLP, matching, browser storage and transaction baselines | PASS (reused P0) | Reused the existing independent P0 evidence; these experiments were not repeated. See [P0 qualification report](P0-CODEX-QUALIFICATION-REPORT.md) and [P0 reference experiments](P0-REFERENCE-EXPERIMENTS.md). |
| Playwright browser binary launch | NOT TESTED | Installing browser binaries or launching a browser is deferred to the planned browser/S0 task. |
| Next application build or dev server | NOT TESTED | No application was scaffolded, as required. Package installation, CLI, entry point, peer and type checks do not claim an application build. |
| Google AI Studio import/export and hosted runtime | NOT TESTED | Requires the later controlled S0/G2 account environment. No account workflow was attempted. |
| Other operating systems and CPU architectures | NOT TESTED | Registry metadata and lock entries cover optional platform packages, but installation/runtime were exercised only on this macOS arm64 environment. |

## Artifact and security evidence

Reproduction artifacts are in [`g1-dependency-qualification/`](g1-dependency-qualification/). From that directory, the core commands are:

```sh
npm ci --ignore-scripts --no-audit --no-fund --strict-peer-deps
npm run test:gate
./node_modules/.bin/tsc --noEmit --strict --target ES2022 --module ESNext --moduleResolution bundler --jsx preserve compatibility-smoke.tsx
npm audit --json
npm ls --all
```

The regression gate passed 4/4. A deliberate wrong-version run (`G1_INTENTIONAL_WRONG_VERSION=1 node --test dependency-gate.test.mjs`) failed on the expected `wink-nlp version mismatch`, showing that the exact-version guard rejects substitution; the failure transcript is retained with the artifacts. A subsequent clean `npm ci` and normal gate passed. The audit response and full lock graph are retained with the artifacts. The graph’s install hooks were not executed.

The current `npm audit` result contains zero findings. This does not include a separate OSV scan, browser-binary scan, or a future re-audit; G1 did not install browser binaries. No vulnerabilities were found that require changing an approved package selection.

## Reused P0 evidence and boundaries

P0 established the selected packages’ intended synthetic NLP, matching, browser storage, and transaction behaviors. This task reused those results and completed the gaps from the prior G1 preflight: a selected-only lock, complete lock integrity/license inventory, registry pack integrity checks, full-graph lifecycle metadata inspection, current npm audit, and toolchain package/entry compatibility checks. The earlier combined P0 lock was not treated as a selected-only dependency audit.

No production or personal terminology, private data, copied third-party source, or vendored packages were added. The temporary installed dependency tree and fetched tarballs remained outside the repository. The committed lock and metadata are qualification records only.

## Six-Cycle decision summary

1. **Intent and scope:** finish G1 only; defer app work, browser launch, hosted AI Studio execution, and data ingestion.
2. **Architecture and semantics:** keep the approved four-package selection and R21 exclusion; qualify Next/React/TypeScript/Playwright separately as the smallest toolchain needed for later S0.
3. **Evidence and reuse:** reuse P0 behavior tests; use a fresh selected-only lock, exact registry tarball metadata, npm audit, strict peer resolution, entry-point checks, and a minimal type smoke.
4. **Failure and integrity:** exact-version guard catches substitutions; SRI and lock integrity protect artifacts; lifecycle scripts are audited and disabled during install; missing audit or license metadata would have blocked a clean qualification claim.
5. **Efficiency and delivery:** no production framework scaffold or repeated P0 experiments; include only selected dependencies, a disposable regression gate, and reproducible evidence.
6. **Challenge and reconcile:** package-level qualification passes, while app build, browser binary, cross-platform runtime, and AI Studio import remain explicitly untested. LGPL-licensed optional sharp/libvips artifacts need notice/distribution review before packaging.

## Execution-ready Google AI Studio S0 configuration

Use the following as the S0 project configuration after the owner moves to that stage:

- Runtime: Node.js 26.12.1 with npm 11.20.0, if that runtime is available in the AI Studio export/runtime. If AI Studio fixes a different runtime, record the exact runtime and rerun G1 compatibility checks; do not silently substitute.
- Package manager: npm; commit the generated `package-lock.json`; install with `npm ci --ignore-scripts --strict-peer-deps` after rechecking the scripts and notices. Do not add unqualified transitive overrides.
- Runtime dependencies: the four selected packages at the exact versions in the qualification manifest.
- Framework/tooling: Next 16.4.6; React and React DOM 19.3.1; TypeScript 7.0.2; matching type packages and Playwright 1.65.1 at the versions above.
- Browser testing: use Playwright 1.65.1, but install/use its browser binary only during the approved browser/S0 task and record the browser revision and launch evidence.
- Preserve package LICENSE/NOTICE files and maintain the G1 license inventory. Reassess optional sharp/libvips LGPL notices if they are retained in the actual exported dependency graph.
- Keep application creation, framework configuration, and Google AI Studio import/export in the separate approved S0 task. This report does not authorize S0/S1 implementation.

## Six-Cycle outcome and next gate

G1 is **PASS** for the bounded selected-package/toolchain checks above. Recommended technical decision: retain the four selected versions; continue excluding R21; use the pinned toolchain for S0 qualification; carry the license notice review forward. The next gate is the separately approved S0 browser and Google AI Studio compatibility work. Do not infer its completion from this result.
