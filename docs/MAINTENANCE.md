# Maintenance and transfer

## Hosting

Copy `index.html` to any static host, including an LMS. The app has no server-side component. Keep the source UTF-8 and serve it as `text/html; charset=utf-8`. HTTPS is recommended for clipboard behavior. Do not inject a roster, names, grades, credentials, or institutional documents into a public build.

GitHub Pages can publish the root of the `main` branch. `.nojekyll` disables Jekyll processing. Enable Pages only after the publication approval; Pages can expose a site publicly, including in some private-repository configurations. The intended site is `https://owaistoru.github.io/VoltBench/`.

## Modifying an experiment

`LABS` contains lab modules, experiment groups, accepted nets, and reference leads. `UI` defines lab-specific controls, faults, records, plots, and equivalent-circuit calculations. `POWER` contains operating procedures. SVG bench geometry and circuit element definitions must stay aligned with the terminal identifiers used by these objects.

1. Confirm rights to any new manual-derived material.
2. Compare the accepted nets and reference wiring with the instructor-approved schematic.
3. Preserve alternative valid wirings and the distinction between wiring validation and simulated fault behavior.
4. Add a meaningful regression case and inspect numerical behavior at safe operating points.
5. Run `npm test`; document model assumptions and remaining limitations.
6. Publish a new version and keep the CEEA 2027 tag unchanged.

## Release process

Use `docs/RELEASE_NOTES.md` as the basis for the conference release. After approval, finalize the README licence and publication status, add the approved `LICENSE`, and commit the reviewed file set. Run CI, create an annotated `v3.9.0` tag at that tested commit, and publish a non-prerelease GitHub release with a standalone HTML download and source archive. Record asset SHA-256 checksums.

Verify the repository, release, and Pages site through unauthenticated HTTP requests and an unauthenticated browser. Confirm the site contains the expected simulator and that reference wiring and navigation work at the `/VoltBench/` project path. Save the final commit, tag, checksums, CI result, and URLs in the publication record.

## Preservation

GitHub's versioned release provides a stable reference within this repository, but does not establish a DOI or independent long-term preservation. An institutional archive or DOI-minting archive can be added separately. Do not claim an archival DOI unless one has actually been registered.
