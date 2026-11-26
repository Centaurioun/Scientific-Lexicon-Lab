# TermForge — Existing Solutions, Open-Source Ecosystem & Dataset Research

**Date:** 2026-11-26  
**Version:** 0.1 — desk-research report; not an implementation specification  
**Design reference:** `TermForge_Consolidated_Brainstorming_Baseline_v0.2.md`, particularly §§2–9, 11–13 and 15–17.  
**Scope:** identify reusable existing implementations, algorithms, data and standards, compare them with the agreed design, and recommend a bounded adoption strategy. No new product scope is proposed here.

## 1. Executive findings

There is substantial prior art for almost every individual TermForge capability. The strongest architectural match identified is **TermKit**, which already describes concept-first multilingual entries, evidence, semantic change sets, conflict-aware imports, portable packs and compiled deterministic matching. Its pre-alpha status and Python/React/FastAPI runtime make it a particularly useful reference, not an automatically suitable application foundation. **Terminologue** is an established MIT-licensed concept-oriented termbase candidate. **FDA Termset Generator**, **TermitUp**, **OGER**, **SciSpaCy** and **TermSuite** cover much of the extraction and enrichment problem. **OpenRefine** provides a ready-made standalone data-cleaning environment that can help consolidate legacy lists before import. **Anchovy**, **Okapi** and professional CAT tools offer existing interchange and QA patterns. **Open Phrasebank** demonstrates corpus-derived phrase discovery. The **TRENCARD** cardiology corpus and a 2025 English–Turkish medical parallel corpus are unusually relevant to the planned Phrasebank.

No reviewed product was shown to deliver the full combination of local-first English scientific extraction, a personally governed EN–TR concept database, distinct academic phrase/editorial libraries, safe batch import, provider-independent AI review exchange, and the agreed development constraints. This is a limited-search conclusion, not a proof that no such product exists. A complete CAT application or a full biomedical NLP platform is not necessary for the first release.

**Recommended direction:** retain the proposed modular TypeScript/Next.js first release; adopt appropriate small native dependencies after compatibility tests; borrow proven workflows rather than copying entire applications. Evaluate Python extraction engines as offline reference baselines and later optional adapters. Reassess whether adapting TermKit or Terminologue is better than building the termbase before freezing the architecture. Do not populate production data yet.

## 2. Method, evidence and decisions

The review reopened the v0.2 design and used GitHub repository documentation, official software/standards and dataset pages, scientific publications and Reddit practitioner discussion. It covered the primary research categories specified in §15: concept management, automatic term extraction (ATE), biomedical NLP, EN–TR sources, academic phraseology, CAT interchange, data preparation, QA, and benchmarks. Evidence is from publicly accessible documentation rather than executed software. The links in each table are the primary research trail; exact versions are recorded where the source explicitly identified them. A missing license or unverified maintenance date is not assumed favorable.

- **ADOPT candidate:** native dependency, standard or data source that is a good fit, subject to pinning, license and functional checks.
- **ADAPT candidate:** reuse a bounded implementation or adapter only after inspection and integration proof.
- **REFERENCE:** use design, algorithm, documented behavior or external standalone tool; do not assume code reuse.
- **BUILD:** TermForge-specific glue or requirement not adequately satisfied by reviewed software.
- **REJECT / HOLD:** unsuitable for the current scope or blocked by risk/rights; a hold is not a permanent rejection.

All recommendations are provisional. A repository README establishes a documented feature, not verified behavior. No repository was cloned or executed; no model or package was installed; no dataset was downloaded or sampled; no benchmark or cost test was performed. Code, pretrained models, corpus text and terminology data may each have different licenses. This document does not grant permission to copy any resource. Current release/commit and transitive dependency checks are explicit pre-adoption gates.

## 3. Concept-centric terminology management — closest alternatives

| Candidate and source | Existing capabilities relevant to v0.2 | Runtime / rights / maturity | Decision |
|---|---|---|---|
| [TermKit](https://github.com/ZilaiWang/TermKit) | Language-neutral concept; multiple BCP 47 lexical entries; definitions, domains, relations and evidence; draft semantic changes; language/domain review; CSV/XLSX mapping; TBX/SKOS normalization; OpenRefine reconciliation; FTS5 and Aho–Corasick; versioned packs | Python 3.11+, FastAPI/React, SQLite derived workspace; canonical YAML/JSONL. MIT per repository. Explicitly pre-alpha, TermSpec 0.2; compatibility not guaranteed before 1.0 | **ADAPT / REFERENCE — highest priority**; inspect before committing to fork |
| [Terminologue](https://github.com/gaois/terminologue), [manual](https://www.terminologue.org/docs/intro.en/) | Concept-level entries, terms, definitions, configurable domain labels and metadata; multilingual editing and publication | JavaScript project with installation documentation; MIT, Dublin City University/Gaois. Exact runtime and adapter contracts need inspection | **ADAPT / REFERENCE**; potentially usable as separate termbase or targeted code source |
| [TermIt](https://github.com/kbss-cvut/termit) | SKOS-oriented vocabulary management; concept schemes and links to definitions in documents | Semantic Web architecture with separate UI; code/data license and deployment requirements not verified in this pass | **REFERENCE**; useful concept linking and source-document design, avoid unnecessary graph infrastructure initially |
| [Glossarist](https://www.glossarist.org/) | Standards-oriented multilingual concept systems; validation and TBX/SKOS exchange; JavaScript SDK and Ruby tooling advertised | Open-source ecosystem; inspect license per component and actual format coverage before adoption | **REFERENCE / ADAPT later**; interoperability reference |
| [Terminator](https://github.com/translate/terminator), [service catalogue](https://cef-at-service-catalogue.eu/catalogue/browse/6b0ba97c-4384-4ad3-bb0c-3236365a9fec/) | Multilingual glossary curation, concept relationships, language-specific discussions, TBX export | Project and catalogue identified; current maintenance and license not established | **REFERENCE** |
| [memoQ Qterm](https://docs.memoq.com/current/en/memoQWeb-help/mqw-qterm.html) | Approved/forbidden terms, terminology management, TBX/CSV/MultiTerm XML exchange | Commercial; use documentation and behavior as reference, not source code | **REFERENCE** |
| [Wordbee](https://wordbee.com/platform/features/terminology) | Concept-based termbase, candidate extraction, terminology QA and TBX exchange | Commercial, workflow benchmark only | **REFERENCE** |

### 3.1 TermKit: the most important architectural finding

The repository explicitly distinguishes its canonical term repository from the derived SQLite workspace. A term is a language-specific record rather than a duplicate concept. Edits become auditable change sets that must pass validation/review before application. Runtime matching is compiled from versioned data. This directly addresses previously identified TermForge concerns: maintaining shared concept metadata, resolving variants, importing safely, preserving provenance, and separating proposed changes from accepted data.

Relevant paths advertised in the repository include `src/termkit/exchange/` and the architecture and TermSpec documentation linked from its README. The next code-inspection pass should evaluate concept identity, expression ambiguity, import validation, transaction and revision semantics, matching boundaries/Unicode, and the ability to operate with no external model. The README itself is not proof that these mechanisms cover our edge cases. In particular, verify collisions such as PD, TNF gene versus protein, source protection, nested expressions and bilingual partial records.

Three implementation options remain: (1) reuse TermKit as the complete base, (2) adopt small verified components or an exchange adapter, (3) independently implement the same architectural patterns. Option 2 or 3 is favored now because the existing pre-alpha contracts and Python/FastAPI backend would be an immediate change to the planned AI Studio-native stack. A source-code review and small test, not documentation similarity, should determine the final choice. Do not copy canonical YAML/JSONL storage just because TermKit uses it; our existing storage and backup decision is still open.

### 3.2 Terminologue: a second, independent reference

Terminologue's concept model demonstrates that a mature termbase need not be a two-column dictionary. Its configurable metadata and editing model support our distinction between concepts, expressions and classification. It is worth comparing its actual entry structure and import/export code to TermKit. An external tool could also be used to inspect early termbase prototypes without committing the application's internals to that tool. No evidence reviewed establishes scientific term extraction, EN–TR translation validation, or the custom AI review workflow as built-in features.

## 4. Automatic terminology extraction and biomedical NLP

Two tasks must remain distinct: **ATE** discovers terminology candidates including unknown expressions; **named entity recognition/linking** identifies entities and optionally connects them to known vocabulary IDs. An excellent entity linker does not necessarily discover new scientific terms, and a high-scoring phrase extractor does not establish concept identity. This confirms the layered v0.2 approach rather than a single stopword filter.

| Candidate | Capabilities | Compatibility and caveats | Decision |
|---|---|---|---|
| [Wink NLP](https://github.com/winkjs/wink-nlp), [browser English model](https://github.com/winkjs/wink-eng-lite-web-model) | Tokenization, POS, sentence boundaries, NER, custom entities; TypeScript API | Node/browser/Deno; MIT code and listed English browser model. General English, not specialized biomedical ATE; scientific punctuation/offset tests required | **ADOPT candidate for initial local engine** |
| [PyATE](https://github.com/kevinlu1248/pyate) | C-value, Basic, Combo Basic, Weirdness and Term Extractor with spaCy POS | Python; spaCy v3 support advertised; check actual version, license and dependencies before copying; useful comparator | **ADAPT / REFERENCE** for scoring |
| [TermSuite](https://github.com/termsuite/termsuite-core), [documentation](https://termsuite.github.io/) | Multiword/compound candidates, morphosyntax, variants, specificity, multilingual alignment; JSON/TSV/TBX export | Java/UIMA; Apache-2.0 repository; official site lists EN, FR, RU, IT, DE, ES, not TR; version 3.0.10 shown. Legacy dependency health needs checking | **REFERENCE / optional offline engine** |
| [JATE](https://github.com/ziqizhang/jate) | Statistical ATE reference implementation | Current linked repo describes Python JATE; earlier literature discusses Java JATE 2.0. Verify branch/version, APIs and license rather than assuming they are identical | **REFERENCE** |
| [ATR4S](https://github.com/ispras/atr4s) | Automatic term recognition algorithms | Scala/JVM; separate runtime and dependency audit | **REFERENCE** |
| [TBXTools](https://sourceforge.net/projects/tbxtools/) | Linguistic/statistical multiword extraction | Python; survey notes limitations with single-word terms; license/compatibility check | **REFERENCE / ADAPT candidate** |
| [D-Terminer](https://github.com/AylaRT/D-Terminer) | Supervised term extraction with ACTER label types, multilingual research pipeline | Python/models; English supported; not evidence of Turkish support; verify licenses | **REFERENCE**, not first build |
| [FDA Termset Generator](https://github.com/FDA/Termset-Generator) | UMLS-linked concepts, corpus spellings/abbreviations, Generate/Review workflow, annotated JSON | Python 3.8 and scispaCy 0.4-era dependency documented; UMLS terms governed separately; code license not independently checked here | **ADAPT / REFERENCE — high priority** |
| [SciSpaCy](https://github.com/allenai/scispacy) | Scientific tokenizer, biomedical POS/parser, mention spans, abbreviation detection, entity linkers | Python/spaCy; Apache-2.0 code per repository; model/data terms independent. Generalizable biomedical candidate generation but not complete ATE | **ADOPT candidate later** as optional Python engine |
| [OGER](https://github.com/OntoGene/OGER), [paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC6689863/) | Dictionary normalization and fast matching; contextual disambiguation post-filter | Python ecosystem and multiple vocabulary sources; verify code and vocabulary terms | **REFERENCE / ADAPT later** |
| [QuickUMLS](https://github.com/Georgetown-IR-Lab/QuickUMLS) | Approximate biomedical dictionary matching and linking, spaCy integration | Python and UMLS download/license; avoid mandatory use | **REFERENCE / later adapter** |
| [MedCAT](https://github.com/CogStack/MedCAT), [docs](https://medcat.readthedocs.io/en/latest/main.html) | Biomedical recognition/linking, configurable models, annotation/review workflow | Python, model packs and UMLS licensing; primarily clinical/EHR use cases | **REFERENCE / later comparator** |
| [Apache cTAKES](https://github.com/apache/ctakes/) | Clinical concepts and attributes, standard codes, fast dictionary lookup | Java; default UMLS dictionary requires license | **REFERENCE; defer integration** |
| [PubTator 3](https://www.ncbi.nlm.nih.gov/research/pubtator3/), [paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC11223843/) | Biomedical entity normalization and literature annotations; API, bulk data and free-text annotation | External service; categories narrower than universal ATE; source text privacy and corpus rights | **REFERENCE / optional source adapter later** |
| [Sketch Engine](https://www.sketchengine.eu/guide/keywords-and-term-extraction/) | Focus-vs-reference corpus frequencies and language-specific term grammar; [bilingual extraction](https://www.sketchengine.eu/guide/bilingual-term-extraction/), collocations | Commercial corpus tool; no code adoption | **REFERENCE / compare extraction quality** |
| [Aho–Corasick JS](https://github.com/BrunoRB/ahocorasick), [TypeScript candidate](https://github.com/jamestkelly/aho-corasick) | Multi-pattern literal matching | First repo MIT; age and Unicode/boundary behavior require review; second license/version not established here | **ADOPT candidate only after spike**; small trie alternative also viable |

### 4.1 Reusable algorithmic lessons

- **Sketch Engine:** candidate grammar and contrastive term frequency are complementary. Do not discard general vocabulary before candidate extraction; use relative frequency as a feature.
- **TermSuite / PyATE:** rank nested multiword phrases with established algorithms; compare corpus-based and single-document performance rather than inventing scoring weights without evidence.
- **FDA Termset Generator:** discover observed spellings in a corpus, associate them with concept IDs and let reviewers inspect variants. Store evidence spans, not only normalized names.
- **OGER / QuickUMLS:** matching and linking are different stages; exact/approximate lookup should generate candidates, followed by disambiguation. An ambiguous or fuzzy hit is not an automatic merge.
- **SciSpaCy:** specialized tokenization and document-local abbreviation expansion are existing capabilities. Avoid reimplementing the full biomedical tokenizer or parser in TypeScript unless benchmarks justify it. An optional offline Python engine can be tested later.

For the AI Studio slice, use the TypeScript tokenizer/POS package and a deterministic matching implementation behind a narrow engine contract. Keep concept resolution and novelty classification in our application. Build the smallest candidate-ranking logic needed, then compare to PyATE/TermSuite; avoid porting a full Java/Python application during the first build. None of the external algorithms has been tested on periodontal articles or our owner's data in this study.

## 5. Existing scientific and bilingual data resources

| Resource | What is actually available | EN–TR relevance and restrictions | Decision |
|---|---|---|---|
| [MeSH official download](https://www.nlm.nih.gov/databases/download/mesh.html), [RDF](https://id.nlm.nih.gov/mesh/) | XML, ASCII, MARC and RDF; controlled headings, identifiers and concept/term structure | Primary biomedical English authority. Not a comprehensive bilingual EN–TR database. Verify NLM terms, dataset version and attribution; US data catalog lists ODbL for a distribution | **ADOPT candidate** after rights and adapter tests; external pack, not automatic verified personal entries |
| [UMLS](https://www.nlm.nih.gov/research/umls/index.html), [license](https://www.nlm.nih.gov/databases/umls.html) | Metathesaurus, semantic network, SPECIALIST lexicon; integrated vocabularies and APIs | Free NLM license is required, individual license and source-specific restrictions; SNOMED CT and other sources may need additional agreements | **ADAPT later**, opt-in/licensed adapter, never embed entire database by default |
| [SPECIALIST Lexicon and Lexical Tools](https://www.lhncbc.nlm.nih.gov/LHC-downloads/downloads.html) | Biomedical and ordinary English syntactic lexicon; lexical variation tools | Useful for morphology and linguistic features, not a blacklist; code/data license and release to pin | **ADAPT / REFERENCE** |
| [OLS4](https://www.ebi.ac.uk/ols4/), [OBO Foundry](https://obofoundry.org/) | Searchable ontologies with REST API, identifiers and hierarchies | Gene Ontology, ChEBI, Uberon, HPO, Cell Ontology etc. are candidate packs; each ontology has its own terms and releases | **ADAPT later**; selectively query or import only needed resources |
| [Türkiye Bilim Terimleri](https://www.bilimterimleri.com/aciklamalar/tr-index.html) (TBT) | Site reports 192,000 terms and 16 broad subject categories; expressly based on MeSH equivalents | Highly relevant Turkish reference; site [copyright notice](https://www.bilimterimleri.com/) reserves rights. No bulk API/download or permission established; term count is site claim, not a measured extract | **REFERENCE / HOLD bulk import pending permission** |
| [TÜBA Türkçe Bilim Terimleri Sözlüğü](https://www.tuba.gov.tr/tr/programlar-ve-projeler/akademi-program-ve-projeleri/turkce-bilim-terimleri-sozlugu-programi) | Science, engineering, social and health sciences program | Institutional reference; coverage and data access vary. Program existence does not establish fully downloadable health dictionary | **REFERENCE / rights inquiry** |
| [TDK Terim Bilimi](https://terim.tdk.gov.tr/tr/dictionaries) | Catalogue of specialist dictionaries, online and downloadable resources | Important terminology authority; individual works' licenses and machine-readable access must be checked | **REFERENCE / rights inquiry** |
| TDK *Diş Hekimliği Terimleri Karşılıklar Kılavuzu* | Expert-developed bilingual/multilingual dental terminology; TDK's 2012 activity report records about 9,800 terms for a prior guide; 2023 publication catalogue describes two-way cross-referenced sections | Particularly relevant to periodontal work. This is bibliographic evidence, not permission or a verified downloadable machine-readable edition. See [TDK site](https://tdk.gov.tr/) and catalogue | **REFERENCE / acquisition and permission inquiry** |
| [English–Turkish medical parallel corpus](https://github.com/zeliha-demircan/english-turkish-medical-parallel-corpus) | 2025 master's thesis corpus from medical abstracts and TRENCARD; BERTalign sentence alignment; SentencePiece processing | Excellent candidate for mining bilingual medical phrase examples; repository license not established in this pass, underlying text rights and raw vs subword files need checking | **ADAPT candidate, HOLD ingestion until rights** |
| [TRENCARD paper](https://arxiv.org/abs/2409.02667) | Turkish–English cardiology parallel corpus, approximately 800,000 source words and 50,000 sentences; semi-automatic TM preparation | Direct match to intended academic Phrasebank sourcing. Publication reports shared corpus; exact direct repo/data download and license not confirmed here | **ADAPT candidate, HOLD** |
| [terminology-en-tr](https://huggingface.co/datasets/emircanerol/terminology-en-tr) | Data card reports 11,878 pairs, JSON/JSONL with domains and categories; 5,202 checked against unspecified source CSVs | **No explicit dataset license; original CSV provenance uncertain**, remaining fields not independently source-file validated. Matching CSV is not medical expert verification | **HOLD / reject bulk reuse as-is** |
| [OPUS](https://opus.nlpl.eu/) | Multilingual parallel corpora; per-corpus downloads and language pairs | Select EN–TR scientific/technical corpus and verify license/alignment. [EMEA](https://opus.nlpl.eu/datasets/EMEA) has 22 languages and medical texts but EN–TR availability was not established, so do not assume it | **REFERENCE / ADAPT selected corpus only** |
| [Microsoft terminology](https://learn.microsoft.com/en-us/globalization/reference/microsoft-terminology) | Official downloadable TBX collection in many languages | Good future IT terminology candidate; exact Turkish subset and terms of use to confirm, not dental data | **ADAPT later** |
| [IATE](https://iate.europa.eu/en), [download catalogue](https://data.europa.eu/data/datasets/iate) | Multilingual EU institutional terminology; official APIs/TBX export | Useful concept-based model and non-medical sources; Turkish coverage not established by the reviewed pages. Do not rely on it for EN–TR medicine | **REFERENCE / ADAPT selected licensed data** |
| [TurkMedNLI](https://physionet.org/content/turkmednli/1.0.0/) | Turkish clinical inference corpus with abbreviation expansions and translated sentences | Very recent record; domain-specific, not curated EN–TR termbase; verify access/clinical data rights and human validation scope | **REFERENCE / later evaluation only** |
| [wordfreq](https://github.com/rspeer/wordfreq) | General frequency estimates for many languages | Apache-licensed code, CC BY-SA 4.0 data per NOTICE. Use as a contrast feature; redistribution obligations distinct from code | **ADAPT candidate**; no word deletion |

**Critical finding:** TBT is the closest identified ready-made Turkish biomedical reference aligned to MeSH, but no right to harvest all 192,000 reported terms has been demonstrated. This is the first institutional permission inquiry worth making, not a reason to scrap the personal concept model. The owner's pre-existing lists are likely the most directly usable seed, subject to their provenance and strict import. Their contents, count, duplicates and underlying source permissions are unknown at present.

### 5.1 External sources versus personal verification

A MeSH descriptor is not a universal scientific synonym class. Preserve descriptor, concept, term and tree IDs where present, and distinguish exact concept identity from close/broader/narrower mappings. TBT or a parallel corpus may provide a useful translation candidate without proving equivalence for every sentence. External version updates must not overwrite user-verified data. Store source, record ID, license, retrieval/version, and assertion-level evidence. Source packs remain separate from production user decisions.

## 6. Academic Phrasebank, collocations and bilingual alignment

| Candidate | Reusable capability | Decision / limitations |
|---|---|---|
| [University of Manchester Academic Phrasebank](https://www.phrasebank.manchester.ac.uk/about-academic-phrasebank/) | Academic expressions organized by rhetorical function and manuscript section; corpus/genre-analysis method | **REFERENCE** for taxonomy and UX. University's intellectual property; no bulk redistribution right established |
| [Open Phrasebank](https://github.com/liuh886/open-phrasebank), [data list](https://open-phrasebank.readthedocs.io/en/stable/phrasebank.html) | Custom n-gram phrasebank mining, prepared collections: 3,700 medicine lines, 3,792 general Elsevier-derived lines, 2,190 book-derived academic phrases according to repository | **ADAPT mining approach**. Each collection needs provenance and rights check; a repo license does not cover third-party copyrighted books. Counts are lines, not necessarily unique or validated phrases. No verified EN–TR pairs |
| [Academic Vocabulary Lists](https://www.academicwords.info/) | Academic English vocabulary, discipline usage, concordances and collocates | **REFERENCE**; access/redistribution conditions separate; do not treat vocabulary as scientific terms |
| [Academic Formulas List paper](https://doi.org/10.1093/applin/amp058) | Corpus-based phraseology research | **REFERENCE**; use methodology, verify any dataset rights separately |
| [ACOP research](https://doi.org/10.1080/09588221.2021.1937229) | Academic collocation/phrase search based on corpora | **REFERENCE** for usage and collocation search design |
| [BERTalign](https://github.com/bfsujason/bertalign) | Multilingual sentence alignment includes English and Turkish | **REFERENCE / later offline candidate**; Python, GPL-3.0. Does not establish phrase-level equivalence; review licensing before embedding |

TRENCARD and the medical thesis corpus are more directly relevant than generic translated subtitles. They contain academic bilingual segments, which can be mined for reusable phrases, reviewed and assigned communicative functions. The initial Phrasebank must remain separate from scientific concepts. The corpus segment is evidence, not automatically a phrase pair. Example: a full translated sentence can support a candidate translation of a contrast marker and separately a periodontal term, but both need phrase-level validation. No complete Translation Memory/CAT engine is needed.

## 7. Interchange, CAT tools and writing QA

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

## 8. Data preparation, reconciliation and safety

[OpenRefine](https://github.com/OpenRefine/OpenRefine) is a strong existing solution for a substantial part of the planned Data Preparation Studio. It is a local Java-based open-source data-cleaning tool (BSD license according to repository). Its [reconciliation workflow](https://openrefine.org/docs/manual/reconciling/) is designed to match data against external identifiers while keeping the human decision; [operation history/export](https://openrefine.org/docs/manual/exporting) supports repeatable cleaning and auditability. Faceting, clustering, repeated transformations and project archives are practical models for legacy spreadsheets. TermKit even advertises an OpenRefine reconciliation interface.

**Recommended reuse:** use OpenRefine as a separate optional preprocessing tool for the owner's messy CSV/XLSX lists when the time comes. This may reduce the need to build a full-featured spreadsheet cleaning UI. Still build the small required converter/strict importer, dry-run/change preview, schema-version validation, transactional commit, idempotency, conflict handling, protected fields and backup in TermForge itself. OpenRefine cannot substitute for the application-specific integrity gate or determine scientific synonymy. Do not equate text clustering with concept merging. No external program writes to the master library directly.

Anchovy provides another useful column-mapping reference; TermKit's change-set and reconciliation approach is the strongest reference for governed writes. Use explicit record IDs and base revisions for AI review results. On any bulk import or proposal batch, retain original values, sources and transformation history; reject invalid records and make rollback testable. These are existing design requirements, not new modules.

For normal native dependencies (parsers, schema validation, storage), the v0.2 selections remain candidates. Use existing parsing and validation libraries rather than writing file format parsers from scratch. XML import must be bounded and disable external entity resolution; spreadsheets must be treated as data (no macros or formula execution) and CSV export must be safe for spreadsheet consumers. Actual package release/licensing checks are part of engineering due diligence.

## 9. Evaluation resources and optional AI

| Candidate | Purpose | Decision / limits |
|---|---|---|
| [ACTER v1.5](https://github.com/AylaRT/ACTER), [paper](https://doi.org/10.1007/s10579-019-09453-9) | Manually annotated ATE in EN/FR/NL across four domains, including heart failure; specific/common/out-of-domain terms and named entities | **ADOPT candidate for permitted noncommercial research**. CC BY-NC-SA 4.0, no Turkish/dentistry, not unrestricted commercial benchmark data |
| [ACL RD-TEC 2.0](https://github.com/languagerecipes/acl-rd-tec-2.0) | Computational linguistics annotated terms in context | **REFERENCE / evaluation candidate**; license/version to confirm; non-biomedical domain |
| [MedMentions](https://github.com/chanzuckerberg/MedMentions) | 4,392 English PubMed titles/abstracts annotated with UMLS entities; release declares CC0 | **ADAPT candidate for mention/link evaluation**; separately verify underlying PubMed text/UMLS data rights; NER/linking benchmark not complete ATE or translation |
| [BELB](https://github.com/sg-wbi/belb) | Biomedical entity linking benchmark framework | **REFERENCE / later evaluation**; source-specific knowledge base licensing, version alignment |
| [LLMATE](https://github.com/AylaRT/llmate) | Research framework for comparing LLM term extraction on ACTER; 2026 acceptance reported in README | **REFERENCE** for optional AI comparison. Verify paper/results/code before selecting; do not assume a demonstrated gain on TermForge data |
| [Text2TCS term extraction](https://github.com/Text2TCS/Term-Extraction-With-Language-Models) | XLM-R model training on ACTER and ACL RD-TEC | **REFERENCE**, deferred model-based engine |

Two scientific survey entry points: [Survey on terminology extraction from texts](https://doi.org/10.1186/s40537-025-01077-x) and [Recent Advances in Automatic Term Extraction](https://doi.org/10.1145/3787584). They provide broader algorithm/tool inventories and make clear that ATE is an established research field.

A custom dental/periodontal held-out dataset remains necessary: extraction spans and concept identity, genuinely new concepts, variants, abbreviations, EN–TR translations, and uncertain/common expressions. Use non-overlapping documents and concept groups to avoid leakage from seed data. Report precision, recall, F1, exact-span/nested performance, normalization accuracy, translation accuracy, and review burden separately. Compare deterministic baseline, dictionary+NLP, optional Python engine and optional LLM only under comparable conditions. For AI, model agreement is not correctness; source support and per-field review status remain separate. No evidence from this search establishes a turnkey provider-independent, source-grounded patch workflow meeting all of v0.2's requirements. That small application-specific protocol is a BUILD item. Avoid generic multi-agent frameworks and numerical confidence claims absent calibration.

## 10. Community experience (Reddit) — qualitative evidence only

- [How do you guys make your glossaries? — r/TranslationStudies, 11 May 2026](https://www.reddit.com/r/TranslationStudies/comments/1ta2tfd/how_do_you_guys_make_your_glossaries/): practitioners describe managing long-running glossaries in Excel/Sheets, converting them to MultiTerm or memoQ, and using context/usage metadata. A participant notes lookup friction and software bugs. This supports easy column-mapping, reliable export and maintaining a standalone personal library; it is not a representative survey or proof of product defects.
- [Do translators make their own glossary for projects? — r/TranslationStudies, 25 September 2025](https://www.reddit.com/r/TranslationStudies/comments/1nq51re): contributors report difficulty reorganizing accumulated glossaries, limitations of automatic extraction and concerns about uploading client documents. Some prefer contextual manual additions or existing CAT functionality. This supports the existing local-first privacy and new-only review design.

These discussions reinforce existing decisions rather than independently establish technical capabilities. Official product docs and scientific sources were used for capability claims. The Reddit search is exploratory, not a systematic review of every user community.

## 11. Coverage and gap analysis against baseline v0.2

| Existing requirement | Best reviewed reference / reusable piece | Remaining TermForge responsibility |
|---|---|---|
| One concept, many EN/TR expressions | TermKit, Terminologue, TBX | Choose schema, preserve ambiguous strings and user-scoped preferences |
| New terms without deleting known substrings | TermSuite, PyATE, Sketch Engine; dictionary matcher | Candidate generation/occurrence model and novelty filter after extraction |
| Biomedical aliases and abbreviation resolution | FDA Termset, SciSpaCy, OGER | Scientific identity/ambiguity policies; optional engine adapters |
| General frequency and vocabulary | wordfreq, SPECIALIST | Select versioned features, not stopword blacklist |
| Controlled biomedical source | MeSH, OLS, UMLS | Source adapters, mapping confidence, licensing and provenance |
| Turkish equivalents | TBT, TDK/TÜBA, owner's lists | Translation evidence and rights, no wholesale scraping |
| Academic phrasebank | Manchester structure, Open Phrasebank mining | Separate phrase and editorial types, EN–TR mapping and validation |
| Existing TM data | TRENCARD, medical parallel corpus, Okapi | TMX staging and phrase-level alignment checks; not full TM engine |
| Converter / data cleaning | OpenRefine, Anchovy | Safe native import package and gate; external tools are optional |
| Semantic changes and protected writes | TermKit ChangeSet | Transaction, idempotency, revision checks, rollback with our storage |
| AI review packages and consensus | LLMATE evaluation and source-grounded data patterns | Provider-independent task IDs/patch schemas, conflict rules, evidence and batch approvals |
| Terminology and translation QA | Xbench, Okapi, memoQ, Vale | User-specific scientific checks and safe non-destructive findings |
| TBX/TMX compatibility | TBX schemas, Termate, Anchovy, Okapi/OmegaT | Dialect coverage and loss reporting, portable JSON backups |
| Benchmark | ACTER, MedMentions, ACL RD-TEC | Independent dental EN–TR gold standard and measured thresholds |
| Long-term storage, backups | TermKit derived index model, OpenRefine project history | Browser origin durability, storage tests, full library backup/restore and migration |

The strongest gap is not that extraction algorithms are missing. It is integration of already-known methods with an individual scientific termbase, strict data governance, bilingual field-level verification and the user's iterative workflow. Build this product-specific layer; reuse algorithms and standards wherever appropriate.

## 12. Proposed adoption register (not final technical decisions)

| Tier | Action | Candidates |
|---|---|---|
| First native slice | ADOPT candidate | Wink NLP + EN model; tested small matcher; existing TypeScript document parsing/validation/storage libraries from v0.2 |
| Before freezing core schema | ADAPT / REFERENCE | TermKit, Terminologue; compare actual data models and edit/import/matching code |
| Before first production import | ADOPT standard / standalone tool / BUILD gate | OpenRefine as optional external cleaner; versioned JSON import; TermKit change-set pattern; own validated transactional import/backup |
| Scientific source stage | ADOPT candidate / ADAPT | MeSH first, then selective ontology sources; retain external IDs; UMLS only under applicable terms |
| Extraction quality stage | ADAPT / REFERENCE | PyATE and TermSuite as baselines; FDA Termset Generator and SciSpaCy as biomedical adapters/reference; OGER as comparator |
| Phrasebank and interchange stage | ADAPT / REFERENCE | Open Phrasebank method, TRENCARD and medical corpus after rights verification, TBX validation schemas, Anchovy/Okapi, optional BERTalign |
| Later audit stage | REFERENCE | Xbench, memoQ, Vale, CheckMate; no full CAT suite |
| HOLD / REJECT as-is | No ingestion or production dependency | Unlicensed 11,878-pair dataset; scraping TBT without permission; unverified bulk sources; full UMLS redistribution; full TermKit fork without qualification; full CAT/Translation Memory engine |

### 12.1 Alternative foundation comparison

| Approach | Benefit | Risk | Preliminary choice |
|---|---|---|---|
| Fork an existing complete termbase | Potentially rapid concept CRUD and import workflow | Pre-alpha compatibility (TermKit), mismatch to AI Studio stack, project-specific gaps, inherited maintenance/license obligations | Do not choose until code review and small fixture test |
| Use external termbase as a separate service | Reuses existing management and stable APIs if available | Additional runtime/deployment, privacy/data ownership, synchronization and schema consistency | Possible later, not required initially |
| Native modular UI/core with small reusable libraries | Closest to approved local-first incremental workflow; targeted reuse | Still must implement data integrity, concept resolution and product UX carefully | Provisional favorite, pending technical gap review |

## 13. Pre-adoption qualification checklist

For each high-priority repository, identify exact commit/release, license of code and assets, supported runtime and package-manager requirements, test coverage, vulnerabilities/dependency health, and maintenance signals. Inspect only relevant code surfaces. Do not execute unknown repository scripts just to learn what the project does. For each dataset, record authoritative provider, source and release/version, rights and redistribution restrictions, format/language coverage, data sample quality, duplicates, provenance and expected storage. If provenance or permission is unclear, quarantine or keep as reference; do not import it into production.

Minimal representative fixtures (synthetic, not real production seed): multiword *alveolar bone loss*; TNF-alpha/TNF-α variant cluster with gene/protein distinction; ambiguous PD; CAL expansion; nested periodontal ligament stem cell; English-only and Turkish-only records; conflicting verified translation; repeated import idempotency; punctuation-preserving normalization; independent AI proposals with stale revision; backup/restore on an empty and a test library. Test against the baseline before making a final architecture decision. No new feature is authorized by this report.

## 14. Consequences for the existing v0.2 roadmap

Keep current owner-endorsed constraints: English-first extraction/UI, bilingual storage from day one, separate libraries, no mandatory AI, no raw bulk production imports, no real terminology seed in initial development, no full Translation Memory engine, portable data and local-first intent. Preserve Next.js as provisional until foundation review. Prioritize a working vertical slice and data integrity before loading large source packs. Reuse OpenRefine externally instead of developing every cleaning function initially. Compare concept models before final schema. Use MeSH source adapter first rather than bulk UMLS integration. Use existing ATE references and optional Python later, not every algorithm in the first implementation. Keep Phrasebank corpus mining and bilingual QA in their existing later milestones. External research does not change scope by itself.

## 15. Limitations and unresolved evidence

- This is an exploratory, source-backed desk review, not an exhaustive market inventory, systematic literature review, dependency audit, license opinion or benchmark. No exact maintenance/last-commit dates are claimed where not visible. No performance comparisons or rankings are empirical.
- Direct TRENCARD repository/data download and license not independently confirmed; 2024 paper and medical corpus repo support the research direction. For the 2025 medical corpus, no explicit reuse license was established. TBT site states a count and MeSH relationship but bulk rights and coverage not established. The 11,878-pair dataset explicitly lacks a license. Do not sum these counts or treat them as unique verified concepts.
- External APIs can introduce privacy, quota, availability and version risks. No full application or dataset was installed, downloaded, imported or modified. No actual owner lists were supplied or inspected.
- The survey literature and repository documentation support functional comparisons, not claims about which algorithm performs best in dental/medical EN–TR contexts. Some repositories are experimental/legacy; final decisions require code and data inspection. No final design baseline or development prompts were generated.
- Remaining research gaps: detailed source inspection of TermKit/Terminologue/Anchovy, dependency package versions and security, exact TBX/TMX dialect compatibility, further EN–TR dental dataset and rights discovery, and calibrated consensus evaluation. These are qualification questions within the existing baseline, not new features.

**Conclusion:** Do not reinvent a concept-oriented termbase, terminology extraction algorithms, reconciliation algorithms or exchange formats blindly. Combine proven components and patterns with the smallest application-specific integration and data governance layer. The next deliverable is the gap analysis and scope/architecture decision review against v0.2; this report is its evidence base.
