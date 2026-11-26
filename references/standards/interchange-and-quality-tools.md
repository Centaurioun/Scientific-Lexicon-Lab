# 7. Interchange, CAT tools and writing QA

| Candidate | Relevant behavior | Decision |
|---|---|---|
| [TBX developer resources](https://www.tbxinfo.net/developer-resources/) | Core schema, TBX-Basic dialect schemas and validation resources including XSD/RNG/Schematron | **ADOPT standard**; test declared dialect/version, do not promise lossless generic TBX round-trip |
| [Termate](https://github.com/DeNederlandscheBank/termate) | TBX v3 terminology use and generation; OntoLex conversion | **ADAPT candidate later**; Python, MIT, beta; not native first slice |
| [Anchovy](https://github.com/maxprograms-com/Anchovy) | Monolingual term candidates with frequency/length control, bilingual XLIFF candidates, CSV/XLSX mapping, TBX/TMX conversion | **REFERENCE / ADAPT**; EPL-1.0, Node desktop plus OpenXLIFF dependency; source can be built, official installers require subscription after trial. GlossML is intentionally simpler than full concept data |
| [Okapi Framework](https://www.okapiframework.org/), [CheckMate](https://okapiframework.org/wiki/index.php/CheckMate) | Tikal format conversion; bilingual QA for TMX/XLIFF and other formats; source/target pattern checks | **REFERENCE / use as standalone later**; Java runtime, verify component licenses; avoid importing entire framework |
| [OmegaT manual](https://omegat.sourceforge.io/manual-latest/en/chapter.appendices.html), [resources](https://www.omegat.org/resources) | CAT glossary TSV/CSV/TBX 2; TMX workflows, fuzzy matching, reusable translation memory | **REFERENCE / external compatibility target**; version/dialect and GPL obligations to review; no full CAT integration |
| [memoQ term base editing](https://docs.memoq.com/current/en/Workspace/edit-term-base-entry.html) | Multiword variants, case/morphology handling, forbidden target terms | **REFERENCE** for scoped preferred/nonpreferred usage; not scientific identity |
| [Xbench QA](https://docs.xbench.net/user-guide/dialogs/main-window/qa/) | Source/target consistency checks, configurable case sensitivity | **REFERENCE** for later bilingual auditor; not open-source code adoption |
| [Vale](https://github.com/vale-cli/vale), [docs](https://docs.vale.sh/) | YAML prose lint rules, substitution and markup-aware checking | **REFERENCE / optional standalone integration**; MIT Go tool. Good pattern for terminology style profiles, not a semantic scientific verifier |

Use TBX for terminological interchange, TMX for translation segment interchange/mining, and versioned JSON for rich internal exchange. A complete TermForge backup has fields TBX/TMX may not represent. Standard exports must report unsupported metadata and retain the full native package. For proprietary SDLTM/SDLTB formats, prefer exporting through licensed CAT tools to TMX/TBX rather than reverse-engineering now. XLIFF/SDLXLIFF remain later compatibility items. Do not confuse file-format support with full semantic equivalence.

---
Extracted from the [ecosystem research report](../../docs/research/TermForge_Ecosystem_Research_v0.1.md), dated 2026-11-26. This is a discovery-level record, not an approved adoption or current source-code audit. Exact revisions, rights, compatibility and runtime verification remain pending. No third-party artifacts are included.
