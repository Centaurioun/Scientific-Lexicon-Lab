# TermForge — Consolidated Brainstorming Baseline

**Version:** 0.2 (expanded and reorganized consolidation)  
**Date:** 2026-11-26  
**Status:** Pre-research working baseline; not an approved technical specification or implementation plan  
**Working title:** TermForge — Scientific & Academic Language Intelligence Platform  
**Basis:** Four brainstorming rounds and the previous v0.1 Markdown baseline.  
**Language:** English for reuse by future engineering agents; EN–TR examples retained.  

## Document purpose and reading guide

This single editable document consolidates the complete substantive product discussion, groups recurring ideas, retains examples and decision rationale, and distinguishes the intended long-term product from the first build. It is not evidence of implemented features. The ecosystem research, independent design review, final scope optimization and implementation planning will follow separately. Existing example values are illustrative unless explicitly identified as externally supported; no actual user dataset was inspected. Candidate source links are preserved from the brainstorming, not presented as a completed license/access audit.

**Decision vocabulary:** Owner-endorsed = direction explicitly supported in conversation; Proposed = technical recommendation awaiting research/design validation; Deferred = intended or optional future work, not an initial requirement; Rejected = alternative unsuitable under current goals; Open = unresolved choice. No numerical accuracy, capacity or runtime results have been measured.

## Contents
1. Product vision, goals and scope
2. Architecture and technology proposals
3. Knowledge libraries and boundaries
4. Concept-centric bilingual data model
5. Extraction, matching and novelty detection
6. External terminology and language resources
7. Data Preparation Studio and strict import
8. AI enrichment, evidence and review
9. Interoperability, translation memory and writing tools
10. User experience and operational scope
11. Persistence, backup, maintenance and security
12. Evaluation and verification strategy
13. Staged development proposal
14. Brainstorming refinement record
15. Next research and scope review
16. Open decisions and limitations
17. Decision register, rejected and deferred alternatives

## Owner-endorsed directions at a glance

| Area | Direction endorsed in the discussion |
|---|---|
| Product scope | Option C long-term (intelligence platform), incremental implementation rather than all at once |
| Languages | English extraction and UI first; EN–TR storage and translation pairing from day one; Turkish extraction/UI later |
| Knowledge model | One concept-centric database with separately identifiable expressions, language variants, abbreviations, historical forms and scoped preferences |
| Extraction | Do not delete all ordinary words; recognize known terms and filter after extracting candidates |
| Libraries | Scientific terminology distinct from academic phrases/collocations and editorial expressions |
| Source strategy | Reuse MeSH and suitable existing resources rather than rediscover everything; assess other sources in next research |
| Import | No arbitrary direct bulk import; standard schema, converter, cleaning, validation and protection before production writes |
| Verification | Optional AI, multiple-model review, source/evidence separation and efficient batch operations; retain uncertainty |
| Interchange | Normal export and review-task export; TXT/Markdown/CSV/JSON first, TBX/TMX compatibility planned |
| Data ownership | Empty production library initially, no bulk real terminology during initial development, portable backups and revision history |
| Engineering | Extensible skeleton, incremental modules, no requirement to implement all planned functions now; AI Studio first, future engineering as needed |
| Scope discipline | Full translation memory/CAT system not a current requirement; advanced maintenance later; research before final design |

Next.js, specific libraries, database engine, schema details and exact milestone ordering remain proposed technical choices, not immutable decisions.


## 1. Product vision, goals and scope

A local-first, extensible, English–Turkish scientific terminology and academic language platform for discovery, organization, verification, enrichment, translation and writing quality. Begin with English scientific text extraction, especially medicine, dentistry and periodontology, but design a domain-agnostic core. Store bilingual terminology from day one, even when one language is missing. The long-term vision is an intelligence platform (option C); the first usable product is a focused extractor and termbase (option A), with foundations for terminology management (option B).

Primary goals: extract single- and multiword scientific expressions without mandatory generative AI; recognize known expressions without hiding novel longer terms; build a personal, reusable, verified library; import large existing collections safely; reduce repetitive human review; enrich missing translations and metadata; provide portable exports; eventually audit academic writing and bilingual translations. Preserve provenance and user preferences separately from source facts. Academic phrases, editorial expressions and scientific concepts must not be conflated. No proprietary provider dependency is required for core operation.

User constraints: English UI and English extraction initially; Turkish storage, search and bilingual pairing initially; later Turkish extraction and UI. Existing personal lists are substantial but not inspected; seed them only after the product is ready. No production terminology dataset or MeSH bulk data during the initial build. Use small synthetic fixtures and a genuinely empty production library. Build in stages in Google AI Studio, then use GitHub/Codex for engineering and further improvements as appropriate. No requirement to implement the entire vision in one pass.


### Product intent and success criteria

The owner has accumulated many terminology lists over a long period, including versions that overlap, English-only and Turkish-only entries, and potentially inconsistent bilingual pairs. The application is intended to turn this material and future scientific reading into a durable personal resource, not to generate a dictionary from scratch. The owner wants to use the resource for original scientific writing, English↔Turkish translation, review of AI-produced translations, and consistency checks across articles and theses. The owner's actual lists have not been supplied or examined in this baseline.

The initial user journey is deliberately small: provide a document, find relevant terms, distinguish already-known concepts from genuinely new ones, review candidates, save selected entries, search them and export them. In later stages, terminology enrichment and academic writing tools use that same curated knowledge without requiring the owner to review every occurrence in every document.

| Capability | Long-term intent | Initial direction |
|---|---|---|
| Scientific term extraction | Domain-agnostic, multi-domain and ultimately bilingual | English text; biomedical/dental use cases first |
| Terminology storage | Concept-centric EN–TR, extensible | Both languages from the first schema |
| Academic writing | Consistency, collocations, rhetorical alternatives | Separate library planned, not required in first vertical slice |
| Translation | Glossaries and translation quality audit | Bilingual storage/export first; no full CAT engine |
| AI | Optional validation, discovery, enrichment and external review | No mandatory runtime model or API key |
| Data operations | Safely consolidate large existing collections | Empty production library until import readiness |

Success is not simply the number of extracted words, a visually impressive UI or an AI-generated list. The product must preserve scientific meaning and original evidence, reduce repetitive work, and protect the accumulated data while remaining maintainable and portable.


## 2. Architecture and technology proposals

- Next.js App Router, React, TypeScript; Node.js for server-only features; Tailwind CSS, shadcn/ui, Lucide. React state or Zustand as needed, TanStack Table/Virtual for large lists. Zod for runtime validation. Vitest and Playwright for tests.
- Modular monolith: domain logic separated from UI, storage, parsers, dictionaries, AI and export adapters. No microservices or arbitrary third-party plugin execution in the initial version. Separate core functions from Next.js; do not prematurely build unused abstractions. Document module ownership, public contracts, data dependencies and extension points. Introduce an interface when needed by a working use case; don't scaffold empty services for every roadmap feature.
- Proposed local-first storage: IndexedDB/Dexie for browser MVP, subject to scale/backup feasibility; storage repository interfaces allow future SQLite (especially desktop) or PostgreSQL (sync/multi-user). IndexedDB is not a relational SQL engine; enforce references, uniqueness and transactions in repository logic and validate invariants. Evaluate realistic workload and quota/eviction risk before large imports. No real user data in test fixtures. Data stored on a browser origin does not automatically migrate to a different preview/deployment origin.
- Candidate parsers: paste/TXT, Markdown via Remark/Unified, DOCX via Mammoth; preserve source text/section and offset mappings. PDF.js later, scanned PDFs/OCR and complex layout deferred. Web Workers for expensive local operations if justified; batch progress, cancel/resume, memory limits and explicit failures.
- Candidate NLP: Wink NLP in TypeScript, traditional token/POS/NER, phrase matching, statistical scoring. Later optional Python spaCy/SciSpaCy, NLTK, Stanza, PyATE and/or JATE-inspired techniques. Library choice depends on comparative tests, license and runtime. Python service not required in AI Studio MVP.
- Optional provider adapter for Gemini and later other AI providers; external AI exchange even without APIs. Credentials server-side only. The AI Studio coding model is distinct from runtime AI features. No live AI call unless enabled. No implicit document transmission. Use no cloud database by default without explicit decision.
- Version-controlled docs, schema migrations, tests, and per-stage commits; code export/ZIP or GitHub workflow where available. Establish clear ownership and review before modifying stable contracts.


### Framework decision and engineering boundaries

| AI Studio framework option | Decision at brainstorming | Rationale |
|---|---|---|
| Next.js | Preferred starting framework | React UI and Node/server-side integration in one application; TypeScript and future API integration |
| React | Viable alternative | Good for a browser-first tool, but additional server architecture may be required when runtime AI is introduced |
| Angular | Not preferred | Extra structure and complexity relative to the proposed workflow |
| Android | Not a starting target | Desktop-oriented review and management are the priority |
| XR Blocks | Out of scope | No immersive/extended reality requirement |

The framework selection is not a permanent dependency of the scientific extraction algorithm. Parsers, matching, validation, concept resolution and export logic should be independently testable and callable without a React component. Next.js is the host, not the terminology engine. A Python engine could be added behind a versioned contract later if evidence demonstrates a benefit. Do not require Python in the initial AI Studio environment.

Proposed source layout (illustrative, not a prescribed tree):

```text
src/app/                       # routes and composition
src/components/                # reusable UI
src/core/                      # shared contracts and invariants
src/modules/terminology/       # concept/expression ownership
src/modules/extraction/        # candidate generation and matching
src/modules/review/            # review decisions
src/modules/export/            # supported exchange operations
src/infrastructure/database/  # storage adapters and migrations
src/shared/                    # narrowly reusable utilities
tests/{unit,integration,e2e,fixtures}/
docs/                          # design, decisions, future modules
```

Future modules (phrasebank, preparation, enrichment, audit and maintenance) are described in this baseline; implement their concrete contracts/tables when an actual use case requires them. No speculative empty services, dead routes, placeholder integrations or generic plugin system. Where a known future need affects a current invariant (e.g. bilingual expressions, stable IDs, per-field provenance), design that invariant early. Extend schemas with versioned migrations; never treat a roadmap as an instruction to build everything now.

Candidate extension points include source, parser, extraction, AI/translation-provider, validation, import/export, storage and writing-audit adapters, plus domain packs. Each must have a small explicit interface, error semantics, capability declaration and tests when introduced. Core features must not depend on an external provider being configured.


## 3. Knowledge libraries and boundaries

| Library | Primary unit | Examples | Key metadata |
|---|---|---|---|
| Scientific Termbase | Language-independent concept + language-specific expressions | periodontitis, confidence interval, scientific nomenclature, research methodology, biomarkers | definition, type, domain, mappings, aliases, sources, verification |
| Academic Phrasebank | Expression + communicative function, bilingual usage | taken together, conduct a study, in contrast to, significantly reduced | academic section, register, grammar, collocation, restrictions, alternatives, examples, translation |
| Editorial & Style Library | Editorial expression/rule/preferences | et al., in press, imprint, journal usage | context, language, style profile, source, preferred form |

Common storage and infrastructure; separate logical record types, screens, extraction filters and export policies. Cross-reference rather than duplicate when a record is relevant across libraries. Research methodology, statistical concepts and scientific notation remain selectable extraction categories. Academic expressions are not automatically scientific terms. Functional alternatives are not guaranteed semantic synonyms; never change an author's scientific claim, uncertainty, causal direction or statistical interpretation merely to reduce repetition. Editorial rules are not necessarily translations or scientific concepts. Latinate and shared forms can be represented without building full third-language NLP.


### Record types and routing

The three libraries are logical modules within one application and storage system, not three unrelated databases. Each has a different semantic unit. Routing is by record type and extraction scope, not by whether a phrase happens to be rare or frequently seen in science.

| Record type / selectable scope | Example | Primary library |
|---|---|---|
| Scientific concept | osteoclastogenesis | Scientific Termbase |
| Clinical measurement | clinical attachment level | Scientific Termbase |
| Statistical concept | effect size, confidence interval, statistical power | Scientific Termbase |
| Research methodology | random allocation, allocation concealment, selection bias | Scientific Termbase |
| Scientific notation | p-value, 95% CI, IL-1β | Scientific Termbase (typed notation record where appropriate) |
| Nomenclature | Porphyromonas gingivalis, HLA-DRB1 | Scientific Termbase |
| Academic phrase | to the best of our knowledge | Academic Phrasebank |
| Scientific collocation | conduct a study, induce inflammation | Academic Phrasebank (distinct subtype) |
| Editorial/citation expression | et al., ibid., in press, imprint | Editorial & Style Library |

A user may select one or more extraction scopes; a terminology-only export must not be contaminated by rhetorical phrases. A record relevant to multiple areas can be linked rather than copied. Some editorial terms (e.g. conflict of interest) may also be legitimate specialized concepts. Distinguish those uses rather than force one exclusive classification.

### Academic Phrasebank

A phrase record may include its original and preferred form, EN/TR counterparts, communicative function, manuscript section (Introduction, Methods, Results, Discussion, Conclusion), register, grammar pattern, collocation head, contextual examples, usage restrictions, alternatives, source and per-field verification. Store grammatical and rhetorical alternatives separately from exact translations. A phrase can have multiple functions or valid counterparts depending on context. The following are illustrative, not a verified phrasebank:

| Function | English phrase | Turkish usage example |
|---|---|---|
| Synthesizing | Taken together | Birlikte değerlendirildiğinde |
| Concluding | In conclusion | Sonuç olarak |
| Contrasting | In contrast | Buna karşılık |
| Expressing causality | As a result | Bunun sonucunda |
| Expressing uncertainty | It remains unclear whether | ... olup olmadığı henüz netlik kazanmamıştır |
| Framing novelty | To the best of our knowledge | Bildiğimiz kadarıyla |
| Contextualizing findings | In line with previous findings | Önceki bulgularla uyumlu olarak |
| Recommending research | Further studies are warranted | İleri çalışmalara ihtiyaç vardır |
| Reporting association | Was associated with | ... ile ilişkili bulunmuştur |
| Identifying unresolved questions | Remains to be elucidated | Henüz açıklığa kavuşturulmamıştır |

Example function group: synthesizing findings may include *Taken together*, *When considered collectively*, *Viewed as a whole* and *Collectively, these findings suggest*. These are not universally interchangeable; syntactic dependencies, modality and evidential strength matter.

Example collocation groups: study → conduct/undertake/design a study; hypothesis → formulate/test a hypothesis; inflammation → induce/reduce/exacerbate inflammation; association → examine/identify an association. A semantic constraint is essential: *fail to reject the null hypothesis* is not equivalent to *accept the null hypothesis*. Alternatives should improve expression without strengthening, weakening or reversing scientific claims.

### Editorial & Style Library

Store citation conventions, abbreviations, publisher/editorial expressions, spelling and presentation preferences, with language and style/profile conditions. For example, `et al.` may correspond to `ve ark.` or `ve diğerleri` depending on style; some journals preserve `et al.`. Record source language where relevant (e.g. Latin) without expanding the product beyond its EN–TR focus. A style rule is not necessarily a term or translation pair.


## 4. Concept-centric bilingual data model

- Concept: stable opaque internal ID, type(s) with consistency rules, lifecycle, definitions and evidence, revision. No global uniqueness constraint on text alone. A concept may initially have only one expression in either language.
- Expression: stable ID, concept association, original source spelling, clean display string, indexed normalized keys, language(s) or shared/undetermined status, expression type, preferred/non-preferred per language and profile, status, sources, verification. Concept information is not copied to every expression. One concept has many expressions; an identical surface expression can refer to multiple concepts (e.g., PD), so the search index returns candidate associations. A literal source observation is distinct from an expression record.
- Expression relations: exact synonym, near synonym, abbreviation/acronym and expansion, orthographic/morphological variant, British/American spelling, historical/deprecated/non-preferred form, alternative translation; not all relations are interchangeable. Concept relations: broader, narrower, related; optionally exact/close external mapping. Keep verified relations distinct from suggestions. Never automatically merge related genes/proteins, diseases/findings or numbered molecules.
- Example: one TNF-alpha protein concept, separate expression records for tumor necrosis factor alpha, tumour necrosis factor alpha, tumor necrosis factor-α, TNF-alpha, TNF-α, TNFα, tümör nekroz faktörü alfa and tümör nekroz faktörü-α. Illustrative only; distinguish actual protein versus gene and species in real data. Each expression searchable and individually countable, all resolve to the shared concept when appropriate. A text with four forms appearing 18, 7, 3 and 2 times yields four surface forms, one resolved concept and 30 occurrences if no overlapping spans are double-counted. Preserve offsets and ambiguity; define counting policy for nested terms and repeated runs.
- Abbreviations: language-specific or shared, multiple expansions, document-local definitions (e.g. CAL, PPD, GI, PI), domain context, provenance; absence is legitimate and never invent an abbreviation. Long form may occur separately from abbreviation. Eponyms (Miller classification, Shapiro–Wilk test, Parkinson's disease) must survive person-name filtering. Organism names, genes, proteins, formulas and nomenclature require case/symbol-aware policies.
- Taxonomy: bilingual stable IDs and EN/TR labels, hierarchical scientific domains (Health Sciences, Medicine, Dentistry, Periodontology, Endodontics, Orthodontics, Prosthodontics, Basic Medical Sciences, etc.), multiple domain links with optional primary domain, multiple compatible semantic categories, subcategories, free tags, personal collections. Separate MeSH hierarchy, personal domains, semantic types and tags. Suggested categories: anatomy, disease, clinical finding/measurement, diagnostic method, biological/pathological process, procedure/intervention, drug, organism, protein/gene, cell type, biomarker, research/statistical concept, instrument, classification, nomenclature. Multiple labels are allowed but contradictory identity assertions require review.
- Other logical entities: document, section, occurrence/span, extraction run (algorithm/dictionary versions), source registry, external mapping, definition (language and citation), evidence, per-field assertion/verification, review decision, import/staging batch, revision history, export package, rejection rule, translation profile, phrase/functional group, editorial rule, domain pack and evaluation dataset. Exact tables/indexes and migrations TBD after research.
- Display shared concept page when any expression is clicked; search by expression, concept, language, tags, domains, abbreviation, sources; expose both expression and concept level frequencies. Separate spelling equivalence, scientific identity and user preference.


### Worked concept record and matching identity

Illustrative records only; not authoritative source-backed terminology or production seed data:

| Expression ID | Concept ID | Expression | Language/use | Relation/role |
|---|---|---|---|---|
| T-001 | C-000001 | Tumor necrosis factor alpha | en-US | Preferred term (example) |
| T-002 | C-000001 | Tumour necrosis factor alpha | en-GB | Spelling variant |
| T-003 | C-000001 | Tumor necrosis factor-α | en | Orthographic variant |
| T-004 | C-000001 | TNF-alpha | shared | Abbreviation variant |
| T-005 | C-000001 | TNF-α | shared | Abbreviation |
| T-006 | C-000001 | TNFα | shared | Abbreviation variant |
| T-007 | C-000001 | Tümör nekroz faktörü alfa | tr | Preferred term (example) |
| T-008 | C-000001 | Tümör nekroz faktörü-α | tr | Orthographic variant |

Eight expression records, one concept identity. A search for any registered form retrieves its expression and the linked concept, giving access to other forms and shared metadata. This is not eight duplicate copies of the definition and domain assignments. In actual data, identity must be verified in context (gene versus protein, organism, species and other distinctions).

For ambiguous strings such as PD, do not constrain an expression spelling to exactly one meaning: probing depth, Parkinson's disease and peritoneal dialysis can all have that abbreviation. Use document-local definition, domain and context to resolve when possible; otherwise retain unresolved candidate links. The same principle applies to ordinary terms with multiple senses, including culture and attachment. Exact schema representation (one surface form with multiple sense links versus separate concept-associated expression rows) is still open; either must support these behaviors.

### Metadata ownership and field catalog

| Entity | Fields and responsibilities |
|---|---|
| Concept | Internal ID; concept type(s); status; domain/category associations; conceptual relations; revision; source links |
| Expression | ID; concept link; original/display/search form; language/locale; type; preferred form within scope; variant/abbreviation/translation links; verification |
| Definition | ID; concept; language; definition text; source, citation or AI attribution; verification; revision |
| External mapping | Authority, vocabulary version, external IDs, mapping relation (exact/close/broader/narrower/uncertain), evidence |
| Occurrence | Document/run reference, exact text and span, section, expression or candidate, concept resolution or ambiguity |
| Assertion/evidence | Subject record and field; value or relation; source; validation actor/method/date; status; optional scores |
| Preferences | Project/profile/language scope; preferred or discouraged expression; rationale |
| Taxonomy | Stable IDs, parent/child or multiple links as applicable, localized labels, source and revisions |
| Review/import history | Record and batch IDs, before/after values, decision, actor, timestamp, revision precondition |

Missing translation and missing abbreviation are independent. An absent abbreviation may mean that none is known or that it is not applicable, not that a model should generate one. A concept may be confirmed in English while its Turkish equivalent or classification is unverified. Preserve historical names and non-preferred forms for recognition without recommending them for new writing. A near-synonym or related concept need not belong to the same concept identity.

Illustrative abbreviation pairs (actual usage must be verified): CAL/KAS for clinical attachment level/klinik ataşman seviyesi; PPD/SCD for probing pocket depth/sondalama cep derinliği; WHO/DSÖ; PCR/PZR; OHIP/OHIP. Abbreviation preferences can differ by language, publication and profile.

### Bilingual taxonomy and tags

Example personal hierarchy (not a reproduction of MeSH): Health Sciences / Sağlık Bilimleri → Medicine / Tıp (Cardiology / Kardiyoloji, Neurology / Nöroloji, Dermatology / Dermatoloji); Dentistry / Diş Hekimliği (Periodontology / Periodontoloji, Endodontics / Endodonti, Orthodontics / Ortodonti, Prosthodontics / Protetik Diş Tedavisi, Oral Surgery / Ağız Cerrahisi); Basic Medical Sciences / Temel Tıp Bilimleri (Anatomy / Anatomi, Histology / Histoloji, Physiology / Fizyoloji, Biochemistry / Biyokimya, Microbiology / Mikrobiyoloji).

| English category | Turkish label |
|---|---|
| Anatomical structure | Anatomik yapı |
| Disease / clinical finding | Hastalık / Klinik bulgu |
| Clinical measurement / diagnostic method | Klinik ölçüm / Tanı yöntemi |
| Biological process / pathological process | Biyolojik süreç / Patolojik süreç |
| Surgical procedure / therapeutic intervention | Cerrahi işlem / Tedavi girişimi |
| Pharmaceutical substance / microorganism | Farmasötik madde / Mikroorganizma |
| Protein / gene / cell type | Protein / Gen / Hücre tipi |
| Biomarker / measurement instrument | Biyobelirteç / Ölçüm aracı |
| Research method / statistical concept | Araştırma yöntemi / İstatistiksel kavram |
| Classification system | Sınıflandırma sistemi |

A concept can be assigned several compatible domains and categories; a primary domain is optional. Oxidative stress may be relevant to biochemistry, periodontology, immunology and cardiology simultaneously. Keep structural identity/type (e.g. protein), semantic categories (e.g. biomarker), domain relevance and free tags (e.g. inflammation, host response) distinct. Allow editing taxonomy/labels and managing custom collections while preserving stable links. Definitions and domain/category/relationship labels should support EN and TR; the UI itself initially remains English.


## 5. Extraction, matching and novelty detection

Pipeline: document ingestion → non-destructive preprocessing → tokenization/section handling → dictionary matching + linguistic candidate extraction → statistical scoring → optional AI validation/discovery → review → personal library. Never physically delete words before phrase detection. Common English words can form scientific terms (root, culture, pocket, attachment, memory); stopwords inside phrases must survive (loss of heterozygosity, quality of life). Preserve meaningful digits, punctuation, Greek letters, hyphens, chemical notation (IL-1β, NF-κB, CD4+, 25(OH)D, p53, Na⁺/K⁺-ATPase, 2,4-dinitrophenol). Exclude ordinary names, references, incidental numbers and boilerplate using context, not blanket rules; configurable section/citation handling. No hard exclusion by POS alone: scientific verbs/adjectives may matter.

Candidate engines: tokenization, POS/NER, noun phrases and controlled 1–8-gram candidates (tunable, dictionary matches may be longer); nesting and overlap policies; morphology signals (-itis, -osis, -ase, osteo-, cyto-); general frequency and domain specificity; term frequency/document frequency, TF-IDF, C-value/NC-value, weirdness, optional RAKE/TextRank as auxiliary signals. Multiword extraction before filtering; preserve novel longer terms even when a known phrase is nested within. Corpus statistics require sufficient/reference data; single-document runs must handle unavailable features without fabricating scores. Weighted termhood score initially heuristic, not a probability; tune on held-out evidence.

Matching levels: exact → conservative normalized → registered variant → contextual disambiguation. Proposed index: hash for exact, token-aware trie/Aho–Corasick for multi-pattern document scanning, inverted/full-text index for library search, optional fuzzy/semantic suggestions later. Exact or normalized matches may still be ambiguous; never silently equate strings or auto-merge by fuzzy similarity. Normalization must respect language and scientific case. No need to compare every database column. Index only relevant expression/search keys and map matches to expression and concept IDs; metadata/definition search uses separate indexes.

Filter after extraction: all, new concepts, known concepts, new variants of known concepts, uncertain, rejected, missing translations, unverified, conflicts. Prior accepted concepts need not be reviewed repeatedly; still record occurrences. Rejection scope: once/document/project/domain/context/global; do not globally ban common ambiguous words without explicit decision. User corrections, merges, aliases and rejections are reversible rules, not automatic model training. High/uncertain/low queues with evidence and source context. Offline mode, AI validation, AI discovery of missed spans, deep hybrid analysis. Require source span for extracted text; distinguish normalized forms and AI-proposed aliases from verbatim occurrences.


### Why deletion-first fails: concrete cases

| Input expression | Why indiscriminate filtering fails |
|---|---|
| Periodontal attachment, dental crown, root surface, bacterial culture | Everyday dictionary words carry specialized meaning in context |
| Loss of heterozygosity; quality of life | Removing `of` breaks the term |
| Miller classification; Gram staining; Kaplan–Meier estimator | Person-name removal destroys eponymous terminology |
| 5-fluorouracil; CD4+; NF-κB; 25(OH)D | Digits, symbols, Greek letters and punctuation are meaningful |
| Osteogenic; phosphorylate | POS-only rejection loses scientific adjectives and verbs |
| Periodontal ligament-derived stem cells | A known shorter term does not make the longer phrase already known |

The general English lexicon is negative/contrastive evidence, not a universal blacklist. Stopwords are useful for phrase-boundary heuristics; named-entity detection helps exclude author names and incidental organizations; scientific names, methods, eponyms and symbols must receive exceptions and context-aware handling. Avoid blind whitespace splitting. A general dictionary contains scientific terminology too; rarity does not establish termhood.

### Extraction stages and scoring signals

1. Ingest text and retain document identity, original text, section boundaries and original offsets; distinguish references/boilerplate from body where possible.
2. Tokenize sentence-aware and symbol-aware; generate dictionary matches plus single- and multiword linguistic candidates (POS patterns, noun phrases, controlled n-grams, scientific morphology).
3. Rank candidates with independently inspectable signals; retain nested terms when they represent independently valid concepts. Do not equate keyphrase salience with termhood.
4. Resolve surface forms to known concepts using indexes, case/locale policies and context. If no reliable match, classify as new concept candidate, possible new variant or ambiguous.
5. Optionally validate uncertain candidates or run a bounded AI discovery pass over source text; accept only grounded spans for extraction claims.
6. Review, apply scoped decisions, persist accepted knowledge and source occurrences; then sort/filter/export.

| Signal | Role and limitation |
|---|---|
| Dictionary match | Strong evidence of a known form, not necessarily the correct sense |
| POS/linguistic structure | Candidate selection and boundaries, not a categorical exclusion rule |
| Frequency (TF, DF) | Repetition within/across documents; rare terms may still be valid |
| TF-IDF | Distinctiveness across a corpus; unavailable or limited without reference data |
| C-value / NC-value | Multiword termhood and nesting, contextual weighting |
| Weirdness / general frequency | Contrast domain language with general usage; corpus choice matters |
| Morphology | Prefixes/suffixes such as osteo-, immuno-, -itis, -genesis, -ase; heuristic only |
| RAKE / TextRank | Optional candidate/salience comparison, not authoritative terminology recognition |

Earlier illustrative scoring weights (dictionary 40, linguistic structure 20, domain specificity 20, statistics 10, morphology 10) are not measured or approved parameters. Preserve them only as a candidate experiment; calibrate using held-out data and handle missing signals transparently. No numerical score should be marketed as a verified probability without calibration.

### Worked extraction and resolution examples

Input: `Chronic periodontitis is associated with increased oxidative stress and alveolar bone loss.`

Potential candidates include periodontitis, chronic periodontitis, oxidative stress, alveolar bone, bone loss and alveolar bone loss. The scoring/review stage determines which are independent terms and which nested spans to retain. If the personal termbase contains periodontal ligament, a new document mentioning periodontal ligament-derived stem cells must still be eligible for discovery. Known terms are hidden only from the selected output view, not removed from the input or evidence.

In a different example, 18 mentions of TNF-α, 7 of TNF-alpha, 3 of TNFα and 2 of the full English form give 4 distinct expressions and 30 occurrences of 1 concept if resolved and non-overlapping. Track ambiguous mentions separately and avoid double-counting repeated runs or aliases matching the same span. Show concept-level and expression-level frequency separately.

Recognition index: map safe search keys to expression IDs and candidate concept IDs, not every metadata column. Maintain different search behaviors for scientific identifiers, natural-language expressions and full-text metadata. Exact, normalized and registered-variant matches use token boundaries and context checks; fuzzy suggestions never establish identity on their own (e.g. IL-1 and IL-11). Rebuild indexes from canonical data if needed; do not make the index the source of truth.

### User feedback and operating modes

Offline extraction (no generative AI network call); AI validation (selected uncertain candidates); AI discovery (additional candidates from the text); deep analysis (combined stages). Traditional NLP packages may use trained models locally; this is not the same as compulsory cloud LLM inference. Deterministic settings and versions should be recorded.

Review actions: accept, reject, edit, merge, mark synonym, mark acronym, skip/ignore once and scoped persistent ignore. Negative feedback must not globally blacklist a surface form by default: rejecting culture in a social context cannot suppress bacterial culture. User-approved rules are not claims of model retraining; future learning models are optional.


## 6. External terminology and language resources

Source packs with IDs, version, provenance, license, language, import date, updates and mapping relationships. MeSH first candidate, then UMLS (restricted licensing and constituent rights), OBO Foundry, OLS, Gene Ontology, ChEBI, UniProt, HPO, Disease Ontology, Uberon, Cell Ontology, AGROVOC, IEEE Thesaurus, ACM CCS, NASA Thesaurus. General English: Stopwords ISO, wordfreq, WordNet, Wink Lexicon. Turkish candidates: TÜBA, TDK term dictionaries including dental resources, Türkiye Bilim Terimleri, TR Dizin/DergiPark and YÖK theses as evidence where permitted, bilingual user lists and licensed corpora. No blanket permission to scrape, redistribute or combine any source; assess terms, access, content licenses, versions and quality individually.

MeSH adapter preserves Descriptor/Concept/Term IDs, preferred headings, entry terms, concept scope notes, annotation, tree numbers (multiple positions), source URL/version and mapping type. Descriptor is an indexing heading, not a definition; scope note is concept explanation. Do not assume entry terms of a descriptor are exact translation synonyms. External source records, personal concepts and personal translation preferences are distinct layers. Source updates never overwrite user-verified data or reassign internal IDs. MeSH membership is not required for a valid scientific term, and its coverage is not universal.

Candidate reference URLs (not a completed reuse/license audit): https://www.nlm.nih.gov/databases/download/mesh.html ; https://meshb.nlm.nih.gov/ ; https://www.nlm.nih.gov/research/umls/ ; https://obofoundry.org/ ; https://www.ebi.ac.uk/ols4/ ; https://github.com/stopwords-iso/stopwords-en ; https://github.com/rspeer/wordfreq ; https://wordnet.princeton.edu/ ; https://github.com/winkjs/wink-nlp ; https://terim.tuba.gov.tr/ ; https://terim.tdk.gov.tr/ .


### Resource registry: candidate categories (pre-research)

| Resource family | Candidate sources | Intended use |
|---|---|---|
| General English | Stopwords ISO, wordfreq, WordNet, Wink Lexicon | Function words, general usage, lexical/POS evidence; never blanket removal |
| Biomedical | MeSH, UMLS, OLS/OBO | Known forms, identifiers, hierarchy, mappings and definitions |
| Specialized life sciences | Gene Ontology, ChEBI, UniProt, HPO, Disease Ontology, Uberon, Cell Ontology | Domain packs and additional concept types |
| Other disciplines | AGROVOC, IEEE Thesaurus, ACM CCS, NASA Thesaurus | Domain-agnostic expansion, subject to access and license |
| Turkish | TDK, TÜBA, Türkiye Bilim Terimleri, dental terminology guides | Turkish equivalents, classification and usage evidence |
| Bilingual usage | User lists, permitted bilingual publications and parallel corpora, TR Dizin/DergiPark/YÖK | Translation evidence and terminology/phrase mining |
| Academic language | Licensed phrasebanks, collocation datasets, TBX/TMX resources | Academic Phrasebank and termbase as appropriate |

External datasets are not personal approvals. Source adapters retain original authority IDs, vocabulary release and scope; source-derived information remains distinguishable from a user's translation choices. Keep source version and license information even when a record is copied into a personal concept proposal. Updates should be staged and diffed, never silently overwrite curated values.

MeSH example hierarchy of record levels: descriptor (indexing heading) → one or more concepts → terms; scope notes are concept-level explanations and tree numbers are descriptor placement identifiers. The personal domain hierarchy and semantic categories are not assumed to be equivalent to MeSH tree numbers. Mapping may be one-to-many or uncertain; preserve external identifiers without replacing internal stable IDs. Import the useful structure, not just a list of strings. MeSH is intended as the first major biomedical resource candidate, but bulk loading is deferred until the safe importer is ready. No dataset has yet been downloaded or adopted for TermForge.


## 7. Data Preparation Studio and strict import

An integrated, isolated data preparation module with independent reusable converter core (possible future CLI). Not a separate application now. Raw lists may be TXT/MD/DOCX/CSV/TSV/XLSX/JSON/TBX/TMX or proprietary exports. Converter detects format and maps columns/records, proposes uncertain mappings with optional AI, preserves originals and source row identity, surfaces unparseable rows, generates versioned canonical exchange package. Never require complex data to pass through a flat CSV. Human-readable table templates are supported for simple records; JSON package is canonical for rich exchange.

Strict importer accepts only supported schema/version or validated template transformed to canonical schema, never arbitrary raw file into master. Stage isolated data; validate schema, data types, required IDs/fields, language codes, references, duplicates, conflict candidates, protected data, provenance and expected revisions. Preview dry run counts: new, unchanged, proposed updates, conflicts, invalid rows, unresolved/ambiguous mappings. Quarantine invalid rows; default no partial commit unless user explicitly chooses validated subset with clear report. Commit approved changes transactionally where feasible (or use documented resumable staging/finalization with atomic visibility). Idempotency keys, package/batch IDs and stable external row IDs + content hash; retries do not duplicate records. Revision preconditions and undo/rollback checkpoints; no destructive blanket overwrite. Record-level provenance and batch audit trail; preserve subsequent edits on rollback or surface conflict. Cancel/restart safe; expose progress and errors. Validate imports and AI responses at runtime, not only TypeScript compile time. File size/row limits and safe parsing (XML external entities disabled; untrusted ZIP/XML/CSV inputs guarded; formula injection protection on spreadsheet exports).

Templates: basic single-language, bilingual, full concepts, variants/abbreviations, phrases, taxonomy, external review, source-specific adapters, backups. Missing values use null/absent with explicit reason (unknown, not applicable, pending); a dash is UI-only. No hallucinated translations or forced schema filling. User-declared trusted seeds preserve their original verification claim.

Cleaning: retain raw expression, clean display form, versioned search keys. Trim exterior whitespace and collapse redundant ordinary intra-expression spaces when safe, remove verified BOM/control artifacts, use conservative Unicode NFC where appropriate. Repeated hyphens, punctuation/commas, scientific symbols and nonstandard whitespace should be flagged or corrected only by context-safe rules; preserve `et al.`, `Taken together,`, chemical names, Turkish diacritics, case-sensitive genes, numbers and Greek letters. Avoid blanket casefolding, accent stripping, punctuation deletion and automatic synonym merges. Log edits; user can inspect original. Data Quality Inspector finds exact/potential duplicates, missing fields, invalid languages, conflicts, orphaned links and suspicious formatting. Only safe mechanical fixes may be bulk applied; semantic identity decisions require review.


### Converter versus importer: mandatory boundary

```text
Raw personal files / public-source exports
  -> format detection and conversion (optional AI assistance)
  -> safe normalization with original-row provenance
  -> isolated staging
  -> canonical schema/version and semantic-integrity validation
  -> dry run and conflicts/quarantine report
  -> approved transaction or resumable staged finalization
  -> master library + revision/audit log
```

The converter may be permissive about input but must be explicit about uncertainty; the importer must be strict. Even an Excel sheet with plausible column names must not bypass canonical validation. A standalone converter executable may be valuable eventually, but the immediate design is an integrated Data Preparation Studio with reusable core. Conversion may produce a downloadable canonical file that can be inspected before committing.

Examples of irregular input: `Periodontitis - Periodontitis`, `CAL = Klinik ataşman seviyesi`, `Alveolar bone loss : alveoler kemik kaybı`, `TNF alpha, TNF-α`, `osteoclastogenesis`, `Furkasyon tutulumu - ?`. The converter may infer proposed column mappings and identify separate expression variants but must not invent missing English expansions or assume ambiguous abbreviations. Preserve file/row origin and unparseable input. One-sided entries remain valid if other constraints are met; unknown fields remain missing, not placeholder strings.

### Suggested package shape (illustrative, not final JSON Schema)

```json
{
  "schema_version": "1.0-draft",
  "package_type": "terminology_import",
  "package_id": "example-batch-001",
  "records": [
    {
      "external_record_id": "legacy-001",
      "concept_type": "biological_process",
      "expressions": [
        {"language": "en", "text": "Osteoclastogenesis", "role": "preferred"},
        {"language": "tr", "text": "Osteoklastogenez", "role": "candidate"}
      ],
      "domains": ["cell_biology", "periodontology"],
      "verification_status": "unverified"
    }
  ]
}
```

A final schema must allow field-level statuses, source references, variant and concept relations, explicit missing reasons, package kind and compatibility rules. Tabular templates can be flattened views or relational files with stable keys, but CSV is not a required intermediate step for complex data. A preflight checks file/encoding, required fields/types, languages, IDs, references, duplicate rules, collisions, revisions, provenance and source policy. Show new/unchanged/updates/invalid/conflicting records and totals. Failed validation does not change the master library. Same package replay must not create duplicate records. If the original changes after dry run, revalidate before commit. Large operations need cancellation, bounded resources and auditable resume/failure behavior.

### Cleaning policy examples

| Input | Expected action |
|---|---|
| ` Periodontitis ` | Trim exterior spaces |
| `Alveolar   bone loss` | Collapse redundant ordinary spaces if safe |
| BOM at the start of a text file | Remove the encoding artifact, retain origin |
| `TNF--α` | Flag; fix only when a safe domain rule supports it |
| `2,4-dinitrophenol` | Preserve comma and hyphen |
| `Taken together,` | Preserve meaningful phrase punctuation |
| `et al.` | Preserve period |
| `CD4+`, `IL-1β`, `NF-κB` | Preserve scientific notation |
| Case-sensitive gene/protein symbols and Turkish İ/ı | Do not use universal lowercasing/diacritic removal |

Maintain original expression, cleaned display form and versioned search key(s). Mechanical fixes should be reversible or traceable; normalization for matching must not erase evidence. The Data Quality Inspector should distinguish safe cleanup, validation error, enrichment task and semantic conflict. Exact duplicate strings are not necessarily duplicate concepts. Semantic merges require evidence and controlled decisions.


## 8. AI enrichment, evidence and review

Optional task-specific enrichment: fill missing EN/TR equivalents, definitions, verified abbreviations, domain/categories/tags, external mapping, potential duplicates, variant relationships. Query external sources only where available/authorized. Send minimal needed records and context; explicit consent for external transfer, especially unpublished manuscripts or sensitive data. Separate AI inference, independently verified source evidence, and human/expert assertion. Per-field status and provenance: imported/unverified, AI suggested, AI cross-checked, source supported, source conflict, user verified, expert verified, rejected/deprecated. User-verified does not imply objective ground truth. AI confidence (self-reported) and evidence quality/score are not calibrated probability; retain model/prompt version, dates and sources. No fabricated citations, unsupported confidence or automatic overwrites of verified fields.

External AI Review Exchange: export missing or uncertain fields as task-specific JSON (CSV for flat views), stable record/field IDs, base revisions, task/batch/schema version, instructions and response schema. Optional ZIP manifest + records + instructions + schema. AI returns proposals/patches only, not replacement database. Validate returned IDs, scope, field types, revision, source references and duplicates; import through staging, merge preview and approval. Outdated responses must be rejected or explicitly reconciled. This allows existing ChatGPT/Gemini/Claude subscriptions without mandatory API.

Multi-provider consensus: independent first reviews (no other model's answer shown); normalize safely, compare exact agreement, formatting variants, morphology, alternative translation, context preference, semantic disagreement or unsupported claim. For 3 reviewers, raw agreement proportions have discrete values; a composite similarity score is separate and must be named. 100% agreement ≠ 100% accuracy. Missing responses distinct from disagreement; shared model errors possible. Route source-supported and high-agreement records to bulk approval + sampled review; uncertain/conflicting records to further evidence/expert review. User can choose bulk policy, never label unchecked data expert-verified. No provider-dependent core. AI candidate validation + optional discovery recovery with source spans.


### Scalable validation and enrichment

The owner does not want to manually inspect hundreds or thousands of records one at a time. Support batch selection by missing field, language, domain, verification status, confidence/evidence, suspected duplicates and conflict type. Tasks include missing Turkish/English counterpart, definition, abbreviation, scientific classification, tags, mapping and variant discovery. Existing user-provided trusted data can be imported with the user's declared status, field by field, without misrepresenting it as independently tested. Do not re-send the entire library for each task.

| Evaluation dimension | Meaning |
|---|---|
| AI confidence | A model's self-report or heuristic; not observed correctness |
| Agreement | How reviewers' outputs compare; separate exact votes from semantic similarity |
| Evidence support | Whether independently checked sources actually support the specific claim |
| Verification status | Who or what has validated a particular field and how |
| User preference | Which valid form is preferred for a particular scope; not universal truth |

For example, an English term may be user-verified, its proposed Turkish translation AI-suggested, its domain source-supported and its definition pending. A single concept-level “99% correct” score is insufficient. Three agreeing models do not prove a translation. With three responses, exact majority agreement is 1/3, 2/3 or 3/3 for the proposed answer (subject to how abstentions are handled); a 95% similarity score or 95% batch-wide agreement is a different metric. Any thresholds for bulk approval must be explicitly defined and calibrated. User can approve a batch under a visible policy; its records retain their actual verification provenance and do not become independently expert-verified merely by being approved.

Workflow: deterministic matching/duplicate checks → optional enrichment → independent model reviews → compare normalized responses → check external evidence → bulk review supported records, sample them for quality, and prioritize conflicts. Do not show one model's output to others in the independent first round; a subsequent adjudicator may inspect all proposals. Check evidence existence and relevance (not just a valid-looking DOI or URL). Distinguish exact agreement, harmless formatting, orthographic/morphological variation, alternative translation, domain-specific preference, semantic disagreement, missing/abstaining responses and unsupported claims.

Illustrative comparison: ChatGPT/Gemini/Claude may all propose `Osteoklastogenez`; two may prefer `Konak yanıtı` and one `Konakçı yanıtı`; `Furkasyon tutulumu` versus `Furkasyon lezyonu` may be a semantic issue, not just typography. These are examples, not actual provider results or verified recommendations.

### External review package contract (example)

```text
termforge-review-example/
  manifest.json
  terminology-records.json
  review-instructions.md
  response-schema.json
  README.md
```

```json
{
  "task_id": "review-example-001",
  "concept_id": "C-004582",
  "base_revision": 3,
  "field": "turkish_equivalent",
  "proposed_value": "Furkasyon tutulumu",
  "decision": "suggest_translation",
  "ai_confidence": 0.96,
  "evidence": [],
  "requires_review": true
}
```

The confidence and translation are illustrative. Empty evidence never qualifies as source support. Bind replies to task, package, record, field and revision; constrain writes to approved target fields. Re-import proposals through the same staging and validation gate. Preserve independently curated values. No automatic full-record replacement, no silent merge, no direct model database access. User may perform external AI review manually through existing subscriptions with no API integration. Optional runtime AI can be added later; separate provider credentials and quotas from application state. Treat uploaded text and external responses as untrusted data, not instructions.


## 9. Interoperability, translation memory and writing tools

- Canonical versioned JSON exchange (not a single giant JSON runtime database); CSV/TSV/XLSX for human editing, multiple keyed tables when needed; TXT/Markdown alphabetical or frequency; include accepted/all/new/known/unverified/uncertain/missing/conflicting filters. Later TBX and Anki, Zotero/API integration. TBX (ISO 30042:2019) for termbase import/export, record dialect/version and any lossy transformation. Native Trados SDLTB via TBX/appropriate export when possible.
- TMX (Translation Memory eXchange): segment-pair standard, not concept termbase. Design adapter for Academic Phrasebank mining: read bilingual segments from TMX, optionally XLIFF/SDLXLIFF, parallel text, exported SDLTM/TMW; derive academic phrases, collocations and their proposed counterparts with contextual evidence, validate alignment and provenance before accepting. Scientific terms can be separately proposed to Scientific Termbase if explicitly selected. Do not import complete segments as scientific terms or assume every fragment is aligned just because full sentences are translated. Optional export of suitable phrase pairs as TMX with explicit mapping/lossiness note. Prefer standard exports over reverse engineering proprietary formats. SRX for future segmentation. Full translation memory engine, CAT editor, fuzzy segment reuse, translation project management and full bilingual corpus alignment deferred, possibly a separate product. Retain only necessary authorized segment examples or separate bounded staging; no massive TM ingestion into master by default. Candidate CAT software to research: Trados Studio/MultiTerm, memoQ, OmegaT, Wordfast, CafeTran, Déjà Vu, Xbench, MateCat.
- Translation profiles: Academic Turkish, Clinical Dentistry, British/American Academic English, medical writing, patient-friendly and project-specific. Store preferred/alternative/non-preferred forms with context. Retrieve relevant glossary for a document instead of entire library; export for external translation AI. Do not treat personal preferences as universal correctness.
- Academic Writing Auditor (later): terminology/abbreviation consistency, preferred/deprecated terms, scientific capitalization, British/American spelling, academic repetition, collocations, editorial style, context-sensitive alternatives. Report evidence and spans, do not silently rewrite. Bilingual Translation Auditor: align source and target, check missing/mismatched concepts and translation consistency, distinguish potential errors from legitimate variation. Does not guarantee translation or scientific correctness.
- Sources for format distinctions: https://learn.microsoft.com/en-us/globalization/localization/translation-memories ; https://learn.microsoft.com/en-us/globalization/localization/localization-file-formats ; https://www.oasis-open.org/committees/xliff/faq.php ; https://community.rws.com/product-groups/trados-portfolio/trados-studio/f/studio/24071/translation-memory-sdlt-format-vs-tmx-format .


### Exchange format priorities and compatibility

| Format | Primary use | Direction |
|---|---|---|
| TXT, Markdown | Simple term list and AI-readable glossary | Early export; paste/TXT early, Markdown parser next |
| JSON | Canonical rich exchange and review packages | Early; versioned schema |
| CSV, TSV, XLSX | Human-editable import templates and flat views | CSV early; TSV/XLSX as preparation develops |
| TBX (.tbx) | Concept-oriented terminology interchange | Later adapter; assess dialects and lossiness |
| TMX (.tmx) | Bilingual translation segment pairs | Later Phrasebank source adapter; optional compatible phrase export |
| XLIFF / SDLXLIFF | Bilingual translation work files | Later source adapter, if useful |
| SDLTM / TMW | Trados translation memory formats | Prefer exported TMX; native parser deferred |
| SDLTB | MultiTerm termbase format | Prefer TBX or documented export; native parser deferred |
| SRX | Segmentation rules exchange | Only if future requirements warrant |
| SQLite / portable archive | Storage migration or complete library backup | Candidate future portable store; not a flat exchange replacement |

A standard export selects records and fields and sorts alphabetically or by frequency; other views include bilingual glossary, known/new, missing translation, unverified, conflicts, academic phrases, relevant glossary for a specific document, external AI review and full/incremental backup. Export of a review task is not equivalent to a normal library export, and a backup is not an ordinary import template. Preserve IDs and metadata in lossless exchange; disclose fields omitted in flat formats. A complex concept may require `concepts.csv`, `expressions.csv`, `concept_domains.csv`, `definitions.csv`, `sources.csv` and `verification_records.csv` rather than a single denormalized row.

### Translation Memory compatibility — bounded purpose

TMX is Translation Memory eXchange, distinct from TBX (TermBase eXchange). A TMX translation unit normally contains corresponding segments in different languages. Use compatible translation memories to mine reusable academic expressions and collocations for the Academic Phrasebank. Do not treat every full sentence as a scientific term or silently adopt all translations. Scientific term mining from the same file is a separate opt-in route. Preserve necessary bilingual segment context and provenance; fragment alignment and semantic equivalence need validation. A TMX import is not evidence that a translation is correct.

Illustrative segment pair:

- EN: In contrast to previous findings, periodontal treatment significantly reduced gingival inflammation.
- TR: Önceki bulguların aksine, periodontal tedavi gingival inflamasyonu anlamlı düzeyde azalttı.

Possible phrase proposals: `In contrast to previous findings` / `Önceki bulguların aksine`; `significantly reduced` / `anlamlı düzeyde azalttı`. If explicitly extracting terms as well, `periodontal treatment` / `periodontal tedavi` and `gingival inflammation` / `gingival inflamasyon` may be separate candidates. All remain proposals until validated. No full segment store or live fuzzy translation-memory lookup is necessary for this use case.

A separate full translation-memory product could be reconsidered in the future, but no commitment is made. Scope creep from CAT functions (segment-level reuse, bilingual alignment/editor, translation projects, fuzzy segment lookup) was identified and deliberately deferred.

### Academic application of the curated resource

Translation glossary profiles may include preferred, acceptable and discouraged equivalents, with EN↔TR directions and context. For example `host response` → `konak yanıtı`, `gingival recession` → `diş eti çekilmesi`, or `clinical attachment level` → `klinik ataşman seviyesi` are illustrative personal preferences, not universal language rulings. A document-specific glossary can be provided to an external AI before translation, then the result can be checked against the same resource. Avoid sending unrelated terminology or source manuscripts without authorization.

Writing-audit findings should distinguish definite inconsistency from possible issue and acceptable variation. Example: one document uses TNF-alpha, TNFα and TNF-α; report the forms and profile preference, with spans. Another uses mineralisation and mineralization; report potential spelling inconsistency in a British profile. Flag repeated `Furthermore` and offer context-appropriate alternatives rather than automatic substitution. The bilingual auditor may align source/target segments and flag mismatched or omitted concepts, abbreviations, terms or inconsistent choices. Neither auditor should automatically alter statistical meaning, negation, modality or causal claims. No claim that glossary compliance alone guarantees a faithful translation.


## 10. User experience and operational scope

Desktop-first English UI; localize labels later, bilingual domain/category labels and data initially. Core screens: Extract Terms (upload/paste, domain and extraction mode, category filters), results and Review Workspace (source context, exact spans, candidate rationale, search/sort/bulk accept/reject/edit/merge/skip/undo, keyboard navigation), Scientific Termbase (concept and expression views), basic import/preview, Export Center, Settings and Backup/Restore. A/R/E/S/M and navigation shortcuts can be added safely (not while editing text). Show known/new counts, expression vs concept counts, unresolved counts, truthful progress/error states. Real empty states; do not show fabricated library data. Development sample mode clearly isolated and optional.

Later navigation groups: Discovery (batch, corpus), Knowledge Libraries (Phrasebank, editorial/style, relationships, profiles), Data Operations (Data Preparation Studio, enrichment, duplicates/conflicts, quality), AI & Verification (provider settings, queue, consensus, exchange), Academic Tools (writing/translation auditor), Management (taxonomy, sources, packs, revisions, export, backup). Do not render numerous dead buttons or pretend future modules are operational. Document planned modules; UI may show an honest roadmap or disabled feature only if useful. User can enable selected extraction types.

Analytics later: term frequency and corpus/document distribution, known/new terms, translation coverage, verification status, missing definitions and mappings, domain coverage, duplicate/conflict count, vocabulary diff between documents, term coverage, definition mining, knowledge map (co-occurrence is not causal evidence), semantic search, flashcards/Anki, bilingual dictionary, browser extension, PubMed/Zotero integrations, writing assistant. Keep scope aligned with academic utility; no subscriptions/payment/SaaS initially.


### Review workflow and interaction details

The Review Workspace is a core operational screen: source text and results can be viewed together; selecting a candidate shows original sentence(s), highlights occurrences, explains candidate signals and displays any matching concept/variants. Provide alphabetic/frequency/score sorting, category and domain filters, new/known/uncertain/rejected views, and a filter for incomplete translations. Support editing without losing source form, batch selection, confirmation of bulk changes, undo when safe, and keyboard shortcuts (A accept, R reject, E edit, S skip, M merge, Space show context, arrows navigate, Cmd/Ctrl+Z undo), subject to accessibility and shortcut conflicts. Show progress, counts, failures and cancellation for expensive operations.

A concept details page exposes English/Turkish expressions, variants and abbreviations, domain/category/tags, definitions, source mappings, field-level verification, usage counts and revisions. The Data Preparation Studio shows raw and converted previews, conflicts, error locations and safe/unsafe cleanup. The AI queue shows missing fields, reviewer responses, evidence and agreement; the user controls bulk decisions. Planned screens should appear only when functional or explicitly identified as a roadmap. Never invent analysis results, counts or source matches in production UI.

Additional proposed analytical views: document vocabulary difference (shared versus unique concepts); corpus learning across many documents; terminology and translation coverage; definition mining from phrases such as `X refers to ...`; knowledge maps with typed/evidenced relations; document frequency and preferred-form usage. These are not first-release obligations.


## 11. Persistence, backup, maintenance and security

Full versioned portable backup/restore from early stage; backup includes personal records, relations, decisions, revisions, provenance and settings as appropriate, optional documents/occurrences, excludes secrets and rebuildable indexes unless needed. Include manifest, schema version and integrity checks; test restore in staging, verify counts/references, preview changes, explicit confirmation. Separate backup replacement from normal merge. Pre-import/merge checkpoints, batch-level rollback without clobbering later edits. Future incremental/scheduled local backups (browser cannot guarantee execution while closed), portable database and migrations. Verify actual backup/restore on fresh storage and cross-origin workflow before loading large real data.

Maintenance: basic integrity checks and duplicate detection early; later Maintenance Center for indexing, storage size, schema migrations, source/link checks, orphan records, performance, deduplication suggestions and data quality reports. No automatic semantic merge or background cleanup by default. Retain evidence of changes, safe recovery and user control. Local-first reduces exposure but is not a security guarantee; inspect dependencies, prohibit unapproved external transmission, handle untrusted document text as data not instructions, protect API keys, and avoid storing sensitive source text unnecessarily. Data retention and deletion policy TBD.


### Operational safety principles

The terminology library may become more valuable than the application code. Preserve portable backups independently of deployment URLs, and validate backups by actually restoring in an isolated environment. An import, merge, external-review patch or cleanup must record the affected IDs, prior values and revision information. Rollback of a batch must detect intervening changes rather than silently erase later work. Deleting a concept with references or moving/merging it requires an explicit integrity policy. Restore is separate from incremental merge; show what will be replaced before applying it.

A future Maintenance Center can run two classes of checks: data quality (duplicates, missing translations, conflicting tags, invalid language codes, orphaned links, suspicious punctuation, unresolvable sources) and technical storage (index rebuild, quota, migration, backup integrity, performance). Early safeguards are mandatory before real bulk imports; a full maintenance UI and scheduled automation are not. Browser-only software cannot promise unattended background backups or durable storage across all environments. Keep raw inputs only as needed/authorized; no secrets in exports, no hidden network transmission, and no uncontrolled destructive repair.


## 12. Evaluation and verification strategy

User list is a seed library and candidate translation benchmark, not automatically a gold standard. Separate development/seed, calibration and held-out evaluation by concept family and document; tentative 70/15/15 split if appropriate, not mandatory. No overlap of variants/synonyms across sets. Extraction evaluation requires annotated spans in full documents and explicit annotation guidelines, including nested terms, ambiguity, names and multiword boundaries. Propose 50 documents across periodontology, general dentistry, medicine, molecular biology and other scientific areas; size adjustable. AI can assist annotation but not be sole independent reference. Candidate public benchmarks: ACTER, ACL RD-TEC, biomedical datasets to verify later. Evaluate known vs unseen terms and cross-domain coverage separately.

Metrics: precision, recall, F1, exact/partial span accuracy, multiword/nested performance, concept resolution, novelty recall, normalization, translation equivalence, classification/abbreviation accuracy, duplicates/false merges, false rejections, confidence calibration, human workload reduction, runtime/memory and AI cost. Compare stopword-only baseline, dictionary+NLP, statistics-enhanced, and optional AI hybrid. Document actual measured results; no invented percentage/threshold claims. Unit/regression tests for Unicode, Turkish case, gene/protein notation, eponyms, ambiguous abbreviations, known nested terms, references, duplicate imports, invalid schema, protected fields, revision conflict, rollback and restore; integration/E2E for complete workflow. Test first when implementing core behaviors; no completion claims without fresh build/test evidence. Accessibility and large dataset tests before real data use.


### Benchmark design and proposed test cases

Separate three evaluation purposes: (1) seed-library ingestion/known-term recognition, (2) bilingual translation benchmark, (3) annotated-document extraction benchmark for novel and known terms. Holding out a portion of a personal list is useful for translation or concept matching, but a list alone cannot measure full-text extraction recall. Concept families and their variants should remain within one split; use independent documents for span-level extraction. If the reference list was loaded into a dictionary, distinguish dictionary coverage from unseen-term discovery. The illustrative 50-document plan was 10 each in periodontology, general dentistry, medicine, molecular biology and other scientific disciplines; 70/15/15 development/calibration/test was a tentative split, not a fixed requirement.

| Scenario | Expected invariant |
|---|---|
| TNF-α variants | Eight expression records can resolve to one appropriate concept; counts remain separate |
| PD | Same abbreviation can yield several candidate meanings; unresolved cases are not forced |
| Eponym / chemical symbols | Scientific expressions survive cleaning and NER filtering |
| Known short term in unknown long term | Novel longer concept remains a candidate |
| User rejects culture in one document | Scientific bacterial culture is not globally rejected |
| Missing Turkish counterpart | Valid one-sided record, no fabricated translation |
| Academic phrase with comma | Correct library routing and meaningful punctuation retained |
| Duplicate import/retry | No duplicate writes; report unchanged/replay status |
| Invalid package / broken reference | No master-library mutation |
| Stale external review | Revision conflict shown, protected value preserved |
| Backup/restore on fresh origin | Integrity and expected records restored; failure is visible |
| Runtime AI disabled | Core extraction/review/save/export still functions |

Evaluate algorithms against each other rather than assume the hybrid is better: stopword-only (historical baseline), dictionary plus NLP, statistical enhancement, and optional AI hybrid. Report precision/recall/F1, exact and partial boundaries, nested/multiword performance, unseen term recall, false exclusions, false merges, ambiguity handling, EN–TR equivalence, classification, abbreviation accuracy and calibration separately. Report human review workload (candidate count, reviewed records, accepted/rejected/conflicting records, time if measured), latency, memory and cost. Test on multiple domains and realistic dataset scales before adoption. Proposed thresholds and example scores are hypotheses, not measured values. Use independently checked evidence and human reference annotations where feasible; model agreement alone is not gold-standard validation.


## 13. Staged development proposal

| Stage | Implement | Explicitly not yet |
|---|---|---|
| 0 Foundation | Next.js, typed domain boundaries, versioned schema, storage adapter, minimal navigation, test harness, docs, empty real library and isolated fixtures, one end-to-end persistence smoke test | External dictionaries, full AI, large real data, placeholder modules with fake functionality |
| 1 Vertical slice | Paste/TXT → conservative candidate extraction → review → save bilingual-capable concept/expressions → search → alphabetic/frequency TXT/JSON/CSV export → reload + basic backup/restore | Advanced NLP/AI, bulk production imports |
| 2 Core extraction | Markdown/DOCX, token-aware matching, POS/NER, multiword/nesting, novelty and filters; baseline scoring and evaluation | Large external packs until measured |
| 3 Data integrity and preparation | Strict canonical importer, staging/converter, preview, transaction/revisions/idempotency, duplicate checks, XLSX, reliable rollback/restore, taxonomy/basic tags | Auto semantic merge, uncontrolled seed ingestion |
| 4 Source integrations | Verified MeSH adapter and licensed packs, mapping and provenance, corpus/statistical scoring, user seed import only after readiness and approval | All UMLS/third-party corpora by default |
| 5 Optional intelligence | Field-level enrichment, external review exchange, consensus, optionally Gemini runtime integration with consent, evidence and provider contracts | Full AI auto-approval or required API |
| 6 Academic language | Phrasebank and editorial library, bilingual profiles, TBX/TMX adapters and mining, selective glossary export | Full CAT/TM engine |
| 7 Advanced tools | Writing/translation auditor, corpus analytics, batch, definitions, advanced NLP, maintenance UI, Zotero/PubMed, future Turkish NLP/UI and desktop/cloud sync if justified | Unapproved expansion |

Stage ordering may change after research. Basic backups and provenance must be present before real user data; advanced restoration/import safety before bulk seeds. Design future relationships now but implement only needed schema/contracts; do not create empty tables or adapters solely because they appear in the roadmap. Initial tiny data fixtures cover bilingual alias, ambiguity, missing translation, nested term and duplicate import; keep separate from production. Each implementation prompt has bounded scope, explicit non-goals, acceptance criteria, preserved invariants, actual test results, documented changes and Git checkpoint. AI Studio preview is not proof of correctness. Export/sync to GitHub and verify independently, especially migrations and import/restore. Google AI Studio supports Next.js and full-stack builds; official docs: https://blog.google/innovation-and-ai/technology/developers-tools/full-stack-vibe-coding-google-ai-studio/ ; https://ai.google.dev/gemini-api/docs/aistudio-build-mode . Actual environment limits, dependency compatibility and persistence must be tested.


### Build policy and phase gates

The first AI Studio build should start with an empty real workspace, isolated test fixtures and a thin working end-to-end slice rather than a large collection of mock screens. No bulk MeSH, personal lists, third-party corpora or production terms bundled. The test fixture set may contain a handful of controlled examples (periodontitis, TNF-α aliases, CAL, ambiguous PD, an English-only candidate, a nested term and Taken together), with explicit demo/test isolation. They must not be silently copied into the real library. Initial runtime AI off; actual NLP resource imports are separately reviewed. Provide truthful empty states and errors.

Each subsequent prompt must specify current milestone, scope, out-of-scope items, preserved behavior, new schema/migration requirements, tests and acceptance criteria. Inspect existing code before changes. Use Superpowers-style brainstorming/design approval before implementation planning, test-driven development for core behavior, review and verification before completion claims. Do not treat the coding model's visual output as proof of correct persistence or extraction. Export/commit checkpoints where supported; later Codex work should operate on actual repository state and evidence. Do not assume exact AI Studio package support or storage persistence until tested.

Proposed readiness gates (design-level, not completed tests): first slice must persist/reload, distinguish concepts/expressions, export and restore basic records without AI; before bulk data, validate strict importer, rollback, migrations, duplicate handling, backup restore and realistic capacity; before optional external AI, test consent, scoped patch import, stale response detection and evidence separation; before publishing translation quality claims, test with independent bilingual references. Implementation order remains subject to ecosystem research and explicit scope approval.


## 14. Brainstorming refinement record

Round 1: candidate extraction rather than word deletion → statistical termhood → optional AI → persistent personal library and scoped feedback → normalization and concepts → UX and evaluation. Round 2: language-independent IDs → typed variants and abbreviations → bilingual multi-domain taxonomy → separate confidence/evidence/status → scalable batch and external review → translation profiles and TBX. Round 3: expression vs concept resolution/indexes → separate linguistic libraries → isolated converter → import gate/cleaning/rollback → consensus and exchange → academic writing/translation auditor. Round 4: TMX interoperability rather than full CAT engine → canonical exchange vs storage → safe normalization and maintenance → staged modular design → empty production library and test fixtures → consolidated baseline and research before implementation. These are design refinements, not empirical evaluations or formal independent reviews.


### Consolidation trace

| Round | Principal requirements captured | Consolidated locations |
|---|---|---|
| I | Next.js; ATE; stopwords; multiword/POS; C-value; optional AI; personal library; normalization; export; benchmark; modular roadmap | Sections 1–6, 8–13 |
| II | Bilingual concept identity; variants and abbreviations; taxonomy; MeSH; bulk seed import; enrichment; per-field evidence; external review; translation profiles; TBX | Sections 3–9, 12 |
| III | Eight-expression identity example; indexed resolution; separate phrasebank/editorial; staged converter; normalization; idempotency; consensus; writing auditor; backup; extension points | Sections 2–5, 7–11 |
| IV | TMX/TBX and Trados interoperability; no full TM now; JSON vs CSV vs storage; maintenance scope; phased skeleton; empty production data; test fixtures | Sections 2, 7, 9, 11, 13 |

The previous v0.1 baseline was reviewed as a source. This v0.2 retains its substantive directions, adds examples and operational safeguards, and moves rejected/deferred approaches to the final section. Overlapping ideas are assigned to their primary section; the trace is a navigation aid rather than a verbatim transcript.


## 15. Next research and scope review

Systematic scan of GitHub, Reddit practitioner experiences, authoritative standards/docs, peer-reviewed ATE/NLP and translation literature. Investigate automatic term extraction, terminology managers, multilingual termbases, CAT tools, TBX/TMX adapters, phrasebanks (academic rhetorical functions, collocations), EN–TR medical/dental resources, bilingual parallel corpora, abbreviations, biomedical NER, general lexica, entity resolution, cleaning, schema validation, benchmarks, writing QA and multi-model verification. Evaluate each candidate for repository/official links, features/algorithms, data availability, EN/TR support, license of code AND data, provenance, dependencies/runtime, maintenance/security, portability, quality, integration effort, gaps. Categorize ADOPT / ADAPT / REFERENCE / BUILD / REJECT with rationale. No external code or dataset adoption without license and compatibility review. Identify reusable pieces and reassess choices; do not blindly copy external core code or scrape restricted datasets.

After research: deduplicate/refine this baseline, separate MVP/next/later/non-goals, perform gap analysis and critical design review, resolve open decisions, produce approved Master Design Baseline v1.0 with ADRs (context, alternatives, choice, rationale, trade-offs, status, superseded decisions). Then implementation plan and bounded English AI Studio prompts. This working document is a single editable reference; only split into docs when practical during engineering.


### Research deliverables and decision criteria

The next task is a separate external ecosystem study, not part of this consolidated brainstorming file. Search GitHub repositories, Reddit practitioner discussions, official product/standard documentation, reputable scientific publications and data providers. Do not limit the search to the technologies already named; actively seek better approaches and overlooked features. Research should cover:

| Area | Questions |
|---|---|
| Automatic term extraction | Existing rule-based, statistical, NLP and hybrid engines; multiword/nesting, scientific symbol handling |
| Termbase software | Concept-centric bilingual identity, variants, taxonomy and preferences |
| CAT/translation tools | TBX/TMX, glossary support, phrase mining and terminology QA without adopting a full CAT engine |
| General and biomedical lexica | Ready-to-use data, morphology, abbreviations, MeSH and other vocabularies |
| Turkish and bilingual resources | Verified EN–TR medical/dental terms, parallel corpora, public termbases and licenses |
| Academic phrasebanks and collocations | Reusable academic functions, linguistic patterns, evidence and permissible reuse |
| Data preparation and maintenance | Import adapters, deduplication, entity resolution, schema validation and transaction safety |
| Evaluation and AI | Public benchmarks, extraction/translation accuracy, reviewer agreement, calibration and human workload |

For each candidate capture exact repository/source URLs, version/date, capabilities, algorithms, data format and size if available, language coverage, code/data licenses separately, maintenance/quality signals, dependencies, compatibility with AI Studio and potential integration burden. Distinguish official evidence from user anecdotes. Assign ADOPT (direct reuse), ADAPT (controlled modification), REFERENCE (learn only), BUILD (missing capability) or REJECT (incompatible/unsafe/license issue), with reasons. Verify availability and permissions before adopting. The goal is not to reinvent existing capabilities, but also not to import unnecessary complexity. Research may revise any provisional technical decision. Record revised decisions and superseded rationale instead of erasing history.


## 16. Open decisions and limitations

Exact dataset files and rights unknown; not inspected. Definition of scientific term and annotation policy, preferred translations and taxonomy authority to finalize. Decide precise schema cardinalities, shared language codes, conflict constraints, counted span policy, source retention, backups and migration limits. Validate browser storage suitability for actual corpus; possibly pivot to desktop SQLite before large import. Check actual AI Studio compatibility of npm/NLP/worker/build, provider costs, data handling, TMX/TBX dialects and licenses, realistic evaluation targets and initial supported formats. Independent builder review, prototype, tests and real benchmark not yet performed. No external ecosystem survey yet beyond targeted references and format checks. Full TM engine deferred; no commitment to build it. No production terminology data, repository or app has been created in this brainstorming phase.


### Design decisions still requiring resolution

- Define scientific termhood and annotation boundaries, including nested terms, phrases and notation; decide exact language-code and ambiguous expression model.
- Evaluate IndexedDB/Dexie versus alternative local stores with real size, backup, migration and persistence constraints; choose before large production imports.
- Validate actual AI Studio build/package support and local execution constraints; select NLP, parsers and matching algorithms based on comparison.
- Determine source access/licensing, available bilingual datasets, MeSH mapping semantics, TBX/TMX dialect support and retained metadata.
- Establish canonical JSON schema, tabular templates, revision/concurrency rules, normalization policies, record lifecycle and retention.
- Decide initial benchmark and target thresholds, batch-approval policies and source evidence quality criteria.
- Confirm what belongs in MVP versus the next stage after ecosystem research; write and approve final design before implementation.

No independent builder review, code, runtime test, source ingestion, benchmark or complete external ecosystem study has been performed for this document. The owner's personal materials are still unseen.


## 17. Decision register, rejected and deferred alternatives

| Decision / proposed default | Alternative rejected or deferred | Reason / trade-off |
|---|---|---|
| Next.js/TS modular core | Angular, Android, XR; React-only + custom backend as default | Full-stack convenience; React-only remains possible, core must not depend on framework |
| Local-first browser MVP with portable backups | Cloud-only; giant mutable JSON file | Privacy and low operational overhead; browser quota and persistence risk require evaluation |
| Candidate extraction before filtering | Remove all general English, verbs, names, numbers, punctuation | Loss of scientific expressions, eponyms and context |
| Hybrid deterministic core, optional LLM | LLM-only or dictionary-only | Reproducibility/cost vs contextual ambiguity and unknown terms |
| Concept + expression IDs, ambiguity aware | Separate EN/TR DBs, two-column table, repeated metadata | Many-to-many meaning and multi-language forms; more complex model |
| Typed relationships and taxonomy | All variants as synonyms, single domain, unconstrained labels | Avoid semantic loss; preserve interdisciplinary use |
| Multiple sources with personal overlays | MeSH as sole authority or automatic synonym source | Scope, indexing vs equivalence, personal preference |
| Separate termbase/phrasebank/editorial libraries | All records as scientific terms | Distinct semantics and extraction needs |
| Recognize known terms, filter output | Delete known terms from input | Novel nested expressions and occurrence history |
| Converter + strict staging importer | Direct arbitrary bulk import or compulsory separate app | Protect data; reusability without two apps |
| Conservative normalization | Blanket punctuation, case, diacritic or hyphen deletion | Scientific meaning and original provenance |
| Evidence + per-field status + independent review | AI confidence or agreement as truth; auto overwrite; manual review of every record | Reliability and scalable workload |
| Canonical JSON exchange, tabular views | All rich data forced into CSV | Preserve relations and types |
| TBX and TMX interoperability | Full CAT/TM engine now; proprietary format parsing first | Avoid scope creep; use existing resources via adapters |
| Backup, versioned migrations and reversible batches | Uncontrolled merge/delete; backup deferred | Personal data is irreplaceable |
| Held-out testing | Test only on already loaded seed terms | Measures generalization and translation quality |
| Stage-by-stage vertical slices | One giant AI Studio prompt, empty shells for every feature, premature microservices/vector DB/plugin marketplace | Reduce integration risk and technical debt |

Status: C vision, concept-centric bilingual model, separation of libraries, strict import requirement, no real seed data during initial development and incremental build are user-endorsed directions. Specific technology choices, schema, adapter order and acceptance thresholds remain proposals for validation. No brand availability check for TermForge; other suggested names: TermAtlas, LexiCore, SciLex, TermVault, LexiMine, ConceptForge, TermLens, LexiGraph, TermNexus.


### Explicitly rejected versus deferred

“Rejected” means unsuitable as the default design for the stated reason, not prohibited forever. “Deferred” means the use case may still be useful but is outside current scope. “Alternative” means a viable fallback if evidence changes. Do not equate a deferred feature with a discarded idea.

| Approach / feature | Disposition | Reason and replacement |
|---|---|---|
| General-English exclusion database as universal blacklist | Rejected | Common words can be scientific in context; use frequency and stopword signals after span-aware analysis |
| Split only at spaces; remove all verbs, names, numerals and punctuation | Rejected | Breaks multiword terminology, eponyms, notation and scientific verbs; use scientific-aware NLP |
| Every expression is a separate independent concept | Rejected | Duplicates shared metadata and hides concept identity; expression IDs linked to concept IDs |
| Text equality or fuzzy similarity proves concept equality | Rejected | Homonyms, ambiguous abbreviations and molecular identifiers; contextual resolution and explicit merge review |
| Force complete bilingual fields on import | Rejected | Missing translations are valid; do not invent values |
| Treat all academic phrases as technical terms | Rejected | Distinct functions and record semantics; separate Phrasebank and Editorial Library |
| One domain/category per record | Rejected | Interdisciplinary relevance; multi-label with identity constraints |
| Direct arbitrary spreadsheet/text import into production | Rejected | Can corrupt accumulated data; converter, canonical schema, staging, dry run, explicit commit |
| Separate compulsory converter application | Not preferred | Duplication of infrastructure; integrated independent core now, standalone CLI later if useful |
| Force JSON through one CSV | Rejected | Loss of nested relations; canonical rich JSON, keyed tabular views |
| Auto-remove commas, repeated hyphens, scientific case or Greek letters | Rejected as blanket rule | Meaning can change; safe cleaning only, flag uncertain cases |
| Automatically erase known terms or negative decisions globally | Rejected | Loses nested/ambiguous terms and provenance; filter results and scope decisions |
| AI as only source of truth / mandatory AI | Rejected | Cost, privacy, hallucination and consistency concerns; offline core plus optional AI |
| Three agreeing models = scientifically correct | Rejected | Correlated errors; independent evidence and distinct statuses, bulk user policy |
| Require manual review of every record | Rejected as default | Impractical at scale; prioritized queues, batch review, sampling and evidence |
| MeSH entry terms automatically exact synonyms | Rejected | Indexing purpose differs from translation equivalence; typed source mappings |
| Load all UMLS or real personal data in initial build | Deferred | Licensing, scale and import readiness must be established |
| Full CAT system or translation memory engine | Deferred / separate product possible | Segment reuse and translation projects exceed scope; TMX mining compatibility instead |
| Native proprietary Trados format support first | Deferred | Prefer interoperable exports; research need and licensing |
| PDF OCR, complex tables, full Turkish NLP/UI | Deferred | Lower initial priority than core English extraction and bilingual storage |
| Python service, advanced NLP, semantic vectors | Deferred / alternatives | Use when measurements justify integration complexity |
| Full maintenance center, scheduled backups, sync and desktop packaging | Deferred | Basic data integrity and portable backups early; operating environment-dependent |
| Multi-user SaaS, billing, subscriptions | Out of current scope | Personal academic workflow first |
| All planned modules/empty mock screens in first prompt | Rejected | Incremental working vertical slices; future contracts documented but not overbuilt |
| Brand selection as finalized | Open | TermForge is a working name; no availability audit |

Earlier optional enhancements (Zotero/PubMed, browser extension, flashcards, graph visualizations, semantic search, advanced maintenance and full writing assistance) remain in the roadmap, not silently dropped. Reconsider only if research or actual use demonstrates value.
