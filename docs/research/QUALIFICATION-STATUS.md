# Static qualification status
- Registry entries covered: 43.
- Pinned source/data-document dossiers: 21.
- README-only dossiers (blob hash, not full commit): 13.
- Documentation-level dossiers: 9; some access blockers explicitly recorded.
- At the static-review snapshot, every P0 had pinned static source evidence; source inspection was bounded, no tests had run, and no dependency qualification was complete. The later runtime results are recorded at the bottom of this file and in the linked report.
- R04 TermitUp canonical repo resolved; R12 JATE Python v3 confirmed, R14 TBXTools moved to GitHub, R18 MedCAT successor redirect, R28 wordfreq frozen data vintage, R34 archive no observed license. These supersede discovery assumptions without modifying original research report.
- R22 source acquisition notes include verified Elsevier v2 CC BY 4.0 and explicit HOLDs.
- Next: approval of candidate strategy followed by small isolated spikes and architecture crosswalk. No product implementation now.

See [selection](COMPONENT-SELECTION-v0.2.md), [dossiers](../../references/repositories/dossiers/README.md) and [blueprint](../architecture/COMPONENT-INTEGRATION-BLUEPRINT-v0.1.md).

## P0 local runtime qualification update — 2026-11-26

The bounded P0 runtime task has been executed in an isolated worktree and external temporary package directory. See [candidate comparison](../evaluation/P0-QUALIFICATION-COMPARISON.md) and [full evidence report](../evaluation/P0-CODEX-QUALIFICATION-REPORT.md). R20 literal matching, Wink English token/POS in Node and browser, and synthetic native IndexedDB/Dexie transaction probes passed within stated limits. The exact R21 npm artifact fails to load because its declared entry point is absent. AI Studio compatibility is documented by official sources but not runtime-tested. These results update the previous statement that no dependency qualification was complete; they do not approve adoption, finalize the design, or authorize application implementation.
