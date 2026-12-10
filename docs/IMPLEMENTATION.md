# BLAZEHENSHAW implementation notes

The application renders from structured modules in `src/content/`. The reference design tokens and motion primitives remain shared. The Three.js ribbon remains in `src/pages/Home.jsx` and uses the pure geometry helpers in `src/lib/ribbonMath.js`. All current media cards point to the local placeholder until approved source assets are imported.

`src/lib/artwork.js` is the asset boundary. It currently resolves all media to the local placeholder and returns no release covers. The asset manifest records the source folder, required metadata fields, import state and approval state. A future import must preserve the Drive folder mapping and add a manifest row before a file enters `public/media/`.

`/dashboard` is a functional local-draft workspace. It reports completeness from the same content modules used by the public routes and links to the standalone EPK. It does not authenticate users or persist edits.

`npm run epk` creates a standalone HTML EPK with a front cover, four required content pages and a back cover. Approved images will be embedded as data URLs when the asset registry is populated. `node scripts/guardian-check.mjs` fails if unregistered media, copied reference identity, or external EPK runtime dependencies appear.

## Next implementation gate

Provide a ZIP export of the Google Drive folder or authenticated Drive access. Then enumerate files, inspect their dimensions and checksums, classify visual roles from their actual content, record approval status, import only approved files, and replace the placeholder mappings. Artist biography, releases, press, contacts and destinations require source records or artist approval before publication.
