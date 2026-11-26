# TermForge (provisional)

Scientific-Lexicon-Lab is a provisional research, architecture, documentation, and engineering workspace for a future extensible bilingual scientific terminology and academic language intelligence platform. The working product name, TermForge, may change.

## Vision

The future platform is intended to support scientific terminology and academic language work through modular, incremental capabilities. Its scope and architecture remain subject to research and project owner approval.

## Status

This repository is currently documentation-first. **Application implementation has not started.** No planned capability should be understood as implemented.

## Repository organization

- `docs/` — brainstorming, research, requirements, architecture, decisions, specifications, roadmap, implementation plans, evaluation, and handoffs.
- `references/` — records for reviewed repositories, algorithms, datasets, standards, and licenses.
- `third-party/` — separately maintained third-party material and its provenance.
- `tests/fixtures/` — future non-sensitive test fixtures.

## Research and architecture workflow

The original brainstorming baselines and ecosystem research report are preserved in this repository. Start with the [documentation index](docs/README.md) and [current-state handoff](docs/handoffs/CURRENT-STATE.md). The [component adoption matrix](docs/research/COMPONENT-ADOPTION-MATRIX.md) and [external reference register](references/README.md) record proposed candidates; the next task is [deep source inspection](docs/research/DEEP-INSPECTION-PLAN.md). Record research evidence and provenance, distinguish approved requirements from proposals and experiments, and document decisions before implementation planning.

Third-party candidates must be evaluated and recorded using `ADOPT`, `ADAPT`, `REFERENCE`, `BUILD`, `REJECT`, or `HOLD`, with source version, licensing, attribution, intended use, modifications, dependencies, rationale, verification evidence, and maintenance risks. Do not clone, vendor, copy, install, or integrate external components as part of this initial workspace.

## Development approach

Develop in small, approved increments. Keep requirements, decisions, specifications, plans, and evidence synchronized. Evaluate established solutions before building project-specific components, and keep third-party code separate from original work where practical.

## Future application integration

The initial application is expected to be developed in Google AI Studio and integrated through a separate controlled engineering task after scope and architecture are approved. This repository intentionally contains no application framework, implementation code, database, authentication, deployment setup, or application-specific CI.

Public visibility does not grant unrestricted reuse. No project-wide open-source license has been selected; that requires the project owner's explicit approval.
