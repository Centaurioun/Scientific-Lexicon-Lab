# P0 reference experiments — 2026-11-26
Status: executed independent synthetic reference checks; upstream package and browser storage qualification BLOCKED in this environment. This is not an application implementation or a clinical NLP benchmark.

## Environment and commands
Node 22.16.0, npm 10.9.2; Python 3.13.5, SQLite 3.46.1; Chromium 144.0.7559.96. Local isolated temporary directory; no project or private data; no third-party code copied.
- node tests/qualification/p0/exact-match-oracle.mjs
- python tests/qualification/p0/sqlite-reference.py
Original executed file Git blob hashes: exact-match-oracle b9eea5dc4a900b8ab4a6ed210ae7976f2484a782; SQLite 005c0859f8c1aaedc766a2a30521afbe5df6a0c1. Verify uploaded files against these hashes before relying on reproduction.

## Observed output
```text
PASS aliases
PASS digits
PASS ambiguity
PASS nested
PASS symbols
PASS case
PASS turkish-boundary
PASS greek-boundary
PASS combining
PASS surrogate
PASS internal-words
PASS empty-library
12/12 exact-match oracle cases passed
PASS empty
PASS stage-isolated
PASS one-concept-many-expressions
PASS homograph-multiple-concepts
PASS missing-translation
PASS foreign-key
PASS apply
PASS retry
PASS different-payload
PASS stale
PASS abort
PASS atomic
PASS two-connections-stale
PASS verified-field-unchanged
PASS backup-roundtrip
PASS reopen
16/16 SQLite reference checks passed
```

## Meaning and limitations
The exact-match oracle uses case-sensitive indexOf, Unicode letter/mark/number/underscore adjacent boundaries, literal registered aliases and half-open UTF-16 offsets. It is a deliberately slow correctness baseline, NOT Aho–Corasick, NLP, or complete scientific boundary policy. An empty dictionary returns zero known hits; unknown discovery is a different test, not demonstrated here. Ambiguous PD returns two associations, not two independent occurrences; production grouping remains to test. Combining marks are preserved exactly; canonical equivalence and context-sensitive normalization are not implemented. Hyphen/plus adjacency, punctuation, Turkish inflections, gene-specific case and other edge cases need additional policy/fixtures. No speed/memory or extraction accuracy claim.

SQLite reference tests relational FK, multiple expressions, distinct concepts with same surface, partial language, separate staging, atomic changes, idempotent retry/key collision, stale revision, deliberate constraint failure and rollback, sequential stale write via two connections, untouched existing verified row, binary backup and reopen. This is not a general verified-field update policy test, true parallel-tab concurrency, portable JSON restore, schema migration, durability after crash, or IndexedDB/Dexie qualification. SQLite alternative is viable at reference level; not selected for the browser-first release.

## Blocked attempts
- npm view wink-nlp version --fetch-retries=0 --fetch-timeout=5000 and npm view @jimtkelly/aho-corasick version ... both failed EAI_AGAIN resolving registry.npmjs.org. None of wink-nlp, wink-eng-lite-web-model, @jimtkelly/aho-corasick, ahocorasick, dexie, fake-indexeddb or Node playwright/puppeteer was installed. No package test or benchmark ran.
- Python Playwright successfully launched Chromium, but navigating to an isolated loopback test page failed net::ERR_BLOCKED_BY_ADMINISTRATOR. No IndexedDB transaction ran; do not bypass environment policies. Browser storage remains unverified.
- No real user data, no npm install, no benchmark datasets and no app scaffolding. No claim about AI Studio runtime, actual package registry release availability or package compatibility.

Next: execute the bounded [Codex qualification task](../implementation-plans/P0-CODEX-QUALIFICATION.md) in an authorized local environment. Keep blocked gates open.

## Follow-up status — 2026-11-26

The blocked status above records the earlier environment and remains as historical evidence. The follow-up runtime qualification has now run on a separate branch; see [P0 candidate comparison](P0-QUALIFICATION-COMPARISON.md) and [full report](P0-CODEX-QUALIFICATION-REPORT.md). R20 matcher and real-browser IndexedDB/Dexie tests ran successfully within stated limits; R21's published artifact failed to load. Do not treat the earlier block as current for those specific experiments.
