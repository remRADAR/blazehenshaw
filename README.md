# BLAZEHENSHAW artist portfolio

Source-aware artist portfolio for BLAZEHENSHAW within the RADARCharts ecosystem. The project preserves the audited React/Vite/Three.js reference architecture while keeping artist content, media, approvals and destinations separate from the reference artist.

## Current state

The public portfolio, responsive routes, reduced-motion/WebGL ribbon behavior, local-draft dashboard, approval-safe asset registry, standalone HTML EPK generator, and Guardian checks are implemented. Artist-specific biography, catalogue, press, destinations and photography remain pending because the supplied Drive folder could not be enumerated in the build environment.

See [`docs/INITIAL_AUDIT.md`](docs/INITIAL_AUDIT.md) for repository findings and the exact access blocker. See [`docs/asset-manifest.json`](docs/asset-manifest.json) for the machine-readable asset manifest.

## Commands

```bash
npm ci
npm test
npm run epk
node scripts/guardian-check.mjs
npm run build
npm run dev
```

The standalone EPK is generated at `public/downloads/blazehenshaw-epk.html`. It embeds its placeholder media and has no mandatory external runtime dependency. Replace pending content only through the structured `src/content/` modules and the approval-aware asset registry.

## Approval and change controls

The dashboard is explicitly local draft mode until an authenticated persistence layer is added. No dashboard edit is described as permanently saved. No production DNS, environment variables, deployment, database, or infrastructure settings are changed by this repository.

The GitHub Guardian runs tests, builds the EPK, checks asset registration and ownership guards, verifies offline EPK integrity, and builds the production bundle on pushes and pull requests. It does not merge, deploy, overwrite approved content, or change production settings.
