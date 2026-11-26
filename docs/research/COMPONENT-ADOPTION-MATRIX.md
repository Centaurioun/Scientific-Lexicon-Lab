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
