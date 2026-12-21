# Maintenance and transfer

## Hosting

Copy `index.html` to any static host, including an LMS. The app has no server-side component. Keep the source UTF-8 and serve it as `text/html; charset=utf-8`. HTTPS is recommended for clipboard behavior. Do not inject a roster, names, grades, credentials, or institutional documents into a public build.

GitHub Pages publishes the root of the `main` branch. `.nojekyll` disables Jekyll processing. The demonstration is at `https://owaistoru.github.io/VoltBench/`.

## Modifying an experiment

`LABS` contains lab modules, experiment groups, accepted nets, and reference leads. `UI` defines lab-specific controls, faults, records, plots, and equivalent-circuit calculations. `POWER` contains operating procedures. SVG bench geometry and circuit element definitions must stay aligned with the terminal identifiers used by these objects.

1. Confirm rights to any new manual-derived material.
2. Compare the accepted nets and reference wiring with the instructor-approved schematic.
3. Preserve alternative valid wirings and the distinction between wiring validation and simulated fault behavior.
4. Add a meaningful regression case and inspect numerical behavior at safe operating points.
5. Run `npm test`; document model assumptions and remaining limitations.
6. Publish a new version and keep all previous release tags unchanged.

## Release process

Use `docs/RELEASE_NOTES.md` as the basis for the next release. The owner approved MIT licensing and public publication, and later authorized the v5 Lab 1 correction. Commit the reviewed file set, run CI, create an annotated version tag at that tested commit, and publish a non-prerelease GitHub release with a standalone HTML download, accompanying licence, and source archive. Record asset SHA-256 checksums. For subsequent releases, retain the licence and third-party notices and use a new version identifier.

Verify the repository, release, and Pages site through unauthenticated HTTP requests and an unauthenticated browser. Confirm the site contains the expected simulator and that reference wiring and navigation work at the `/VoltBench/` project path. Save the final commit, tag, checksums, CI result, and URLs in the publication record.

## Preservation

GitHub's versioned release provides a stable reference within this repository, but does not establish a DOI or independent long-term preservation. An institutional archive or DOI-minting archive can be added separately. Do not claim an archival DOI unless one has actually been registered.
