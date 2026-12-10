# Initial audit — BLAZEHENSHAW portfolio

> Historical discovery snapshot. The empty-repository and foundation-pending notes below describe the state before implementation. See [`IMPLEMENTATION_STATUS.md`](IMPLEMENTATION_STATUS.md) for current status and verification results.

The destination repository is an authenticated, empty Git repository. The reference repository is a completed React/Vite portfolio with a tested Three.js ribbon homepage, shared design tokens, source-aware content modules, an artist dashboard widget, and a build-time PDF EPK generator. The supplied Google Drive page is publicly reachable, but Drive API credentials are not available in this environment, so the artist media has not been enumerated, downloaded, classified, or approved.

## Repository state

### Destination

- Repository: [remRADAR/blazehenshaw](https://github.com/remRADAR/blazehenshaw)
- Branch observed: `main`
- Commit state: no commits; `origin/main` does not exist yet.
- Working tree after clone: clean and empty.
- Framework, package configuration, tests, deployment configuration, and assets: not present.

### Reference

- Repository: [RADARforArtists/chudyalmeida](https://github.com/RADARforArtists/chudyalmeida)
- Commit inspected: `b67e2dcc144c6c5a7b9c342397fc38a9777dff8c`.
- Stack: React 18, Vite 6, React Router 6, Three.js, Node test runner, and Playwright.
- Build commands: `npm ci`, `npm test`, `npm run build`, `npm run check:responsive`, and `npm run epk`.
- Deployment model in the reference: Cloudflare Worker with static assets. No destination deployment or infrastructure has been changed.

## Reusable architecture

The reference implementation supplies a sound baseline for BLAZEHENSHAW. The content module shapes in `src/content/`, pure catalogue helpers in `src/lib/catalog.js`, approval-aware asset resolution in `src/lib/artwork.js`, shared components, the motion primitives, the Three.js ribbon math, and the build-time EPK strategy are reusable patterns.

`src/pages/Home.jsx` contains the central 3D experience. It builds a Catmull–Rom ribbon, positions media cards along the path, links scroll progress to camera and card movement, pauses videos that are not visible, disposes Three.js resources on teardown, and falls back to an accessible settled grid when WebGL is unavailable or context is lost. Reduced-motion mode settles the scene without the animated scroll interpolation.

`src/styles/tokens.css` defines the shared surface, type, accent, spacing, motion, focus, and layout vocabulary. The reference engine document recommends preserving this token file and applying artist identity through a narrow theme override rather than an artist-specific CSS fork.

The reference EPK script renders HTML from the same content modules as the site and then prints a PDF. It is not yet a standalone offline HTML deliverable because it does not embed image assets and is build-time only. BLAZEHENSHAW will need a separate self-contained HTML export path that embeds approved media and includes the required front cover, profile, catalogue, career, brand/media, and back cover pages.

## Required adaptations

BLAZEHENSHAW must use a separate artist record, asset registry, theme override, route metadata, and EPK copy. No Chudy Almeida identity, biography, photography, release data, statistics, links, or press material may be copied into the new project.

The reference dashboard is a smart media widget surface rather than a persistent content-management system. The requested BLAZEHENSHAW dashboard therefore needs an explicit persistence design. Until the project exposes an authenticated storage layer, dashboard edits must be presented as preview or local draft state and must not be described as permanently saved.

The destination must add an asset manifest and build-time checks for ownership, approval, missing files, duplicate identifiers, broken media references, and cross-artist file hashes. The destination must also add an offline standalone HTML EPK verification step and a Guardian workflow that reports failures without merging, deploying, changing production settings, or overwriting approved content.

## Asset audit status

The asset folder URL is reachable as a public Google Drive page titled “Blazehenshaw Portfolio - Google Disk”. The Drive API request returned `401 Access denied. No credentials provided`. The public page did not provide a reliable file inventory through the available non-interactive response.

No image dimensions, aspect ratios, file sizes, checksums, visual classifications, duplicate analysis, corruption checks, or approval decisions have been recorded. The asset manifest therefore contains a blocked folder record and no fabricated asset rows.

To continue the asset phase, provide either a ZIP export of the folder or authenticated Drive access with permission to enumerate and download the folder contents. The original folder structure must remain intact during import.

## Implementation gates

1. **Discovery gate — complete with blocker:** repository architecture audited; destination state verified; Drive access blocker recorded.
2. **Asset gate — blocked:** requires the folder export or authenticated Drive access before approved media can be imported.
3. **Foundation gate — next:** create the destination application from the verified reference patterns, using empty/pending asset states until approved BLAZEHENSHAW media arrives.
4. **Content gate — pending:** artist facts, releases, links, press, contacts, and career claims require source records or artist approval.
5. **External-change gate:** no merge, deployment, DNS, production configuration, database change, or infrastructure change is authorized by this audit.

## Evidence classification

- **Verified:** repository reachability and state, reference commit and files, package scripts, reference component and token architecture, public Drive page reachability, and Drive API `401` response.
- **Inferred:** the destination will need to start from the reference React/Vite baseline because it has no commits or files.
- **Proposed:** the adaptations and implementation gates listed above.
- **Not tested:** all BLAZEHENSHAW runtime behavior, asset integrity, content correctness, browser behavior, EPK output, dashboard persistence, and deployment behavior.

## References

[1]: https://github.com/remRADAR/blazehenshaw "BLAZEHENSHAW destination repository"
[2]: https://github.com/RADARforArtists/chudyalmeida "Chudy Almeida reference repository"
[3]: https://drive.google.com/drive/folders/1d0F8yhxzhvLvSI5mPXcSwNtCiWLntkQp "BLAZEHENSHAW Google Drive asset folder"
