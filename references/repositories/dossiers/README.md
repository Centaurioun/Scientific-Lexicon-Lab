# Component qualification dossiers — 2026-11-26
All 43 existing registry entries are covered individually. Evidence levels: 21 pinned source/data-document inspections; 13 README-level inspections with blob hashes, not pinned code revisions; 9 documentation-level records (including explicit access blockers). No candidate is fully qualified by executable tests or approved for copying.

| ID | Source | Evidence | Recommended disposition |
|---|---|---|---|
| [R01](R01.md) | TermKit | source | ADAPT schemas selectively / REFERENCE core architecture |
| [R02](R02.md) | Terminologue | source | REFERENCE UX / ADAPT targeted interchange mapping |
| [R03](R03.md) | FDA Termset Generator | source | ADAPT occurrence/variant workflow / REFERENCE UI |
| [R04](R04.md) | TermitUp | source | REFERENCE pipeline; ADAPT adapter patterns only |
| [R05](R05.md) | Anchovy | source | REFERENCE mapping and parsers; standalone conversion or selected dependency candidate |
| [R06](R06.md) | OpenRefine | source | ADOPT standalone workflow candidate / REFERENCE in-app minimum |
| [R07](R07.md) | Wink NLP | source | ADOPT dependency candidate for initial English pipeline |
| [R08](R08.md) | Wink English web model | source | ADOPT dependency candidate coupled to R07 |
| [R09](R09.md) | PyATE | source | REFERENCE formulas / optional offline comparator; compete with R12 |
| [R10](R10.md) | TermSuite | source | REFERENCE term grammar, variants and configurable ranking |
| [R11](R11.md) | SciSpaCy | source | ADOPT optional Python dependency candidate; REFERENCE abbreviation/tokenizer |
| [R12](R12.md) | JATE v3 | source | PROMOTE to P1 primary statistical comparator / ADAPT published algorithms |
| [R13](R13.md) | ATR4S | readme | REFERENCE / defer |
| [R14](R14.md) | TBXTools | docs | REFERENCE / compare R04 bundled approach |
| [R15](R15.md) | D-Terminer | readme | REFERENCE / defer |
| [R16](R16.md) | OGER | readme | REFERENCE / conditional comparator |
| [R17](R17.md) | QuickUMLS | readme | REFERENCE / defer licensed comparator |
| [R18](R18.md) | MedCAT / CogStack NLP | readme | REFERENCE / defer |
| [R19](R19.md) | Apache cTAKES | readme | REFERENCE / defer |
| [R20](R20.md) | Aho–Corasick JS | source | ADOPT candidate fallback / comparator |
| [R21](R21.md) | Aho–Corasick TS | source | PREFERRED dependency candidate, pending spike |
| [R22](R22.md) | Open Phrasebank | source | ADAPT offline mining; prioritize licensed corpus; HOLD restricted/unclear collections |
| [R23](R23.md) | Termate | source | ADAPT candidate for optional standalone TBX validator/converter |
| [R24](R24.md) | Okapi Framework / CheckMate | docs | REFERENCE / optional standalone later |
| [R25](R25.md) | OmegaT | docs | REFERENCE / standalone interoperability target |
| [R26](R26.md) | Vale | source | REFERENCE rule model / standalone optional |
| [R27](R27.md) | BERTalign | source | REFERENCE / optional separate tool, not embedded |
| [R28](R28.md) | wordfreq | source | ADAPT optional contrast-frequency feature, not core blocker |
| [R29](R29.md) | TermIt | readme | REFERENCE semantic relations and document evidence |
| [R30](R30.md) | Terminator | source | REFERENCE only |
| [R31](R31.md) | Glossarist | docs | REFERENCE / investigate JS SDK only if exchange gap |
| [R32](R32.md) | LLMATE | readme | REFERENCE evaluation design |
| [R33](R33.md) | Text2TCS | readme | REFERENCE / defer |
| [R34](R34.md) | English–Turkish Medical Parallel Corpus | source | HOLD data ingestion; high-value reference |
| [R35](R35.md) | ACTER | readme | ADOPT candidate for allowed evaluation only |
| [R36](R36.md) | ACL RD-TEC 2.0 | readme | REFERENCE / conditional cross-domain benchmark |
| [R37](R37.md) | MedMentions | readme | ADAPT benchmark candidate |
| [R38](R38.md) | BELB | readme | REFERENCE / defer |
| [R39](R39.md) | PubTator 3 | docs | REFERENCE / optional source lookup later |
| [R40](R40.md) | Sketch Engine | docs | REFERENCE comparative behavior |
| [R41](R41.md) | Xbench | docs | REFERENCE QA workflow |
| [R42](R42.md) | memoQ Qterm | docs | REFERENCE UX and preference rules |
| [R43](R43.md) | Wordbee | docs | REFERENCE / low priority |

This supersedes the discovery-only matrix as a qualification proposal, not as an approved final architecture. Original reports and register preserved. Read [integration blueprint](../../../docs/architecture/COMPONENT-INTEGRATION-BLUEPRINT-v0.1.md) and [selection summary](../../../docs/research/COMPONENT-SELECTION-v0.2.md).
