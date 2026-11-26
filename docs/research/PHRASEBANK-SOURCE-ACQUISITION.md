# Academic Phrasebank data source qualification
Date: 2026-11-26. No payload acquired or redistributed.

## Open Phrasebank
Pinned repo https://github.com/liuh886/open-phrasebank/tree/e785205836f1ef80eaf4c7f05ca231993577aad0; MIT code license inspected. README lists collections and source references, not a separate verified license for every collection. Inspect all actual row content and rights before use.

| Collection | Reported lines | Source | Recommendation |
|---|---:|---|---|
| academic_phrasebank.txt | 2190 | 2014 Manchester Academic Phrasebank book | HOLD; author reports extraction errors from tables; rights not established |
| elsevier_phrasebank.txt | 3792 | Elsevier OA CC-BY corpus | candidate, prefer reproducible mining with source provenance |
| elsevier_phrasebank_MEDI.txt | 3700 | same, medicine | high-value candidate; validate actual phrases |
| elsevier_phrasebank_ENVI_EART.txt | 3700 | same, environment/earth | later domain pack |
| elsevier_phrasebank_PSYC_SOCI.txt | 3700 | same, social science/psychology | later domain pack |
| elsevier_phrasebank_awl.txt | 994 | Elsevier and Academic Word List according to README (link points to general file; tree has awl file) | HOLD until AWL provenance and rights checked |
| bawe_ngrams.csv (README link) | 1000 | BAWE | HOLD; path/payload and corpus rights not verified |

Counts are upstream claims, not measured distinct/approved expressions. Do not add counts as unique. No EN/TR translations promised. The repo's MIT license does not establish rights to the book, BAWE or unrelated corpora.

## Primary Elsevier data
Publisher confirms v2, 4 Aug 2020, 40,001 open access articles, CC BY 4.0, Daniel Kershaw and Rob Koeling: https://elsevier.digitalcommonsdata.com/datasets/zm33cdndxs/2 ; DOI https://doi.org/10.17632/zm33cdndxs.2 . Hugging Face mirror https://huggingface.co/datasets/orieg/elsevier-oa-cc-by may differ by version; inspect pinned mirror metadata and publisher checksum. Dataset card reports a dentistry category; Open Phrasebank loader lists DENT, MEDI, IMMU, BIOC, PHAR among categories. Corpus counts are not term/phrase counts; filter by discipline and verify actual coverage. Retain source IDs, citations, license notices and transformation provenance. No blanket right to unrelated Elsevier articles. 
Use data locally, not commit entire corpus. Build candidate list from authorized subset with attribution, preserve document/sentence boundaries, deterministic frequency, no remote code execution, no automatic NLTK downloads. Avoid pruning loss; retain TF and DF. Extract phrase and collocation candidates separately from scientific concepts. Mark original text and context with evidence; do not store extensive copyrighted passages or translation as verified without review.

## Bilingual and additional sources
- Manchester Academic Phrasebank official taxonomy: https://www.phrasebank.manchester.ac.uk/about-academic-phrasebank/ ; use rhetorical function/section reference, not bulk copying absent permission.
- BAWE official origin: https://www.coventry.ac.uk/research/research-directories/current-projects/2015/british-academic-written-english-corpus-bawe/ ; verify corpus access terms.
- TRENCARD https://arxiv.org/abs/2409.02667 ; source rights, exact downloadable release and alignment need review.
- English–Turkish medical parallel corpus: R34, archive not inspected; no explicit license observed. Ask permission and underlying rights. Use segment pairs as evidence for mining, not exact phrase equivalence.
- TBT/TDK/TÜBA, terminology-en-tr, UMLS: retain HOLD for bulk acquisition pending specific rights, source quality and validation.
- MeSH official release and SPECIALIST: prioritize versioned external pack after exact source license and format review. No real personal terms or datasets in public repository.

## Acquisition sequence
(1) verify rights/pin/attribution; (2) download authorized minimal sample offline; (3) inspect schema, source identity, duplication and domain; (4) mine/review or transform into validated staging package; (5) record coverage and errors; (6) owner approval, import only into private local library. Keep original data outside repository; only provenance manifests and permitted synthetic fixtures in public Git.
