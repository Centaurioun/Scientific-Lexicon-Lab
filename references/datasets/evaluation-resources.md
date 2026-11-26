# 9. Evaluation resources and optional AI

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

---
Extracted from the [ecosystem research report](../../docs/research/TermForge_Ecosystem_Research_v0.1.md), dated 2026-11-26. This is a discovery-level record, not an approved adoption or current source-code audit. Exact revisions, rights, compatibility and runtime verification remain pending. No third-party artifacts are included.
