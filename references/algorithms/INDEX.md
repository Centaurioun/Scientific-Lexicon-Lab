# Algorithm candidates
| Method | Purpose | Reference / qualification |
|---|---|---|
| Scientific-aware tokenization/POS and noun phrase candidates | Preserve multiword spans, symbols and offsets | Wink NLP; SciSpaCy; compare on synthetic scientific fixtures |
| Trie / Aho–Corasick | Registered expression recognition | R20/R21; boundary, overlap, Unicode and ambiguity tests |
| TF, DF, TF-IDF, C-value/NC-value, Basic/Combo Basic, Weirdness | Rank term candidates | PyATE, JATE, TermSuite, ATR4S; compare formulas and corpus assumptions |
| Approximate matching | Suggest possible variants only | OGER, QuickUMLS; never automatic concept equality |
| Contextual abbreviation resolution | Link ambiguous mentions | FDA Termset Generator, SciSpaCy; unresolved ambiguity is valid |
| Phrase and collocation mining | Separate academic phrasebank | Open Phrasebank, BERTalign; verify phrase translation, source rights |
| Entity reconciliation | Human-reviewed ID resolution | OpenRefine and TermKit |
| Calibration and independent holdout | Compare predicted and observed performance | ACTER, MedMentions, owner-labeled gold data |

Exact implementation choices remain pending. See the ecosystem report and baseline for expanded methodology.
