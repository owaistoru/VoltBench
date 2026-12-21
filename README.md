# VoltBench

**Electrical machines wiring practice in a browser.**

VoltBench is an educational simulator for preparing students to wire modular electrical machines laboratory benches. Learners connect virtual leads, interpret instrument readings, diagnose faults, and practise power-up procedures before supervised work with physical equipment.

The application is a single HTML file containing its JavaScript, styles, SVG bench artwork, and experiment definitions. It requires no account, application server, database, or runtime package installation.

## Features

- Four laboratory topics: single-phase transformers, induction motors, synchronous generators, and DC machines.
- Eleven tests covering open- and short-circuit tests, loading, blocked-rotor operation, armature resistance, magnetization, and a separately excited motor load test, with fourteen fault cases.
- Simulated breaker trips and blown multimeter fuses, with an explanation and the short-circuit path. Optional digital meters and extra multimeters.
- Guided, Practice, Challenge, and Fault hunt modes.
- Interactive patch leads, wiring explanations, reference schematics, instrument ranges, and simulated safety incidents.
- AC phasor and DC circuit solutions, machine dynamics, and variable bench parameters.
- Operating-point recording, plots, equivalent-circuit calculations, CSV copying, and session reports.
- Lab 1 v5 corrections: representative transformer parameters, rated-point validation, paired unloading/regulation, and efficiency/loss predictions.
- Lab 1 bench view: the EMS 8512 transformer panel with its taps, only the equipment the lab uses, and an optional full-rack view.
- Lab 1 oscilloscope: live voltage/current traces, distorted no-load current, primary/secondary probes, timebase/scales, freeze, THD/crest factor and CSV/SVG downloads.
- Optional sound, local achievements, and experience points.

## Run VoltBench

Download this repository and open **`index.html`** in a current desktop browser. The application can run directly from disk. Internet access is used only for optional Google Fonts; system fonts provide an offline fallback. Clipboard permissions can differ for local files.

For a local HTTP server with Node.js 22 or later:

```sh
npm start
```

Open <http://127.0.0.1:4173/VoltBench/>. No `npm install` is needed to serve the application.

**Live demonstration:** <https://owaistoru.github.io/VoltBench/>.

For your own HTTPS hosting, publish `index.html` to a static host or an institution's learning management system. GitHub Pages can serve this file directly. Keep the accompanying `LICENSE` and third-party notices when redistributing the application.

## First session

1. Select a lab and test using the tabs along the top.
2. Begin in **Guided** mode and follow the highlighted connection. Tap two jacks, or drag between them, to add a lead. Select a lead to remove it.
3. Finish wiring with the breaker off. Read the task's power-up procedure before energizing the simulated bench.
4. Adjust the controls gradually and inspect the instrument readings. Use **Record** to save operating points during the session.
5. In Lab 1, open **Scope** for voltage/current waveforms. Open **Data** for readings and plots, or **Report** to copy a session summary. Progress to the other modes when ready.

Copy important readings and reports before reloading or changing laboratories. Session wiring and measurements are held in memory. Achievements, experience, best scores, lab-completion markers, and the sound preference are stored locally under `vb-` keys in browser storage.

## Educational use and limitations

VoltBench supports pre-laboratory preparation and discussion of wiring errors. It does not replace physical laboratory practice, instructor supervision, equipment manuals, or an institution's safety procedures. Its electrical and mechanical models are approximations for teaching; their outputs are not certified equipment predictions or instructions for energizing real hardware. No claim of improved learning outcomes is made by this repository.

The interface is primarily designed for a desktop pointer. Full keyboard wiring, mobile usability, screen-reader operation, and a formal accessibility audit remain future work. The browser tests verify selected software behavior and model plausibility; they do not establish educational effectiveness or complete physical fidelity.

## Tests and development

The application has no third-party JavaScript runtime dependencies. Development tests use Playwright, pinned through `package-lock.json`.

```sh
npm ci
npx playwright install chromium firefox
npm test
```

On Linux CI, install browser system dependencies with `npx playwright install --with-deps chromium firefox`.

The suite covers all eleven reference configurations on virtual benches 1, 12, and 24 in Chromium and Firefox; UI mode changes; pointer wiring; power-up and live-rewiring checks; short-circuit protection; transformer response and real-power balance; induction-motor acceleration; DC-generator excitation; resistance readings; data export; and offline operation. Lab 1 tests additionally check all 24 virtual transformers at rated OC/SC points, independent phasor/loss formula fixtures, manual supply choices, the bench layout in both views, and paired unloading. Scope tests verify waveform RMS/power, odd harmonics, voltage-dependent distortion, live meter agreement, controls and offline exports. Package checks verify version consistency and parse both embedded scripts. See [validation](docs/VALIDATION.md) for scope and results.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Complete application source and required visual assets |
| `tests/` | Package checks and browser regression tests |
| `scripts/serve.mjs` | Local demonstration server |
| `.github/workflows/test.yml` | Automated test workflow |
| `docs/` | Provenance, validation, maintenance, and publication notes |
| `CHANGELOG.md` | Version history for this distribution |

## Version and reproducibility

The current version is **v6.1.0**. It draws the Lab 1 transformer as the real rack panel and replaces the DC generator tests with the DC machine experiment of the current course manual. It keeps the [Lab 1 oscilloscope](docs/OSCILLOSCOPE.md) and the Lab 1 corrections of v5. See [Lab 1 changes and validation](docs/LAB1_V5.md) for the verified supply/winding choices, revised model, measurement workflow, and remaining limits.

For a current manuscript, cite v6.1.0, the version on `main`. The original [v3.9.0 conference snapshot](https://github.com/owaistoru/VoltBench/releases/tag/v3.9.0) remains available for historical reproducibility and contains the earlier Lab 1 model. Do not treat its earlier software checks as validation against the course manual. Do not move or replace either tag; publish subsequent corrections as a new version.

Download the release source ZIP for the application, embedded assets, tests, documentation, and licence, or obtain the standalone HTML together with `LICENSE.txt`. The demonstration follows `main`; versioned release downloads preserve the exact cited software.

## Privacy and third-party material

The application has no built-in student accounts, roster, analytics, remote storage, or submission service. Data CSV and report buttons copy text locally; the Scope tab downloads locally generated CSV/SVG files. Optional requests to Google Fonts disclose ordinary request metadata to that service; locally hosted copies can block those requests and use fallback fonts. Any static host may also retain normal access logs.

Equipment names and model numbers identify the laboratory context. Lab-Volt/Festo, Fluke, Agilent, and GW Instek names belong to their respective owners; no affiliation or endorsement is claimed. The source identifies its reference schematics as redrawn from laboratory manuals. Publication relies on the maintainer's clearance of those schematics, instructions, and artwork. No laboratory manual, manuscript, student dataset, or equipment photograph is included. See [third-party notices](docs/THIRD_PARTY_NOTICES.md).

## Licence

VoltBench is distributed under the [MIT licence](LICENSE).

Copyright (c) 2026 **OwaisToru and Dr. Ilamparithi Thirumarai Chelvan**.

You may use, modify, and redistribute the software subject to the licence's notice requirements. Third-party names and materials remain subject to their owners' rights and any applicable separate terms; see [third-party notices](docs/THIRD_PARTY_NOTICES.md).

## Maintenance and contributions

Use the repository's Issues page to report a problem with the lab, test, mode, browser, reproduction steps, expected behavior, and actual behavior. Omit identifying student information. Discuss changes to experiment wiring and model assumptions before implementation, run the regression suite, and document any changes against the tagged conference version. See [maintenance](docs/MAINTENANCE.md).
