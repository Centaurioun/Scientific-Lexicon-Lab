# S0 — AI Studio Compatibility Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Qualify the actual AI Studio environment using a disposable synthetic project.

**Architecture:** Isolated compatibility project, no product schema or app integration. G1 selected dependency review precedes package use; G2 actual browser/runtime evidence follows.

**Tech Stack:** Next.js/React/TS candidate; exact four selected packages; actual browser, Web Crypto, IndexedDB, Worker.

**Spec:** [Master Design Baseline v1.0](../../architecture/MASTER-DESIGN-BASELINE-v1.0.md). [S1 contracts](../../specifications/S1-IMPLEMENTATION-CONTRACTS-v0.1.md) where applicable.

Status: REVIEWABLE PLAN — design approved, execution pending owner plan approval and predecessor gates. File paths are planned, not existing product code.

## Global Constraints
- Approved v1.0 §12–15 govern; no automatic merge; synthetic data only until G4 and S3 safeguards; no real seed, credentials, telemetry, server transmission, AI runtime, account or external corpus. Production library starts empty.
- Next.js App Router, React, TypeScript conditional on G2; selected exact candidates wink-nlp@2.4.0, wink-eng-lite-web-model@1.8.1, ahocorasick@1.0.2, dexie@4.4.7 subject to G1/G2; no R21. Other package versions selected and recorded before use. Do not substitute silently.
- Domain independent of vendor/framework. Original scientific Unicode, case, numbers, punctuation and source spans preserved. EN/TR/shared forms; no forced concept merge, invented translation or verified scientific claim.
- All master writes use approved change gateway; fail closed; no raw import; portable backup separate from presentation exports. No fake screens or unimplemented routes. No new product-wide license.
- Actual execution and commits only after plan approval. Use isolated project/worktree and exact Git base. If AI Studio cannot execute a command, record NOT TESTED, export code, and let Codex run it locally. Do not claim pass from generated UI or prose.

## Review Focus
- Missing package entry or license (T1).
- Server-side text processing or runtime API calls (T2/T3).
- Worker unavailable or source offsets changed (T2).
- Abort falsely reports success; persistence false (T3).
- Export missing lock or wrong repo sync (T4).

---
## Precondition and execution route
Start only after owner approves this plan. G1 may be performed by local Codex using P0 evidence, without creating a product. Inspect exact selected direct/transitive dependencies and artifact integrity in an isolated directory, no lifecycle scripts unless reviewed. Use currently approved package versions only; no R21. Next/React/test tooling versions must also be reviewed, not assumed. Do not send private material. AI Studio may produce the disposable probe separately; if its automatic installs cannot honor G1, stop and use local qualification/export route instead. No GitHub sync to main. A compatible runtime is a result, not a given.

### Task 0.1: Selected artifact qualification

**Files:** Create probe/evidence/dependencies.md and probe/package.json/lock in disposable workspace; report only in docs/evaluation/S0-DEPENDENCIES.md.

**Interfaces:** Produces selected version/integrity/license/advisory matrix and G1 status; consumes P0 comparison and independent review.

- [ ] **Step 1: Write failing assertions.** Assert lock contains the four exact versions, no R21, every selected transitive license recorded or explicitly HOLD, no unresolved blocking security finding, package entry loads; use an intentionally wrong version in validator to show failure.
- [ ] **Step 2: Run red check.** `node --test probe/dependency-gate.test.mjs` — expect the new assertion to fail for absent behavior, not unrelated setup error.
- [ ] **Step 3: Implement minimal behavior.** Write dependency-gate.test.mjs and selected manifest; review registry integrity, notices and scripts; npm install --ignore-scripts only after preflight approval in authorized local environment, run npm ls and npm audit (report unavailable service honestly), record selected-only graph, actual toolchain and license obligations. No product lock or dependency install in research root.
- [ ] **Step 4: Run green check.** `node --test probe/dependency-gate.test.mjs` — all targeted assertions pass. Run earlier regression tests; record actual output and exit status. If unavailable, record BLOCKED/NOT TESTED and transfer to Codex.
- [ ] **Step 5: Checkpoint.** Commit only this task and its tests with message `research: qualify selected S0 artifacts` after diff review; if AI Studio cannot commit, export checkpoint for local commit. No merge.
### Task 0.2: Host and local NLP/matcher/worker probe

**Files:** Create disposable src/app/page.tsx, src/probe/engine.ts, src/probe/engine.worker.ts, tests/engine.spec.ts.

**Interfaces:** Produces runEngineProbe():Promise<ProbeResult> (status, observations, errors), browser-only public API calls.

- [ ] **Step 1: Write failing assertions.** assert source.slice(start,end)===surface for TNF-α, NF-κB, CD4+ and 🧪 preceding term; assert IL-1 not matched inside IL-11; assert worker returns same known matches as main thread; assert no network text/API call, no false PASS on thrown error.
- [ ] **Step 2: Run red check.** `npm run test:e2e -- tests/engine.spec.ts` — expect the new assertion to fail for absent behavior, not unrelated setup error.
- [ ] **Step 3: Implement minimal behavior.** Use actual Wink public API + English model, R20 inclusive offsets adapter and native Worker where supported; explicitly report fallback and measurement if worker unavailable. Observe actual browser, framework versions, client bundling, dev/build output. No production candidate grammar.
- [ ] **Step 4: Run green check.** `npm run test:e2e -- tests/engine.spec.ts` — all targeted assertions pass. Run earlier regression tests; record actual output and exit status. If unavailable, record BLOCKED/NOT TESTED and transfer to Codex.
- [ ] **Step 5: Checkpoint.** Commit only this task and its tests with message `research: probe local engine and worker` after diff review; if AI Studio cannot commit, export checkpoint for local commit. No merge.
### Task 0.3: Browser persistence and abort probe

**Files:** Create src/probe/storage.ts, tests/storage.spec.ts.

**Interfaces:** Produces runStorageProbe():Promise<ProbeResult>; consumes isolated DB name, synthetic rows only.

- [ ] **Step 1: Write failing assertions.** assert two stores commit both; injected error aborts both and returns failure; reload same origin restores row; persistence result is recorded as actual true/false/unavailable; synthetic backup restored to clean test DB and malformed backup rejected; no success on denied storage.
- [ ] **Step 2: Run red check.** `npm run test:e2e -- tests/storage.spec.ts` — expect the new assertion to fail for absent behavior, not unrelated setup error.
- [ ] **Step 3: Implement minimal behavior.** Use Dexie actual browser transactions and explicit failure cases, record origin and actual persistence outcome; false not G2 failure; no claims about G4. Delete disposable probe database on explicit reset.
- [ ] **Step 4: Run green check.** `npm run test:e2e -- tests/storage.spec.ts` — all targeted assertions pass. Run earlier regression tests; record actual output and exit status. If unavailable, record BLOCKED/NOT TESTED and transfer to Codex.
- [ ] **Step 5: Checkpoint.** Commit only this task and its tests with message `research: probe browser storage and recovery` after diff review; if AI Studio cannot commit, export checkpoint for local commit. No merge.
### Task 0.4: Export and gate report

**Files:** Create docs/evaluation/S0-AI-STUDIO-RESULTS.md (research repo); retain disposable export outside main; test/check-export.mjs in probe.

**Interfaces:** Consumes actual build and test logs, package lock, export artifact; produces G1/G2 PASS/FAIL/BLOCKED/NOT TESTED per item.

- [ ] **Step 1: Write failing assertions.** assert exported artifact includes package.json, lock, source and test files and contains no credentials/private data; verify no change to main. If export unavailable, report blocked rather than fake artifact.
- [ ] **Step 2: Run red check.** `node --test test/check-export.mjs` — expect the new assertion to fail for absent behavior, not unrelated setup error.
- [ ] **Step 3: Implement minimal behavior.** Run actual npm run build/typecheck/test:e2e where available; record commands, exit codes and origin, exact package versions and worker, privacy, transaction and export observations. Download ZIP or controlled separate branch; inspect local copy. If AI Studio cannot run checks, Codex performs them on exported project; mark G2 pending until verified.
- [ ] **Step 4: Run green check.** `node --test test/check-export.mjs` — all targeted assertions pass. Run earlier regression tests; record actual output and exit status. If unavailable, record BLOCKED/NOT TESTED and transfer to Codex.
- [ ] **Step 5: Checkpoint.** Commit only this task and its tests with message `research: record actual S0 compatibility evidence` after diff review; if AI Studio cannot commit, export checkpoint for local commit. No merge.

## Stop gate
Do not start S1 when required G1/G2 evidence is FAIL/BLOCKED/NOT TESTED. If negative persistence grant only, record G4 risk. No material fallback without owner review. Submit report and export/checkpoint, not a product. S1 plan remains conditional until actual environment confirmed.
