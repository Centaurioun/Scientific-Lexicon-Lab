# Current-state handoff — 2026-11-26
Repository: Centaurioun/Scientific-Lexicon-Lab (public, provisional). Product name TermForge provisional. Initial repository commit 559da83ed20b4cdc6411638a0e64f01d151b807d.

Read in order:
1. [Root AGENTS](../../AGENTS.md)
2. [Consolidated baseline v0.2](../brainstorming/TermForge_Consolidated_Brainstorming_Baseline_v0.2.md) — main pre-research design.
3. [Earlier baseline v0.1](../brainstorming/TermForge_Brainstorming_Baseline_v0.1.md) — historical context.
4. [Ecosystem report](../research/TermForge_Ecosystem_Research_v0.1.md) — discovery evidence.
5. [Owner directions](../requirements/OWNER-DIRECTIONS.md), [decision register](../decisions/DECISION-REGISTER.md), [source index](../../references/repositories/INDEX.md).
6. [Adoption matrix](../research/COMPONENT-ADOPTION-MATRIX.md) and [deep inspection plan](../research/DEEP-INSPECTION-PLAN.md).

Next task: source-code level qualification of P0 candidates. Do not implement or import third-party material merely because a candidate is registered. Report exact files, pinned commits, licenses, test evidence, and adoption recommendation. After qualification, reconcile with baseline, refine and seek owner approval.

No product code, production database, private corpus, credentials, third-party code or datasets are part of this documentation stage. Earlier Codex report noted a malformed local injected Git configuration that prevented completing its ignore check; GitHub remote verification does not resolve that local issue. No local filesystem operations are performed by this documentation change.

## Static qualification update — 2026-11-26
All 43 registry entries now have individual dossiers in references/repositories/dossiers. 21 pinned source/data-document, 13 README-only, 9 documentation-level. Read [qualification status](../research/QUALIFICATION-STATUS.md), [selection v0.2](../research/COMPONENT-SELECTION-v0.2.md), [phrasebank data acquisition](../research/PHRASEBANK-SOURCE-ACQUISITION.md) and [integration blueprint](../architecture/COMPONENT-INTEGRATION-BLUEPRINT-v0.1.md). Next: P0 targeted synthetic qualification spikes and schema crosswalk, then gap analysis and final design approval. No tests or external code/data acquisition performed. Earlier 'next task' above is historical; this update supersedes it.

## P0 reference qualification update
Independent Node exact matching oracle 12/12, SQLite reference 16/16 in isolated environment. npm registry DNS unavailable and Chromium local navigation denied; actual packages and IndexedDB not tested. Read [reference evidence](../evaluation/P0-REFERENCE-EXPERIMENTS.md), [schema crosswalk](../architecture/P0-DOMAIN-CROSSWALK-v0.1.md), [interim review](../architecture/P0-SIX-CYCLE-REVIEW-v0.1.md). Next execute [local Codex task](../implementation-plans/P0-CODEX-QUALIFICATION.md) on a separate unmerged branch, then reconcile evidence and seek final design approval. No app, real data or external code added.
