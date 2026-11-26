# Component adoption matrix — preliminary
Status: proposed, based on discovery report; no code-level audit, benchmark, license clearance or adopted dependency is claimed.

| Capability | Inspect first | Reuse mode candidate | Project-owned responsibility |
|---|---|---|---|
| Concept/term schema | R01, R02 | Reference / adapt targeted model | Stable IDs, ambiguity, bilingual preferences, provenance |
| Controlled changes | R01 | Reference ChangeSet design | Revision compare, idempotency, atomic application, undo |
| Local English NLP | R07, R08 | Dependency after tests | Candidate spans, scientific notation and scope |
| Multi-pattern lookup | R20, R21 | Dependency or simple trie | Boundary and overlapping-span semantics, concept resolution |
| Scientific term discovery | R03, R09, R10, R11 | Algorithm reference; optional Python engine | Unified output, unknown term discovery, evidence and review |
| Data preparation | R06, R05 | Standalone OpenRefine; targeted adapter patterns | Strict versioned import schema, staging and preview |
| Enrichment | R04, R39 | Pipeline reference and optional source adapters | Field-level proposals, source evidence, no autonomous verified writes |
| Phrase mining | R22, R27, R34 | Adapt after rights review | Separate phrase records, rhetorical function, bilingual alignment validation |
| Vocabulary packs | MeSH / OBO / SPECIALIST | Source adapters | Preserve external IDs/version and personal approval separation |
| TBX and TMX | R05, R23, R24, R25; official TBX schemas | Standards and selected parsers | Dialect scope, loss reporting, safe XML parsing |
| Writing/translation QA | R24, R26, R41 | Rule patterns and external comparison | Concept-aware user preferences and non-destructive findings |
| Evaluation | R35–R38, R32 | Permitted benchmarks | Owner-specific holdout corpus, precision/recall, workload reduction |
| External AI review | No qualified full solution | BUILD | Versioned exchange, task/record ID matching, independent responses, conflict queue |

## Acquisition rule
For each proposed component, inspect the upstream pinned tree and tests, record exact file paths and commit SHA, verify code/data/model license and transitive dependencies, run minimal isolated synthetic-data spike, document alternatives and risks, then recommend dependency, adapter, standalone tool, selective vendoring, port, reference, or rejection. Do not copy entire repositories just to preserve links. No public redistribution of restricted assets. A public repository is not equivalent to a reuse license.

## Foundation options to compare
1. Keep the proposed Next.js/TypeScript application with local browser storage and optional Python engine later.
2. Adopt selected TermKit/Terminologue components behind adapters.
3. Fork an existing platform only if fit, maintenance and scope outweigh integration costs.

Option 1 remains the working proposal, not final approval. TermKit pre-alpha and legacy stacks require qualification first. No selected source files or exact upstream revisions have been established yet.

## P0 runtime qualification update — 2026-11-26

The preceding matrix is the discovery-stage snapshot. Runtime findings now appear in [P0 qualification comparison](../evaluation/P0-QUALIFICATION-COMPARISON.md) and [full qualification report](../evaluation/P0-CODEX-QUALIFICATION-REPORT.md); these remain proposals, not owner-approved adoption decisions.

| Capability | Runtime evidence | Provisional recommendation after spike |
|---|---|---|
| Literal matching | R20 `ahocorasick@1.0.2` passed 13 synthetic parity fixtures and matched the oracle in the measured dictionary sizes. R21 `@jimtkelly/aho-corasick@1.0.1` cannot load from its published tarball because its declared `index.js` is absent. | R20 **ADOPT candidate** behind project-owned boundary rules. R21 exact artifact **HOLD** pending correctly packaged release and retest. |
| English NLP | Wink engine/model ran offline in Node and a browser bundle; all synthetic token spans reconstructed. Six annotated synthetic terms were recalled, with 23 candidate spans and 0.261 precision. | Wink **ADAPT candidate** for English token/POS features only. No production ATE, Turkish coverage, or verified term output. |
| Browser storage | Native IndexedDB and Dexie transaction/rollback, replay, conflict, stale revision, verified-field guard, restore, blocked upgrade and reload checks passed using synthetic records in Brave. Persistent-storage grant returned false. | Native IndexedDB and Dexie **ADOPT candidates**, pending actual schema, simultaneous tabs, migration, quota/denial and deployed-origin qualification. |
| Google AI Studio | Official docs describe GitHub import/sync, ZIP export and npm/Node runtime; runtime/account not opened. | **HOLD** runtime compatibility conclusion; keep export-then-engineer path and perform an owner-authorized empty-project probe later. |
