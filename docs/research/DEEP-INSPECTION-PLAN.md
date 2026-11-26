# Next research stage: code-level qualification
Status: ready for research; not an implementation task.

## Priority
P0: TermKit, Terminologue, FDA Termset Generator, TermitUp (locate canonical repo), Anchovy, OpenRefine, Wink NLP/model, Aho–Corasick candidates.
P1: PyATE, TermSuite, SciSpaCy, Open Phrasebank, Termate, MeSH, relevant bilingual sources and benchmarks.
P2: remaining registry entries when scope requires them.

For each repository, record repository URL, observed default branch, commit SHA/date, releases, archive state, license file at pin, dependency manifests, exact relevant file paths/symbols, tests, algorithm behavior, code/data/model rights and attribution, runtime compatibility, security and maintenance concerns. Read code without executing untrusted setup scripts. If a spike is justified, isolate it from the project and use synthetic data, no credentials or manuscripts. Record commands and results; separate source inspection from actual execution. Produce one dossier per candidate and update the matrix. Compare at least two alternatives where meaningful. Use no arbitrary stars or recency threshold as a substitute for quality.

## Acceptance
- Every P0 dossier has pinned evidence or a documented blocker.
- Candidate components map to baseline requirements and identify gaps.
- A recommendation explicitly separates ADOPT / ADAPT / REFERENCE / BUILD / REJECT / HOLD.
- No copying, dependency installation or real data ingestion until approved technical and licensing gates.
- Produce a gap analysis and scope optimization proposal before final architecture and implementation plans.

## Dossier template
ID; upstream URL; revision; inspected paths/symbols; relevant tests; feature fit; dependencies; code license; data/model license; attribution; reuse mode; verification performed; limitations; recommendation; open decisions.
