# External software and repository register

Discovery-level candidates from the ecosystem report. P0 = inspect first, P1 = next, P2 = later. No row is approved for copying, installation or integration. Each URL is a candidate from the report, not a freshly verified commit pin. Exact file paths, release SHAs, license text and tests must be recorded in individual qualification records before acquisition.

| ID | Source | Priority | Proposed disposition | Candidate component | Qualification concern |
|---|---|---|---|---|---|
| R01 | [TermKit](https://github.com/ZilaiWang/TermKit) | P0 | ADAPT / REFERENCE | Concept/lexical-entry schema, change sets, term packs, reconciliation, index compilation | Pre-alpha; inspect contracts and tests; do not fork by default |
| R02 | [Terminologue](https://github.com/gaois/terminologue) | P0 | ADAPT / REFERENCE | Concept-level multilingual entry editing, metadata and search | Inspect actual persistence and license |
| R03 | [FDA Termset Generator](https://github.com/FDA/Termset-Generator) | P0 | ADAPT / REFERENCE | Corpus mention capture, abbreviation variants, generate/review and output records | Legacy Python/scispaCy; UMLS rights separately |
| R04 | [TermitUp](https://pret-a-llod.github.io/projects/) | P0 | ADAPT / REFERENCE | Extraction/postprocessing/enrichment/disambiguation pipeline | Locate exact upstream source repository and license before code acquisition |
| R05 | [Anchovy](https://github.com/maxprograms-com/Anchovy) | P0 | ADAPT / REFERENCE | CSV/XLSX mapping, candidate extraction, TBX/TMX conversion | EPL obligations; check OpenXLIFF dependency; do not vendor wholesale |
| R06 | [OpenRefine](https://github.com/OpenRefine/OpenRefine) | P0 | ADOPT standalone candidate / REFERENCE | Facets, clustering, operation history, reconciliation | Do not rebuild its entire UI; protect personal data |
| R07 | [Wink NLP](https://github.com/winkjs/wink-nlp) | P0 | ADOPT candidate | Local English tokenizer, POS, sentence boundaries | Test scientific symbols, offsets and browser runtime |
| R08 | [Wink English model](https://github.com/winkjs/wink-eng-lite-web-model) | P0 | ADOPT candidate | English model for local pipeline | Model license and bundle size independently |
| R09 | [PyATE](https://github.com/kevinlu1248/pyate) | P1 | ADAPT / REFERENCE | C-value, Basic, Combo Basic, Weirdness | Verify formulas and runtime; compare TS implementation |
| R10 | [TermSuite](https://github.com/termsuite/termsuite-core) | P1 | REFERENCE | Morphosyntax, multiword terms, variants and specificity | Java/UIMA; do not add mandatory JVM |
| R11 | [SciSpaCy](https://github.com/allenai/scispacy) | P1 | ADOPT candidate later | Biomedical tokenization, abbreviation detection and linking | Python optional engine; model/source rights |
| R12 | [JATE](https://github.com/ziqizhang/jate) | P1 | REFERENCE | Statistical term extraction methods | Confirm correct generation and implementation language |
| R13 | [ATR4S](https://github.com/ispras/atr4s) | P2 | REFERENCE | ATE algorithm comparisons | Scala/JVM not mandatory |
| R14 | [TBXTools](https://sourceforge.net/projects/tbxtools/) | P1 | REFERENCE / ADAPT | Linguistic/statistical candidate extraction | Inspect single-word limits and license |
| R15 | [D-Terminer](https://github.com/AylaRT/D-Terminer) | P2 | REFERENCE | Supervised term extraction and ACTER labels | No assumed Turkish support |
| R16 | [OGER](https://github.com/OntoGene/OGER) | P2 | ADAPT / REFERENCE | Dictionary normalization and disambiguation | Vocabulary rights separately |
| R17 | [QuickUMLS](https://github.com/Georgetown-IR-Lab/QuickUMLS) | P2 | REFERENCE | Approximate dictionary linking | Licensed UMLS; no auto-merge |
| R18 | [MedCAT](https://github.com/CogStack/MedCAT) | P2 | REFERENCE | Clinical concept linking and annotation | Clinical domain and model packs |
| R19 | [Apache cTAKES](https://github.com/apache/ctakes/) | P2 | REFERENCE | Clinical dictionaries and entity attributes | Java and licensed resources |
| R20 | [Aho–Corasick JS](https://github.com/BrunoRB/ahocorasick) | P0 | ADOPT candidate | Multi-pattern matching | Unicode, boundaries, overlap and performance tests |
| R21 | [Aho–Corasick TS](https://github.com/jamestkelly/aho-corasick) | P0 | ADOPT candidate | Alternative matcher | Compare simple trie; confirm license |
| R22 | [Open Phrasebank](https://github.com/liuh886/open-phrasebank) | P1 | ADAPT / REFERENCE | N-gram phrase mining and rhetorical organization | Separate code and corpus licenses |
| R23 | [Termate](https://github.com/DeNederlandscheBank/termate) | P1 | ADAPT | TBX v3 import/export and validation | Check dialect and lossless mapping limits |
| R24 | [Okapi Framework](https://www.okapiframework.org/) | P1 | REFERENCE / standalone | Tikal conversions and CheckMate QA | Component licenses and Java |
| R25 | [OmegaT](https://www.omegat.org/) | P2 | REFERENCE | TMX, glossary interoperability | No full CAT system; GPL review |
| R26 | [Vale](https://github.com/vale-cli/vale) | P2 | REFERENCE / standalone | YAML lint rule patterns | Not scientific truth validator |
| R27 | [BERTalign](https://github.com/bfsujason/bertalign) | P2 | REFERENCE | Sentence alignment for EN/TR mining | GPL; segment pairs do not prove phrase equivalence |
| R28 | [wordfreq](https://github.com/rspeer/wordfreq) | P1 | ADAPT candidate | General-language contrast score | Code/data terms differ; no blanket word deletion |
| R29 | [TermIt](https://github.com/kbss-cvut/termit) | P2 | REFERENCE | SKOS concept schemes and document links | Graph stack complexity |
| R30 | [Terminator](https://github.com/translate/terminator) | P2 | REFERENCE | Glossary curation and TBX | Maintenance/license pending |
| R31 | [Glossarist](https://www.glossarist.org/) | P2 | REFERENCE | Standards-oriented concept systems | Per-component licensing |
| R32 | [LLMATE](https://github.com/AylaRT/llmate) | P2 | REFERENCE | LLM ATE evaluation | Verify reported results |
| R33 | [Text2TCS](https://github.com/Text2TCS/Term-Extraction-With-Language-Models) | P2 | REFERENCE | Model-based extraction comparisons | No model adoption yet |
| R34 | [Medical parallel corpus](https://github.com/zeliha-demircan/english-turkish-medical-parallel-corpus) | P1 | HOLD | EN/TR aligned text for phrase mining | Corpus and underlying text rights unresolved |
| R35 | [ACTER](https://github.com/AylaRT/ACTER) | P1 | ADOPT candidate | Annotated ATE benchmark | Noncommercial share-alike limits; no dental Turkish |
| R36 | [ACL RD-TEC 2.0](https://github.com/languagerecipes/acl-rd-tec-2.0) | P2 | REFERENCE | Cross-domain ATE benchmark | Verify exact repository URL; research report uses acl-rd-tec-2.0 |
| R37 | [MedMentions](https://github.com/chanzuckerberg/MedMentions) | P1 | ADAPT candidate | Biomedical mention/link benchmark | Underlying PubMed and UMLS rights |
| R38 | [BELB](https://github.com/sg-wbi/belb) | P2 | REFERENCE | Biomedical linking benchmark | Vocabulary release and rights |
| R39 | [PubTator 3](https://www.ncbi.nlm.nih.gov/research/pubtator3/) | P1 | REFERENCE / later adapter | Literature entity linking | External service privacy |
| R40 | [Sketch Engine](https://www.sketchengine.eu/guide/keywords-and-term-extraction/) | P2 | REFERENCE | Contrast corpus and collocations | Commercial; no copying |
| R41 | [Xbench](https://docs.xbench.net/user-guide/dialogs/main-window/qa/) | P2 | REFERENCE | Bilingual QA and consistency | Commercial behavior reference |
| R42 | [memoQ Qterm](https://docs.memoq.com/current/en/memoQWeb-help/mqw-qterm.html) | P2 | REFERENCE | Preferred/forbidden terms and exchange | Commercial |
| R43 | [Wordbee](https://wordbee.com/platform/features/terminology) | P2 | REFERENCE | Concept termbase and QA | Commercial |
