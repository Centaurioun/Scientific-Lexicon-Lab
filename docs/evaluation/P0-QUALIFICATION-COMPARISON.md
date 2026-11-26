# P0 candidate qualification comparison

**Date:** 2026-11-26. This is an evidence update to the [preliminary adoption matrix](../research/COMPONENT-ADOPTION-MATRIX.md), not final owner approval. See the [full report](P0-CODEX-QUALIFICATION-REPORT.md) for commands, exact package integrity values, raw results, limits and open decisions.

| Area | Candidate | Published/version evidence | Experiment result | Current classification |
|---|---|---|---|---|
| Matching | Independent indexOf oracle | In-repository, synthetic | Existing 12/12 plus 13 expanded R20 parity cases | Reference baseline |
| Matching | R20 `ahocorasick` | Upstream `374247f612a189ddb0f1cd7543495540753702fb`; npm `1.0.2`, MIT, no runtime deps | Passed expanded boundary/overlap/offset fixtures. At 100k synthetic keys: 1.896 s build, about 46.2 MB build heap delta, 1.365 ms median for the 10k-code-unit scan, versus 521.840 ms oracle median. | ADOPT candidate; boundary contract is still project-owned |
| Matching | R21 `@jimtkelly/aho-corasick` | Upstream `0548e812e0ebfcf24cd5f299d2cf1cd35b3fd58b`; npm `1.0.1`, MIT | Published tarball declares absent `index.js`; normal Node load fails. R21 fixtures and performance were not run. | HOLD exact artifact pending corrected release |
| NLP | Wink engine + English model | Upstreams R07/R08 pinned; npm `wink-nlp@2.4.0`, `wink-eng-lite-web-model@1.8.1`, MIT separately | Offline Node + browser succeeded. 25/25 token offsets reconstructed. On 6 hand-labeled synthetic spans, Wink POS grammar found 6/6 (23 predictions; P=.261/R=1.000); simple grammar found 3/6 (14 predictions; P=.214/R=.500). | ADAPT candidate for English features only; no production-quality claim |
| Browser storage | Native IndexedDB | Browser native API, loopback origin | Multi-store write/rollback, two-connection stale rejection, replay/conflict, verification guard, migration block, restore and reload checks passed. | ADOPT candidate substrate; important failure modes remain untested |
| Browser storage | Dexie | npm `4.4.7`, Apache-2.0, no runtime deps | Actual browser commit and injected rollback passed; minified distribution 96,272 B / gzip 31,036 B. | ADOPT candidate adapter; requires target app/domain qualification |
| Browser test aid | fake-indexeddb | npm `6.2.8`, Apache-2.0 | Installed in isolated temp only; not used because actual browser testing was available. | Not evaluated |
| Build compatibility | Google AI Studio Build | Current official docs and official announcement reviewed | GitHub import/sync, ZIP export, Node/npm runtime documented; project runtime/account/persistence not accessed. | Documentary compatibility only; runtime NOT TESTED |

## Gate status

| Acceptance gate | State |
|---|---|
| Existing oracle/SQLite references | **PASS** (12/12, 16/16) |
| Registry availability and pinned metadata | **PASS** for exact requested versions; R21 loadability **FAIL** |
| Matcher correctness and synthetic scale experiment | **PASS** for R20 only |
| NLP offline/browser import, POS/sentence, synthetic spans and unknown candidate generation | **PASS**, narrow fixture only |
| Native IndexedDB and Dexie transaction contract | **PASS** for tested synthetic paths |
| Actual data migration, simultaneous multi-tab write contention, quota exhaustion/denial and browser restart | **NOT TESTED** |
| AI Studio runtime and persistence | **NOT TESTED** |
| Full transitive rights/security audit | **NOT TESTED** |

All classifications are provisional. Project-wide architecture, exact boundary policy, dependency adoption and license remain for the owner to decide.
