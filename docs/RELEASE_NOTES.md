# VoltBench v3.9.0 — CEEA 2027

Stable conference release under the MIT licence.

This release preserves the existing v3.9 VoltBench simulator and packages it for reproducible educational use alongside the CEEA 2027 paper. The application source is unchanged; tests, continuous integration, and documentation have been added.

- Four lab topics and twelve experiment configurations.
- Guided, Practice, Challenge, and Fault hunt modes.
- Single-file static browser demonstration; no server backend or account required.
- Circuit simulation, machine dynamics, reference wiring, fault explanations, local recording, plots, and report/CSV copying.
- Automated regression coverage and documented model/accessibility limitations.
- Copyright (c) 2026 OwaisToru and Dr. Ilamparithi Thirumarai Chelvan.

Download the source ZIP for the complete application, tests, documentation, and licence. Alternatively, download the standalone HTML together with `LICENSE.txt`, then open the HTML in a browser. Serve the repository's `index.html` using `npm start` if preferred. Optional Google Fonts require a network connection; the simulator works with fallback fonts offline.

- [Live demonstration](https://owaistoru.github.io/VoltBench/)
- [Source repository](https://github.com/owaistoru/VoltBench)
- [Automated tests](https://github.com/owaistoru/VoltBench/actions/workflows/test.yml)

Local validation: 3 package checks and 48 Chromium/Firefox browser cases passed. Hosted CI is required to pass before tagging this release. The application source remains byte-identical to the reviewed v3.9 file.

Application SHA-256: `d83099fc2aa89c941a0ae0fc7596e99947237176b612c7927cee883cd75d5757`.

This is an educational preparation tool. It does not replace supervised laboratory instruction, real-equipment safety procedures, or validation against physical equipment. See `docs/VALIDATION.md` for tested behavior and limits.

Keep the v3.9.0 tag unchanged when citing the CEEA 2027 paper. Corrections should be published under a new version. No DOI has been assigned.
