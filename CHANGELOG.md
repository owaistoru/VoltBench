# Changelog

## 6.1.0 — Real transformer panel, DC machine lab and protection (2026-12-21)

- Draw the Lab 1 transformer as the real EMS 8512 rack panel, from photographs of the bench: second row, under Variable Inductance, with all nine terminals, the 208 V and centre taps, and the number plate. This corrects v5.2.0, which showed it as a separate bench-top unit.
- Model the taps: 104 + 76 + 28 V on winding 3-4 and 60 + 60 V on winding 5-6. Winding totals and Lab 1 results are unchanged.
- Match the full-rack view to the Lab 1 photographs and correct the Variable Inductance module number to 8510.
- Colour Lab 1 leads as on the bench: blue from the supply, red elsewhere.
- Replace the Lab 4 DC generator tests with the current manual's DC machine experiment: armature resistance, magnetization curve, and separately excited motor load test.
- Add the instrument shop (extra Fluke 45 multimeters), digital DC and AC meters, fused current inputs, a fault screen that traces the short-circuit path, and a gentler sound set with volume control.

## 5.2.0 — Lab 1 bench matches the laboratory (2026-12-21)

- Draw the transformer as a separate, numbered unit on the bench top. It was shown as a rack panel with a module number, which does not exist on the ECE 370 bench.
- Place Variable Inductance (top left) and Variable Resistance (top middle) where they sit in the laboratory, with the power meters above them. Label the inductance in ohms and millihenries.
- Open Lab 1 on a "Lab 1 set-up" view with only the equipment the experiment uses. A "Full rack" view shows where each panel sits among the unused ones.
- Show V, I, P and PF together on both power meters, and name them primary and secondary instead of W1 and W2. Remove the duplicate readout tiles.
- Remove the virtual fine load adjustment, which has no counterpart on the bench. 60 and 120 ohm on both R and L are accepted as the near-rated R-L point.
- Show load switches only in the load tests; shorten the procedures; tell guided-mode users where each part is on the bench.
- Keep the electrical model, wiring rules, oscilloscope and Labs 2-4 unchanged. Small artwork fixes to the power supply, Fluke labels and stacked-lead counters apply to all labs.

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
