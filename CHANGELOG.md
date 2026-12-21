# Changelog

## 5.1.0 — Lab 1 oscilloscope (2026-12-21)

- Add a Lab 1 Scope tab and a direct button from Task, with primary/secondary AC voltage/current probes.
- Reconstruct saturation-shaped no-load current from a positive linear-plus-seventh-power flux characteristic. Harmonics decrease at reduced voltage and under short-circuit/load conditions.
- Normalize reactive waveforms so displayed RMS current and real power agree with the existing meters; keep the steady-state network model and other labs unchanged.
- Add timebase, channel scales, voltage triggering, freeze/run, clipping indications, THD and crest factor, plus offline CSV/SVG downloads.
- Add waveform and UI regression tests and document the model assumptions. Preserve previous releases.

## 5.0.0 — Lab 1 correction (2026-12-21)

- Check the 2026 course-manual connection diagrams: keep the 120:120 V windings and the existing line-to-line / line-to-neutral supply choices.
- Revise synthetic transformer magnetizing/core/leakage parameters to yield representative OC and SC operating points; keep machine-lab parameters unchanged.
- Treat the Lab 1 AC inductance as lossless, as assumed in the manual, and add a clearly identified virtual fine adjustment for rated R–L current.
- Distinguish loaded, initial no-load, and fixed-variac unloading records. Calculate measured voltage regulation only from matched rated-point pairs.
- Validate OC/SC operating points before estimating the equivalent circuit. Show winding-resistance records, rated efficiency/regulation predictions, and core/copper-loss curves on the specified 0–4.4 A sweep.
- Show the Lab 1 procedure before wiring is complete and document the phasor model's oscilloscope/harmonic limitations.
- Add independent Lab 1 regression checks while retaining all previous browser tests.
- Preserve the v3.9.0 tag and release. Private student reports and the copyrighted manual are not distributed.

## 3.9.0 — CEEA 2027 (2026-12-21)

- Preserve the existing v3.9 application byte for byte as `index.html`.
- Add reproducible browser tests, package checks, a local static server, and continuous integration configuration.
- Add installation, educational-use, validation, provenance, privacy, and maintenance documentation.
- Prepare a stable release identifier and static-hosting instructions.
- Apply the approved MIT licence naming OwaisToru and Dr. Ilamparithi Thirumarai Chelvan as copyright holders.

The owner approved MIT licensing and public publication. Earlier local HTML variants were reviewed for selection, not included as separate releases.
