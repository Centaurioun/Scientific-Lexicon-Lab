# Owner-endorsed directions — working requirements index
Source: consolidated brainstorming baseline v0.2, not a replacement for it.

- Long-term platform (option C), with a small useful initial extractor; English-first analysis, EN/TR records from the start, Turkish extraction later.
- One logical concept-centric library; independent expression IDs; aliases, spelling, abbreviations, historical and deprecated forms, scoped preferences, multi-domain and category links; bilingual labels.
- Separate Scientific Termbase, Academic Phrasebank and Editorial & Style Library; academic collocations belong in Phrasebank; retain semantic distinctions and context.
- Deterministic extraction first; optional AI enrichment, evidence and external review. Model agreement is not scientific certainty.
- No blanket common-word removal; preserve scientific punctuation, numbers, nested terms, eponyms and ambiguous abbreviations. Filter known concepts after extraction, retain occurrences and new variants.
- No direct raw imports into master library; conversion, staging, validation, preview, controlled commit, duplicate/conflict review, backup and safe undo. Clean whitespace safely, preserve original scientific symbols and source data.
- Versioned JSON exchange, CSV/TSV/Excel views; TXT/Markdown exports, alphabetical/frequency sorting. TBX terminology interoperability, TMX phrase mining compatibility later, no full CAT/TM engine in initial scope.
- Real personal terms and manuscripts must remain private and outside public Git history. Start with an empty production library; only isolated synthetic/example fixtures in tests.
- Modular architecture and incremental vertical slices, no empty fake features or premature framework scaffolding in this research repo. Future Google AI Studio export will be integrated separately.
- Prefer proven components over reinvention; check exact source versions, licenses and fit before reuse.
- Preserve rejected/deferred rationale and evolving design; final product name, storage engine and technical implementation details remain open.

Detailed examples and original reasoning: [v0.2](../brainstorming/TermForge_Consolidated_Brainstorming_Baseline_v0.2.md).
