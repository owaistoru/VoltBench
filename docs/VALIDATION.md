# Validation record

Prepared 2026-12-21 for distribution v3.9.0. Original application SHA-256: `d83099fc2aa89c941a0ae0fc7596e99947237176b612c7927cee883cd75d5757`.

**Local result: PASS — 3 package checks and 48 browser cases passed, with no failed or skipped cases.** The application browser run completed in 35.5 seconds. The original application remained unchanged when the approved licence and publication documentation were finalized.

## Environment and commands

Local validation uses Windows, Node.js 22.20.0, npm 10.9.3, and Playwright Test 1.66.1 with its Chromium and Firefox browsers. The development dependency installation reported zero npm audit vulnerabilities at preparation time. GitHub Actions runs the suite on Ubuntu 24.04 and Node.js 22; see the [hosted test results](https://github.com/owaistoru/VoltBench/actions/workflows/test.yml).

```sh
npm ci
npx playwright install chromium firefox
npm test
```

## Coverage

Three package checks verify that the application is byte-identical to the reviewed source, that both embedded scripts parse, and that the HTML has no remote executable scripts, networking APIs used for telemetry, or embedded binary assets.

Twenty-four browser test definitions run in each of Chromium and Firefox (48 browser cases):

- All 12 reference configurations are tested on virtual benches 1, 12, and 24. Each reference is accepted as complete with no bad leads, starts at zero output, then operates briefly at 8% supply with finite readings. The two blocked-shaft configurations retain zero shaft speed. These are 72 reference-configuration executions across the two browsers, grouped into 24 browser test cases.
- All four lab selectors and all four modes are exercised through real UI controls. Data and Report tabs render, and the navigation sweep produces no JavaScript page errors.
- Pointer wiring, duplicate prevention, removal, undo, the Guided power-up gate, live rewiring prevention, and a source short causing a breaker trip are checked.
- Transformer no-load voltage doubles when supply is doubled; the reference uses the 120 V primary and 120 V secondary, with a ratio close to 1. Loaded transformer real output is positive, below input, and above 70% of input for the selected load.
- An induction motor accelerates during a 20 s simulated ramp and settles between 1700 and 1800 rpm with positive slip below 6%.
- DC-generator voltage and field current rise with field excitation at a prescribed 1800 rpm. This imposes shaft speed for an electrical-model check; it does not test a coupled prime-mover start sequence.
- The power-off DC field resistance reading agrees with the modeled winding parameter within the test tolerance.
- Recording, data-table rows, CSV copying, report copying, Challenge submission, and Fault hunt diagnosis remain usable. Clipboard tests use a local sink instead of changing the system clipboard.
- Sound preferences persist across reload, simulation continues with the network offline, and the standalone HTML opens and simulates directly from disk with the network offline.

Font requests are blocked in browser tests to exercise system-font fallbacks. Reference cases sample three of the 24 generated benches; they are not an exhaustive survey of all parameters, wiring alternatives, faults, and operating trajectories.

## Interpretation and limits

This suite is new publication regression coverage. No historical automated test files accompanied the reviewed HTML variants; it must not be described as recovery or independent reproduction of an earlier unpublished test suite.

The checks support software functionality and selected physical plausibility. They do not independently validate the encoded references against copyrighted laboratory manuals or calibrated real equipment, establish learning transfer or safe behavior in a physical lab, or certify accessibility. Safari/WebKit, mobile devices, full keyboard wiring, all fault repair paths, and all equivalent-circuit/plot calculations have not been comprehensively tested.

The application retains its existing `window.VB` interface. Core tests use this interface to set up repeatable states without modifying the shipped HTML. UI interactions are exercised separately; direct-state model checks do not claim to reproduce every manual operating gesture.

The release procedure requires a passing hosted CI run before the conference tag is created. Public repository, Pages demonstration, release metadata, downloadable assets, and unauthenticated browser checks are recorded separately in the publication record. These deployment checks are distinct from the local regression results above.
