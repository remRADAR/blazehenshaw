# BLAZEHENSHAW artist portfolio

Source-aware artist portfolio for BLAZEHENSHAW within the RADARCharts ecosystem. The project preserves the audited React/Vite/Three.js reference architecture while keeping artist content, media, approvals and destinations separate from the reference artist.

## Current state

The portfolio routes, responsive layouts, reduced-motion/WebGL ribbon behavior, local-draft dashboard, approval-aware asset registry, standalone EPK generator and Guardian checks remain in the existing architecture. Artist identity and catalogue content are sourced from the supplied EPK. The original Google Drive photography folder has not been inventoried, so those assets are not imported or approved.

See [`docs/INITIAL_AUDIT.md`](docs/INITIAL_AUDIT.md) for historical repository findings and the recorded Drive access limitation. See [`docs/asset-manifest.json`](docs/asset-manifest.json) for the machine-readable asset manifest and provenance.

## Commands

```bash
npm ci
npm test
npm run epk
npm run assets:prepare -- /path/to/drive-export.zip
node scripts/guardian-check.mjs
npm run build
npm run dev
```

`npm run epk` generates `public/downloads/blazehenshaw-epk.html`: five A4 print pages with a front cover, three image-and-text editorial pages, and a summary back cover. Five photos extracted unchanged from the supplied original EPK PDF and the local display font are embedded in the HTML. The file uses no remote scripts, stylesheets, images, or fonts and opens from `file://`. It omits contact details that were not supplied.

`npm run assets:prepare -- /path/to/drive-export.zip` inventories every ZIP file without importing it. The report preserves archive paths, calculates SHA-256 checksums, records image dimensions when recognized, and flags byte-identical duplicates. Every discovered image starts as `pending-review`; visual classification, destination mapping, artist approval, and import remain explicit human steps. The command requires the system `unzip` utility.

## Approval and change controls

The dashboard is explicitly local draft mode until an authenticated persistence layer is added. No dashboard edit is described as permanently saved. No production DNS, environment variables, deployment, database, or infrastructure settings are changed by this repository.

Production dashboard persistence requires an identity provider with role-based authorization, server-side validation, a persistent database and media store, audit history, CSRF/session protections, backups, and a reviewed publish/rollback flow. A future implementation must distinguish browser-local drafts, server-saved drafts, and published content in both its API and interface.

The GitHub Guardian runs tests, builds the EPK, checks asset registration and ownership guards, verifies offline EPK integrity, and builds the production bundle on pushes and pull requests. It does not merge, deploy, overwrite approved content, or change production settings.
