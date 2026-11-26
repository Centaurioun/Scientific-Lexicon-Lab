# S0 Task 0.1 / G1 preflight — partial execution
Date: 2026-11-26. Status: **BLOCKED — registry DNS unavailable in ChatGPT execution environment**. This is a partial evidence record, not the final S0-DEPENDENCIES.md or a task completion claim. Owner approved implementation plans at 438da22aedcaa0eb51a8f5b49d249a0dd1d65c3a. P0 report at 9b07151a040be936dc29884e213031b704e2de5f reopened; approved S0 plan and handoff reopened.

## Reused evidence (not new runtime runs)
| Package | Exact version | P0 evidence | Reported license |
|---|---|---|---|
| wink-nlp | 2.4.0 | Node and Brave offline, 25 token spans reconstructed with model | MIT |
| wink-eng-lite-web-model | 1.8.1 | Node and Brave paired with engine | MIT |
| ahocorasick | 1.0.2 | Node 13/13 synthetic parity | MIT |
| dexie | 4.4.7 | actual browser commit/rollback; no runtime deps per P0 manifest | Apache-2.0 |

P0 registry metadata SRI (recorded, not freshly verified):
- wink-nlp: sha512-d02inlNJL0LLNTLoYfkxZYGrqnYDSZV4HI4WpeuyIEfpu7UcUqUW1ZYWr+JTFm4ZR6dQdzOW/FtHEQRO+o/zzA==
- wink-eng-lite-web-model: sha512-M2tSOU/rVNkDj8AS8IoKJaM7apJJjS0cN+hE8CPazfnB4A/ojyc9+7RMPk18UOiIdSyWk7MR6w8z9lWix2l5tA==
- ahocorasick: sha512-hCOfMzbFx5IDutmWLAt6MZwOUjIfSM9G9FyVxytmE4Rs/5YDPWQrD/+IR1w+FweD9H2oOZEnv36TmkjhNURBVA==
- Dexie: SRI not present in reviewed report; obtain from actual selected registry artifact and lock, do not invent.
R21 excluded. Combined 571-node P0 graph included R21 and test tooling, not a selected-only dependency audit. P0 license metadata is not legal/security clearance. No repeat of P0 algorithm experiments required for G1 except entry-load smoke checks in the actual selected graph.

## Fresh attempt
Isolated temporary directory outside any checkout. Node v22.16.0, npm 10.9.2. Command:
```sh
npm view wink-nlp@2.4.0 version dist.integrity --json --fetch-retries=0 --fetch-timeout=5000
```
Observed exit 1, npm EAI_AGAIN, getaddrinfo EAI_AGAIN registry.npmjs.org. npm cache ls for the selected package names returned no entries (exit 0). No selected-only package resolution, install, npm audit, actual entry load, notice audit or dependency-gate RED/GREEN test performed. No attempt to bypass network restrictions. No project checkout or product dependency installed.

## Gate ledger
| Check | Status |
|---|---|
| Owner approval, exact selected candidates, exclusion of R21 | documented and approved |
| Prior runtime and three registry metadata SRI observations | P0 evidence retained |
| Fresh registry access | BLOCKED |
| Selected-only lock, resolved artifacts and all integrity values | NOT TESTED |
| Direct/transitive license texts and applicable NOTICE, scripts and advisories | NOT TESTED |
| Actual host/toolchain versions and selected entry-load checks | NOT TESTED |
| Task 0.1 validator red/green and actual evidence | NOT TESTED |
| G1 overall | BLOCKED |
| G2 AI Studio account, project runtime, browser origin/worker/storage/export | NOT TESTED, gated by G1 |

## Execution ruling and Six-Cycle review
1. Scope: no repeat broad research, no S1 or full product.
2. Architecture: preserve approved Next.js/React/TS and four conditional candidates; no silent substitution.
3. Evidence: reuse P0 only for observations it actually supports; registry metadata does not prove current package integrity/security or upstream commit equality.
4. Integrity: stop before package installation or AI Studio probe on incomplete G1; no scripts, credentials or real data.
5. Efficiency: transfer only missing Task 0.1 checks to owner's local Codex, which previously accessed npm. No new agent fan-out; do not rerun unrelated NLP/matching benchmarks.
6. Reconcile: owner already authorized G1 and S0 conditional on pass; no additional plan approval requested. Preserve approved plan unchanged, append status and exact handoff.
Relevant Superpowers executing-plans, using-git-worktrees, test-driven-development and verification-before-completion read. Actual Task 0.1 completion contract not met. No independent reviewer or local worktree execution; temporary isolated environment used for network probe and remote docs only. No S0 account actions. Continue with [execution handoff](../implementation-plans/AI-STUDIO-S0-EXECUTION-HANDOFF.md) Task 0.1, then S0 on actual G1 evidence.
