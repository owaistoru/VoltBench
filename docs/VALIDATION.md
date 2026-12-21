# Validation record

## Current v6.1.0

Tested on Linux with Node.js 22 and Chromium: 3 package checks and 38 browser cases passed. Firefox runs in the hosted workflow. The suite covers the eleven current references, including the three DC machine tests, on benches 1, 12 and 24. New cases check the transformer panel position, its nine terminals, the tap voltages against the nameplate, rejection of a lead on an unused tap, and a shop multimeter with a fused input.

## v5.2.0

The v5.2.0 layout change was tested on Linux with Node.js 22 and Chromium: 3 package checks and 37 browser cases passed. Firefox runs in the hosted workflow. New cases check the equipment shown in each Lab 1 view, the transformer's position outside the rack, pointer wiring in both views, leads surviving a view change, meter displays against solver readings, and the 60/120 ohm R-L point. The fine-adjustment case was removed with that control.

## v5.1.0

The correction was reviewed against the September 2026 course manual's apparatus, procedures and rendered connection diagrams. See [Lab 1 correction notes](LAB1_V5.md). Private student reports were supporting references and are not distributed.

Environment: Windows, Node.js 22.20.0, npm 10.9.3, Playwright Test 1.66.1. The dependency audit reported zero vulnerabilities. CI runs on Ubuntu 24.04 with Node.js 22.

```sh
npm ci
npx playwright install chromium firefox
npm test
```

**Local result: PASS — 3 package checks and 68 browser cases (71 total), no failures or skips.** The suite includes the v5.0 Lab 1 correction plus the v5.1 oscilloscope tests. Hosted results are available in [the test workflow](https://github.com/owaistoru/VoltBench/actions/workflows/test.yml); tags are created after a passing run on the release commit.

## Coverage

Package checks verify release identification, parsing of both embedded scripts, and the absence of remote executable scripts, telemetry networking APIs and embedded binary assets.

The 24 retained browser definitions run in both Chromium and Firefox. They cover all 12 references on benches 1, 12 and 24; four labs and modes; pointer wiring; duplicate prevention/removal/undo; power-up and live rewiring checks; short-circuit trips; transformer ratio/power balance; induction-motor acceleration; DC-generator excitation; resistance; records/CSV/report copying; challenge/fault modes; preferences; HTTP-offline and direct-file offline operation.

Six additional Lab 1 definitions run in each browser:

1. Manual supply/winding choices, current-coil short, unused 208 V winding and rejection of incorrect alternatives.
2. OC/SC checks across all 24 distinct virtual transformers: 0.10–0.16 A and 7–10 W at 120 V OC, with 119–121 V secondary; 18–22 V and 18–24 W input at 4 A SC. These are synthetic-model plausibility bounds, not physical calibration tolerances.
3. Independent analytical fixtures for parameter estimation, phasor regulation, efficiency, invalid-record rejection and the 0–4.4 A sweep.
4. RL fine adjustment reaching about 4 A and 0.707 lagging PF, with the control absent in other labs.
5. Preserved OC/SC records across UI test changes, rated R/RL unloading pairs, predictions and both loss curves.
6. Rejection of regulation pairs with a changed supply or a non-rated loaded point.

Font requests are blocked during testing to exercise fallback fonts. Clipboard tests use a local sink. Model tests use the existing `window.VB` interface for reproducible states; UI interaction is tested separately.

Four scope definitions also run in each browser: sampled RMS/current/power agreement; absence of DC/even harmonics and voltage-dependent odd harmonics; live OC/SC meter comparisons; freeze/probes/timebase/clipping/lab switching; and locally downloaded CSV/self-contained SVG with the network offline. The analytical checks integrate 4096 samples over a whole period and compare against independent target voltage, current and real power. Scope THD and crest factor are qualitative outputs of the documented reconstruction, not calibration claims.

## Interpretation and history

The suite supports software behavior and selected physical plausibility, not real-equipment safety certification, calibrated nonlinear waveform fidelity, educational effectiveness or a complete accessibility audit. Safari/WebKit, mobile operation, keyboard wiring, every fault repair path and every trajectory remain outside comprehensive coverage.

The preserved v3.9.0 release contains the original simulator and its earlier 51-check suite. Those publication checks did not independently validate Lab 1 against the course manual. V5 adds that reference-specific review and expanded regression coverage.
