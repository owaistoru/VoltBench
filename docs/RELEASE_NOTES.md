# VoltBench v6.1.0 — Real transformer panel, DC machine lab and protection

- Draw the Lab 1 transformer as the real EMS 8512 rack panel, from photographs of the bench: second row, under Variable Inductance, with all nine terminals, the 208 V and centre taps, and the number plate. This corrects v5.2.0, which showed it as a separate bench-top unit.
- Model the taps: 104 + 76 + 28 V on winding 3-4 and 60 + 60 V on winding 5-6. Winding totals and Lab 1 results are unchanged.
- Match the full-rack view to the Lab 1 photographs and correct the Variable Inductance module number to 8510.
- Colour Lab 1 leads as on the bench: blue from the supply, red elsewhere.
- Replace the Lab 4 DC generator tests with the current manual's DC machine experiment: armature resistance, magnetization curve, and separately excited motor load test.
- Add the instrument shop (extra Fluke 45 multimeters), digital DC and AC meters, fused current inputs, a fault screen that traces the short-circuit path, and a gentler sound set with volume control.

This is the version described in the CEEA-ACEG 2027 manuscript.

## Previous version: v5.2.0 — Lab 1 bench matches the laboratory

The Lab 1 screen now looks like the bench students stand in front of.

- The transformer is a separate unit on the bench top (corrected in v6.1.0: it is a rack panel).
- Lab 1 opens with only the equipment it uses. "Full rack" shows where those parts sit.
- Both power meters show V, I, P and PF and are named primary and secondary.
- Controls that do not exist on the bench are gone, and the steps are shorter.

The electrical model, wiring rules, oscilloscope and Labs 2-4 are unchanged.

## Previous release: v5.1.0 — Lab 1 oscilloscope

Adds a live Scope tab to all four Lab 1 tests, including distorted no-load primary current from a nonlinear magnetization reconstruction and nearly sinusoidal reduced-voltage short-circuit current.

- Primary/secondary voltage/current probes; voltage rising-edge trigger; timebase and independent channel scales.
- Freeze/run, clipping indication, RMS voltage/current, real power, current THD and crest factor.
- Offline CSV and self-contained SVG waveform downloads.
- Waveform RMS current and real power agree with the existing meter readings. The v5.0 Lab 1 corrections and the other laboratories are retained.
- 71 regression checks across package checks, Chromium and Firefox.

[Live demonstration](https://owaistoru.github.io/VoltBench/) · [Source](https://github.com/owaistoru/VoltBench) · [Tests](https://github.com/owaistoru/VoltBench/actions/workflows/test.yml).

Open Lab 1, select Scope, finish the wiring, close the simulated breaker at zero and raise the variac slowly. Use primary probes at 120 V OC to observe distorted current, or SC at 4 A to compare the reduced-voltage waveform.

Download the source ZIP with tests/docs/licence, or the standalone HTML with `LICENSE.txt`. The complete app remains one HTML file; optional fonts have offline fallbacks.

MIT licence. Copyright (c) 2026 OwaisToru and Dr. Ilamparithi Thirumarai Chelvan. Private reports, student data and the copyrighted course manual are excluded.

This is a synthetic steady-state reconstruction, not a calibrated time-domain transformer or a recording from physical equipment. Hysteresis, inrush, probe errors and harmonic feedback into the supply are not modeled. See [scope model notes](https://github.com/owaistoru/VoltBench/blob/v5.1.0/docs/OSCILLOSCOPE.md). Previous tags and assets are preserved; cite v5.1.0 for the scope feature.
