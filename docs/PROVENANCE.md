# Source provenance and version selection

## Current v5 series

The owner supplied `VoltBench Wiring Trainerv3.9 (2).html` as the correct starting file and authorized correcting Lab 1 and updating GitHub. Its bytes match the published v3.9.0 snapshot below. The file was retained unchanged in that historical tag; v5.0.0 intentionally changes the transformer model, Lab 1 workflow and analysis, and visible version identification. See [Lab 1 correction notes](LAB1_V5.md). V5.1.0 subsequently adds the independently implemented nonlinear scope reconstruction and controls described in [the scope model notes](OSCILLOSCOPE.md). No original Downloads file was edited.

The privately reviewed course manual and student reports are reference inputs, not repository assets. No report names, student identifiers, verbatim report passages, measurements, tables, figures, or PDF files are distributed. Model constants and automated fixtures are synthetic teaching examples.

## Historical v3.9.0 source selection

Review date: 2026-12-21. Scope: the VoltBench HTML variants located in the maintainer's Downloads folder. No original file was edited. No upstream Git history or existing automated test source accompanied these files.

| Local version label | Bytes | SHA-256 |
| --- | ---: | --- |
| Original, unnumbered | 120392 | `044fdda14cddffa76a6145c2abce75acb3c8a8d056a9e3b583cc2cd21bd12454` |
| v2.0 | 159969 | `549b55528032b3d126cf2a32d3a70af6bb491ba2c832dd5c77ff4d0327c1d254` |
| v3.0 | 160145 | `51e375737aebda08f07af2296a1f18e40896301631a2ebd427160265ad335e7e` |
| v3.9, three identical copies | 173917 | `d83099fc2aa89c941a0ae0fc7596e99947237176b612c7927cee883cd75d5757` |
| Filename v4.0, UI label 3.1 | 162077 | `40f2edfacea90ec0b5b3c4fbfa43942a0ca281d73beec3a4b3ebf1672063ca70` |

The first embedded JavaScript block in v3.9 and the v4.0-named file is identical after newline normalization. V3.9 has a second script implementing lab/test tabs and enhanced rotary controls. V3.9 was selected to preserve that functionality and avoid assigning stability from an inconsistent filename. The distribution version is normalized to semantic version **3.9.0**; this is a new publication identifier, not a claim that a prior tagged release existed.

In v3.9.0, `index.html` retains all original UI, simulation, experiment definitions, schematics, sound generation, and graphics. All required visual assets are embedded SVG/CSS. Three optional Google Fonts requests remain unchanged. No font binaries or other downloaded assets are redistributed.

New files surround the application with tests and documentation. The v3.9.0 source-integrity test fixed that snapshot hash. The current package test checks release/version consistency instead; release assets carry SHA-256 checksums. Intentional source changes require a new version, changelog, and validation evidence.
