# VoltBench v5.0.0 — Lab 1 correction

This release corrects the transformer model and Lab 1 recording/analysis workflow against the September 2026 course manual, retaining the v3.9 bench interface and the other three labs.

- Correct representative OC/SC behavior while retaining the verified 120:120 V windings and 4–5 / 4–N supply choices.
- Apply the lossless-inductor assumption and add a labelled virtual fine adjustment for rated RL current and approximately 0.707 lagging PF.
- Validate rated OC/SC records and pair loaded/unloaded readings at an unchanged variac setting for regulation.
- Display winding resistance, rated efficiency/regulation predictions, and core/copper-loss curves over 0–4.4 A.
- Show procedures before wiring completion and explain remaining waveform limitations.
- Retain existing regressions and add Lab 1 coverage: 63 checks across package, Chromium and Firefox runs.

[Live demonstration](https://owaistoru.github.io/VoltBench/) · [Source](https://github.com/owaistoru/VoltBench) · [Tests](https://github.com/owaistoru/VoltBench/actions/workflows/test.yml).

Download the source ZIP for the application, tests, documentation and licence. Alternatively, download the standalone HTML with `LICENSE.txt`. Open it in a browser or run `npm start` in the source directory. Optional Google Fonts have offline fallbacks.

MIT licence. Copyright (c) 2026 OwaisToru and Dr. Ilamparithi Thirumarai Chelvan.

Private student reports, identities, measurements and the copyrighted manual are excluded. Public model parameters and test fixtures are synthetic examples. The linear RMS/phasor model does not reproduce distorted magnetizing current or real oscilloscope/probe measurements. See [Lab 1 notes](https://github.com/owaistoru/VoltBench/blob/v5.0.0/docs/LAB1_V5.md).

The v3.9.0 snapshot is preserved. Cite v5.0.0 for the corrected version; subsequent corrections will use new tags. No DOI is claimed.
