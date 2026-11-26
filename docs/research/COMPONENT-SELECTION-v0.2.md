# Component selection — static qualification v0.2
Date: 2026-11-26. Working proposal, not approved implementation.

## Main decisions
- Keep the Next.js/TypeScript local-first direction (proposed); do not fork TermKit or Terminologue. Use TermKit model/changes/evidence as the architectural reference and Terminologue as the concept-editor/interchange UX reference. Adapt a minimal subset only after explicit crosswalk and tests.
- Wink NLP + matching English model are the preferred general NLP dependency pair pending compatibility and scientific fixture tests.
- R21 TypeScript Aho–Corasick is the preferred matching candidate, R20 is fallback; compare with simple indexed lookup. R21 ASCII boundary check must not be used as universal EN/TR scientific policy. Only one matcher in first release.
- JATE v3 is promoted as primary statistical comparator (Python rewrite with multiple algorithms, corpus and evaluation), PyATE as second reference, TermSuite for variant/grammar pipeline. Choose by measured results; avoid three engines. C-value/NC-value defaults are not approved weights.
- FDA and SciSpaCy: optional biomedical adapter and occurrence/abbreviation reference, not universal ATE. No forced UMLS dependency.
- OpenRefine: standalone helper for legacy data, not an embedded full spreadsheet app. Anchovy and Terminologue/Termate: mapping and format references. Prefer native small strict importer to a lossy intermediate or Electron/Java dependency.
- TermitUp: source-adapter and enrichment pipeline pattern, not full Flask service. AI review and field-level evidence remain original project responsibility.
- Open Phrasebank: separate offline mining and source provenance; Elsevier OA CC-BY primary corpus preferred to blindly importing ready-made lists. Do not reuse unsafe downloading/default filters. Manchester/BAWE and unclear datasets HOLD pending rights.
- Okapi/OmegaT/Vale/Xbench/memoQ: interoperability and auditor UX references, later and standalone where appropriate.
- BERTalign: optional external alignment, not an embedded GPL dependency or full TM. 
- wordfreq: optional contrast feature; 2021 vintage, separate share-alike data.
- ACTER/MedMentions/ACL RD-TEC/BELB: evaluation, not personal library seed. Separate ATE and NER/linking metrics; independent owner-labeled dental holdout.

## Status by capability
| Capability | Lead | Alternative | Mode | Initial scope |
|---|---|---|---|---|
| Concept/Expression/Source/Evidence | R01 | R02/R31 | schema crosswalk + original TS domain | core |
| ChangeSet and import preview | R01 | R06/R05 | design reference + original transaction | core write boundary |
| General NLP | R07/R08 | baseline tokenizer | dependency candidate | first extraction slice |
| Literal matching | R21 | R20/simple trie | dependency candidate | first library matching |
| Statistical rankers | R12 | R09/R10 | selected formulas or optional worker | after baseline |
| Biomedical recognition | R03/R11 | R16/R17/R18/R19 | optional adapter | later |
| Converter | R05/R06 | R02 | standalone / reference | import stage |
| Terminology resources | MeSH/SPECIALIST | OBO/UMLS opt-in | versioned source adapters | later seed, not auto verified |
| Enrichment | R04 | R39 | provider port and evidence | later |
| Academic phrase mining | R22 | R27/R34 | offline tool + reviewed import | later |
| TBX/TMX | R23/R05 | R02/R24/R25 | dialect-specific parsers/validation | later |
| Academic and translation QA | R26/R41/R42 | R24 | declarative rules and original concept checks | later |
| Evaluation | R12/R35/R37 | R36/R38/R32 | allowed benchmarks + synthetic and owner holdout | early fixture tests |
| AI consensus and external exchange | project original | R01 change-set and R32 eval | BUILD | later |

## Evidence and limits
43 registry dossiers: 21 pinned source/data-document inspections, 13 README-level, 9 documentation-level. Pinned source inspection does not equal complete code audit. Upstream licenses read for primary candidates; transitive/model/dataset rights remain open. Some external pages had fetch errors; explicit in dossier. No benchmark, installation, vendor copy, production dataset, model or app code. No final approval of dependency versions or porting. See dossiers for exact SHA/path and exclusions.

## Priorities before first build
P0 qualification spike: schema crosswalk R01/R02; R07+R08; R20/R21 vs simple matcher; transaction invariants; source-data privacy. P1 only after working slice: R12/R09 ranker comparator, R03/R11, R05/R06, R04 and R22. Remaining dossiers stay in reference backlog; do not expand implementation scope to exhaust catalogue.
