# Component integration blueprint — proposed, no scaffolding
Date: 2026-11-26. Purpose: specify seams for AI Studio and later component adoption without prematurely implementing all modules. Read v0.2 baseline and selection dossiers first.

## One architecture, not a collection of applications
Next.js/TypeScript modular monolith remains candidate. UI depends on application use cases; domain model and policies do not import NLP, database, AI, file-format or framework-specific types. Infrastructure adapters implement narrow ports. Future optional Python tools operate on bounded, versioned payloads; no mandatory Python/JVM or remote AI for basic functions. Browser IndexedDB/Dexie is candidate storage, not final; check runtime/persistence and backup. No real data in scaffold.
 
| Proposed module | Owned contract | Reference |
|---|---|---|
| domain/terminology | Concept, Expression, ConceptRelation, Definition, DomainLink, scoped Preference, Source/Evidence, field verification | R01, R02, R31 |
| domain/phrasebank | Phrase, PhraseVariant, CommunicativeFunction, Collocation, translation candidate, evidence | R22, Manchester taxonomy |
| domain/editorial | EditorialExpression and style policy | R26/R42 |
| application/changes | ChangeSet, baseRevision, operation ID, preview, validation, approved apply, undo | R01/R06 |
| ingestion | DocumentParser -> DocumentText with original text, section spans and provenance | existing baseline |
| extraction | NlpEngine, CandidateGenerator, RegisteredMatcher, CandidateRanker, ConceptResolver | R07/R08/R21/R12/R03/R11 |
| review | Candidate/Occurrence and review state, evidence, unresolved candidates | R01/R03 |
| storage | Repository, Transaction/Revision, export snapshot and migrations | original |
| data-preparation | SourceConverter, StagingPackage, Validator, ImportPlanner | R05/R06/R01 |
| interchange | ExchangeReader/Writer, dialect/version, loss report | R02/R05/R23/R24 |
| enrichment | SourceAdapter, AIReviewProvider, EvidenceProposal | R04/R01 |
| auditing | AuditRule and non-destructive Finding | R26/R41/R42 |

Names are illustrative. Create only modules exercised by current slice; record future contracts in docs, not placeholder code/UI. Use a single terminology canonical model, not one model for every reused tool.

## Core invariants
- Stable concept and expression IDs; many forms per concept, same string can map to multiple concepts. Preferred expression is scoped, not proof of scientific truth. EN/TR partial records allowed. Original Unicode and punctuation retained; display cleaning and search keys separate. Do not collapse case, subscripts, Greek letters, digits or diacritics universally.
- Occurrence has document ID, exact original substring, start/end half-open UTF-16 offsets, section and candidates. All adapters convert their offsets explicitly, retain overlap and nested terms, reject invalid spans. Known matching is not unknown discovery. Recognize then rank/review; filter novelty only after candidate generation.
- Review distinguishes confidence, source evidence, independent verification and user preference. No model vote becomes verified automatically.
- Writes through one application change gateway: base revision comparison, stable idempotency key/batch ID, validate references/permissions/protected fields, explicit preview and approval, atomic transaction, revision and audit evidence. Undo via compensating change or validated restore; do not silently overwrite verified data. If adapter cannot guarantee atomicity, do not enable affected feature.
- JSON versioned canonical exchange; table views may be lossy, report losses; raw CSV/XLSX/TBX/TMX/AI payload never master writes. XML safe parse, bounded input, no external entities or network fetching. TMX yields staged segment pairs, not terms automatically.
- Private data stays local; opt-in AI with minimum data, API secrets server side, no arbitrary remote scripts. Empty production library, fixtures isolated.

## Integration seams and first vertical slice
1. Implement real routes/pages only for document input, extraction, review, concept library, search and export. English UI/extraction, EN/TR records.
2. Shared domain schemas, repository adapter and controlled mutation; synthetic test fixtures separated. Local text input, TXT/Markdown first; DOCX parser after safe text/offset test.
3. NlpEngine wrapper around chosen tested local library; literal matcher wrapper with case/boundary/offset policy. Candidate generator independently finds unknown terms even in empty library. No dummy success for missing adapter.
4. Exact concept lookup, review, save approved new concept or expression, search and export (TXT/MD/CSV/JSON). Preserve unknown/ambiguous cases. Test persistence and restore before real imports.
5. Add statistical ranker only after benchmark. Converter/importer then external sources. Phrasebank, TBX/TMX, AI, audits later as approved vertical slices.

## Required qualification spike before selecting libraries
Use synthetic fixtures: TNF-alpha/TNF-α/TNFα, IL-1 vs IL-11, PD ambiguous, CAL, CD4+, p53, Na+/K+-ATPase, Turkish I/İ/ı and diacritics, Greek/composed/decomposed Unicode, nested terms, loss of heterozygosity, Gram staining, et al., quoted CSV multiline and missing translations. Exact original span equality; deterministic ranking; 0 forced ambiguity merges; zero master writes from staging; stale changes and duplicates rejected; backup round-trip. Benchmark candidate matcher with reused dictionary vs simple search, measure memory/time; no invented target score. Compare Wink+candidate grammar and JATE/PyATE independently; establish measured thresholds before expansion.

## Google AI Studio division of labor
Official Google docs https://ai.google.dev/gemini-api/docs/aistudio-build-mode describe GitHub import via Add files (+); availability and docs-only repo compatibility untested. Next.js support https://blog.google/innovation-and-ai/technology/developers-tools/full-stack-vibe-coding-google-ai-studio/ . Do not assume feature available in account. Keep both controlled export/import options. Do not create framework now; after Master Design Baseline approval choose first build route.
- AI Studio: build shell and first real UI/workflows, TypeScript ports and approved adapters, validation messages, accessible review. Provide only current slice plus immutable constraints and explicit acceptance tests. Do not request it to copy entire upstream repos or preload datasets.
- ChatGPT/GitHub: maintain requirements, source pins, crosswalks, decisions, review reports and approved patches where supported; no claim of execution without evidence.
- Codex: local build/runtime dependency qualification, synthetic benchmarks, security/licensing checks, selected ports/complex transaction/offset implementations, integration branch and regression verification. 
- Each step: inspect current state; preserve previous working modules; commit small changes; no generated mock capability claimed implemented. No unapproved code acquisition. No application setup, package install or dataset download during this documentation stage.

## Next deliverables
P0 schema crosswalk, exact test matrix, package/runtime spike, choose storage after environment check, comparative gap analysis, scope optimization, Six-Cycle critical refinement, approved v1.0 design, implementation plans and first English AI Studio prompt. This blueprint is not implementation approval.
