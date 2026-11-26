# 6. Academic Phrasebank, collocations and bilingual alignment

| Candidate | Reusable capability | Decision / limitations |
|---|---|---|
| [University of Manchester Academic Phrasebank](https://www.phrasebank.manchester.ac.uk/about-academic-phrasebank/) | Academic expressions organized by rhetorical function and manuscript section; corpus/genre-analysis method | **REFERENCE** for taxonomy and UX. University's intellectual property; no bulk redistribution right established |
| [Open Phrasebank](https://github.com/liuh886/open-phrasebank), [data list](https://open-phrasebank.readthedocs.io/en/stable/phrasebank.html) | Custom n-gram phrasebank mining, prepared collections: 3,700 medicine lines, 3,792 general Elsevier-derived lines, 2,190 book-derived academic phrases according to repository | **ADAPT mining approach**. Each collection needs provenance and rights check; a repo license does not cover third-party copyrighted books. Counts are lines, not necessarily unique or validated phrases. No verified EN–TR pairs |
| [Academic Vocabulary Lists](https://www.academicwords.info/) | Academic English vocabulary, discipline usage, concordances and collocates | **REFERENCE**; access/redistribution conditions separate; do not treat vocabulary as scientific terms |
| [Academic Formulas List paper](https://doi.org/10.1093/applin/amp058) | Corpus-based phraseology research | **REFERENCE**; use methodology, verify any dataset rights separately |
| [ACOP research](https://doi.org/10.1080/09588221.2021.1937229) | Academic collocation/phrase search based on corpora | **REFERENCE** for usage and collocation search design |
| [BERTalign](https://github.com/bfsujason/bertalign) | Multilingual sentence alignment includes English and Turkish | **REFERENCE / later offline candidate**; Python, GPL-3.0. Does not establish phrase-level equivalence; review licensing before embedding |

TRENCARD and the medical thesis corpus are more directly relevant than generic translated subtitles. They contain academic bilingual segments, which can be mined for reusable phrases, reviewed and assigned communicative functions. The initial Phrasebank must remain separate from scientific concepts. The corpus segment is evidence, not automatically a phrase pair. Example: a full translated sentence can support a candidate translation of a contrast marker and separately a periodontal term, but both need phrase-level validation. No complete Translation Memory/CAT engine is needed.

---
Extracted from the [ecosystem research report](../../docs/research/TermForge_Ecosystem_Research_v0.1.md), dated 2026-11-26. This is a discovery-level record, not an approved adoption or current source-code audit. Exact revisions, rights, compatibility and runtime verification remain pending. No third-party artifacts are included.
