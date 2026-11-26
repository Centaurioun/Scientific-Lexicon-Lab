# Master design final review — six cycles and builder check
Date: 2026-11-26. Review basis: rc1 at d890563daeb37df7b89d70f56f20efdbe3ef7c91, consolidated brainstorming v0.2, 43 dossiers, P0 crosswalk, Codex report 9b07151, previous independent evidence review. This is design review, not a rerun of P0. Relevant Superpowers brainstorming, using-superpowers, review, verification guidance consulted; Writing Plans guidance inspected for next stage but no implementation plan executed. No separate dedicated Six-Cycle skill found; applied explicit six-cycle method. No fresh general-purpose subagent tool available, so builder check is self-review (not independent).

| Cycle | Weakness challenged | Refinement in rc2 | Disposition |
|---|---|---|---|
| 1 Scope | Wide vision can turn first prompt into full platform | S0 disposable; S1a–c working increments; later module boundaries; no placeholders or real seed | Design resolved; owner approval pending |
| 2 Semantics | Known surface mistaken for concept identity; accepted candidate mistaken for verified fact | Distinct form/meaning/verification, atomically create concept+first form, independent IDs and ambiguous results, explicit retention policy | Design resolved; executable schema in plan |
| 3 Evidence and reuse | P0 could be overstated; fork/full tool unnecessary | Compare fork/custom/desktop; R20/Wink/Dexie conditional; R21 HOLD; selected-only licensing, exact package gate | Choice proposed; actual app/browser tests pending |
| 4 Failure and integrity | Test probe catches errors loosely; backup not consistent; preview storage unreliable | Fail closed, protected all paths, consistent backup, empty-target restore, no private data before G4, no server fallback | Design resolved; actual repository tests pending |
| 5 Delivery and efficiency | One giant AI Studio prompt or testing every future feature now | S0 then S1a library, S1b extraction, S1c exchange/backup; risk-based G0–G6; no repetitive research | Design resolved; execution plan after approval |
| 6 Builder challenge | Prior design left scope, export semantics, retention and fallback ambiguous | Define retention opt-in, exports versus backup, approved operations and disabled dangerous paths, conditional gates; preserve earlier reports | Review candidate ready for owner; no external reviewer claimed |

## Builder check (self-review)
1. Does builder know which product to create? Yes: local-first English discovery and EN/TR concept library, synthetic only, no full CAT, no real seed. S0 disposable; S1a–c complete first slice.
2. Can builder select storage or transmit data if AI Studio fails? No silent fallback; report and owner review for material host/storage changes. R20/Wink/Dexie conditional candidates, not permission to bypass G1.
3. Does builder know which records are canonical, and how to handle ambiguous forms and accepted proposals? Yes at design level; exact schema, serialization, interfaces and task tests are intentionally assigned to Writing Plans. No semantic auto-merge.
4. Does saving terminology imply saving manuscript? No; session-only default, explicit consent for retention and deletion, clear unavailable evidence.
5. Is JSON list export a full backup? No; consistent full persisted state separately versioned and restored to empty target only; derived caches excluded.
6. When does real data become acceptable? Only after actual G3/G4 and S3 intake safeguards plus rights. No quota/eviction guarantee.
7. What must owner decide? Approve final candidate and initial scope; name/license not required to start synthetic probe and remain open. Later material decisions return for approval. No additional unanswered product question is necessary for this approval; engineering details and tests are explicitly assigned to next planning stage.

## Verification boundaries
No software build/test executed in this turn, no independent external builder check and no final dependency security/rights audit. Prior P0 evidence is unchanged. This review claims only consistency of design decisions against read sources and identifies gates, not app readiness. Before claiming documentation publication verify GitHub branch/tree and diff; before implementation use approved plan and actual tests.
