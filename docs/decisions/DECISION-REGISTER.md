# Decision register — preliminary
The detailed rejected/deferred decisions remain in section 17 of [baseline v0.2](../brainstorming/TermForge_Consolidated_Brainstorming_Baseline_v0.2.md). This index is not a final ADR approval.

| ID | Direction | Status | Reason |
|---|---|---|---|
| D01 | Concept-centric EN/TR model, separate expressions | Owner endorsed | Many forms per concept, avoid duplicate metadata |
| D02 | Scientific termbase separate from phrasebank/editorial records | Owner endorsed | Different semantics and extraction scope |
| D03 | Deterministic first; optional AI | Owner endorsed | Reproducibility and privacy |
| D04 | Strict converter/staging/import boundary | Owner endorsed | Prevent bulk corruption |
| D05 | Model agreement distinct from evidence/verification | Owner endorsed direction | Correlated errors |
| D06 | JSON exchange, multiple tabular views | Proposed detail | Lossless relationships versus flattened views |
| D07 | Modular monolith and vertical slices | Working proposal | Incremental development without needless complexity |
| D08 | Next.js/TypeScript, IndexedDB candidate | Proposed | Needs ecosystem comparison and environment verification |
| D09 | TBX and TMX interoperability, no full TM initially | Owner endorsed direction | Preserve scope |
| D10 | Empty production library; synthetic test data | Owner endorsed direction | Avoid data exposure and test contamination |
| D11 | Separate source registry and licensing gates | Owner endorsed direction | Provenance and safe reuse |
| D12 | Public documentation-first lab; no project-wide license yet | Current workspace policy | Owner choice required for license |
| D13 | No whole-repo copying at discovery stage | Proposed operational gate | Exact files and rights not qualified |

Rejected: separate language databases, two-column-only schema, blanket dictionary deletion, automatic semantic merges, treating AI confidence or agreement as truth, raw uncontrolled import, mandatory AI, importing entire licensed vocabularies by default, test leakage.
Deferred: full CAT/TM, advanced Turkish NLP, OCR, complex corpus/graph/maintenance tools, SaaS/multiuser and advanced AI capabilities. See baseline for full rationale.
