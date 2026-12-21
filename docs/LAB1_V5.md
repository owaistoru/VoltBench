# Lab 1 notes

## Bench layout in v6.1.0

The transformer is an EMS 8512 rack panel in the second row on the left, directly under Variable Inductance (EMS 8510). Its terminals, taps and rating follow photographs of the laboratory bench: 1-2 is 120 V at 4 A; 3-7-8-4 is 208 V at 2.3 A, tapped as 104, 76 and 28 V; 5-9-6 is 120 V at 4 A with a centre tap. Lab 1 uses 1-2 and 5-6 only. Version 5.2.0 wrongly showed the transformer as a separate bench-top unit.

Each winding section is a coupled winding whose turns, resistance and leakage reactance are proportional shares of the full winding, so the full windings behave as before. The full-rack view follows the same photographs; the bottom row is not visible in them and is left blank. The virtual bench number is used as the transformer number. The photographs are not distributed.

Either power meter and either 120 V winding can serve as the primary on the real bench; VoltBench fixes one choice so that its feedback stays specific.

The virtual fine load adjustment described in earlier versions has been removed. With 60 and 120 ohm on both R and L the model gives about 4.24 A at 0.707 lagging. Regulation accepts a loaded point within 0.4 A of the 4 A rating.

# Lab 1 correction in v5.0.0

The primary reference is *Laboratory Manual for ECE 370: Electromechanical Energy Conversion*, A. K. S. Bhat, updated by T. Ilamparithi, University of Victoria, September 2026 revision. Chapter 1, Part 2 and the rendered diagrams 1.7–1.9 were inspected. The manual is copyrighted by the University of Victoria and is not redistributed.

Student reports were reviewed privately as supporting plausibility checks, not authoritative specifications or calibration datasets. No student identities, report text, figures, tables, measurements, or PDFs are included. Public model constants and analytical test fixtures are synthetic teaching examples.

## Verified connections and procedure

| Requirement | Application behavior |
| --- | --- |
| 480 VA, 60 Hz; use the two 120 V windings | Terminals 1–2 and 5–6, ratio 1:1; 208 V winding 3–4 unused |
| OC and load-test supply | Variable line-to-line 4–5 |
| SC supply | Variable line-to-neutral 4–N |
| OC secondary | W2 current path open; voltage input measures the secondary |
| SC secondary | Short through W2 current coil, without bypassing the meter |
| Rated OC and SC points | 120 V primary OC; 4 A secondary SC |
| Resistive load | At least six points, including 4 A, up to 4.4 A, with V₂ held at 120 V |
| RL load | Parallel R and L, approximately 0.707 lagging, at 4 A and 120 V |
| Regulation | Unload at the same variac setting after a rated loaded point |
| Winding resistance | Measure both isolated windings with supplies off after load testing |

The winding/supply choices were already correct in v3.9.0 and are retained. A 208 V supply range does not imply using the 208 V winding: the variac reduces the applied voltage.

## Numerical correction

The old model produced too much no-load current and too little short-circuit voltage. A reproducible virtual-bench example changes from approximately 0.476 A to 0.129 A at 120 V OC, and from 6.26 V to 19.97 V at 4 A SC.

Nominal synthetic transformer parameters, before the retained ±6% bench variation:

| Parameter | Value |
| --- | ---: |
| Each 120 V winding resistance | 0.65 Ω |
| Each 120 V winding leakage reactance at 60 Hz | 2.4 Ω |
| Core-loss resistance | 1800 Ω |
| Magnetizing reactance | 1100 Ω |

These represent a teaching transformer, not a certified model of a specific physical unit. Meter and supply impedances remain part of the simulated readings. Lab 2–4 parameters and bench geometry are retained.

Lab 1's AC inductive load is lossless, matching the manual's assumption. The old 40 Ω resistance in parallel with 40 Ω reactance example draws 4.24 A at 120 V, not 4 A. Versions 5.0 and 5.1 offered a virtual fine adjustment to trim this to 4 A; v5.2.0 removes it.

## Recording and analysis

Records distinguish loaded, initial no-load and unchanged-variac unloading points, and CSV includes the stage and variac setting. Regulation requires a preceding point near 4 A and 120 V followed by unloading without supply readjustment. An unrelated initial no-load point is not used.

Equivalent-circuit estimation requires valid near-rated OC and SC records; zero current and nonphysical power cannot produce silent invalid estimates. Recorded DC winding resistances appear alongside the estimated parameters.

Predictions use the rated-OC core-loss estimate and show efficiency and phasor voltage regulation at unity and 0.707 lagging PF. Core and copper losses share a plot over 0–4.4 A in 0.4 A increments, including zero. The maximum-efficiency current is shown where the two losses are equal.

Approximate transformer regulation assumes constant primary terminal voltage. The manual's fixed-variac unloading measurement includes the modeled source impedance, so the two results need not be identical. Do not fit the model to force agreement with an individual report.

## Limits and preservation

V5.1.0 adds a nonlinear steady-state waveform reconstruction in the [Scope tab](OSCILLOSCOPE.md), including saturation-shaped no-load current. The underlying network remains RMS/phasor based. Inrush, hysteresis, harmonic feedback into the supply, physical probe errors and temperature-dependent winding resistance remain outside the model; real oscilloscope measurements remain part of the physical lab.

New tests cover every virtual transformer identity, manual connection choices and incorrect alternatives, independent synthetic analytical fixtures, RL adjustment, and the complete recording/regulation workflow. Existing machine and UI tests remain. See [validation](VALIDATION.md).

The v3.9.0 tag is preserved as a historical snapshot. V5.0.0 preserves the initial Lab 1 correction; cite v5.1.0 when describing the oscilloscope addition.
