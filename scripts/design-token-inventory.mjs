import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'src/styles';
const files = readdirSync(dir).filter((file) => file.endsWith('.css')).sort();
const declarations = new Map();
const references = new Map();
const colors = new Map();
const breakpoints = [];
const keyframes = [];
const propertyValues = new Map();
const interactionStates = new Map();
const reducedMotion = new Map();
const inlineStyles = new Map();
const propertyGroups = [
  ['Typography scale and roles', /^(font-family|font-size|font-weight|line-height|letter-spacing|text-transform)$/],
  ['Spacing and layout literals', /^(gap|row-gap|column-gap|margin|padding|width|min-width|max-width|height|min-height|max-height|inset|top|right|bottom|left)$/],
  ['Borders and radii', /^(border-radius|border-width|outline-width)$/],
  ['Surfaces and elevation', /^(box-shadow|text-shadow)$/],
  ['Motion timings and transitions', /^(transition|transition-property|transition-duration|transition-delay|transition-timing-function|animation-duration|animation-delay|animation-timing-function)$/],
];
const lineAt = (text, pos) => text.slice(0, pos).split('\n').length;
const add = (map, key, value = 1) => map.set(key, (map.get(key) ?? 0) + value);
const category = (name) => {
  const value = name.toLowerCase();
  if (/^--(?:bg|ink|vante-ink|ink-|bone|gold|mid|line|surface|color)(?:-|$)/.test(value)) return 'Color / surface';
  if (value.includes('font')) return 'Typography / font family';
  if (/gutter|max|section|header|width|height|space|pad/.test(value)) return 'Spacing / layout';
  if (/radius|border/.test(value)) return 'Borders / radius';
  if (value.includes('shadow')) return 'Shadow / elevation';
  if (/ease|curve|spring/.test(value)) return 'Motion curve / spring';
  if (/dur|delay|stagger|animation/.test(value)) return 'Motion timing / stagger';
  return 'Component / motion parameter';
};
const allText = new Map();
for (const file of files) {
  const text = readFileSync(join(dir, file), 'utf8');
  allText.set(file, text);
  for (const match of text.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+)/g)) {
    const key = match[1];
    const values = declarations.get(key) ?? [];
    values.push({ file, line: lineAt(text, match.index), value: match[2].trim() });
    declarations.set(key, values);
  }
  for (const match of text.matchAll(/var\((--[\w-]+)/g)) add(references, match[1]);
  for (const match of text.matchAll(/(?<![\w-])#(?:[0-9a-fA-F]{3,8})\b|rgba?\([^)]*\)/g)) add(colors, match[0]);
  for (const match of text.matchAll(/@media\s*\((min|max)-width:\s*([^)]+)\)/g)) {
    breakpoints.push({ file, line: lineAt(text, match.index), kind: match[1], value: match[2] });
  }
  for (const match of text.matchAll(/@keyframes\s+([\w-]+)/g)) keyframes.push({ file, line: lineAt(text, match.index), name: match[1] });
  for (const match of text.matchAll(/(?:^|[;{])\s*([a-z-]+)\s*:\s*([^;{}]+)/g)) {
    const property = match[1].toLowerCase();
    const group = propertyGroups.find(([, pattern]) => pattern.test(property));
    if (group) {
      const key = `${group[0]}\t${property}\t${match[2].trim()}`;
      const entries = propertyValues.get(key) ?? [];
      entries.push(`${file}:${lineAt(text, match.index)}`);
      propertyValues.set(key, entries);
    }
  }
  for (const match of text.matchAll(/:(hover|focus-visible|focus-within|focus|active|disabled|checked|target)\b/g)) add(interactionStates, `:${match[1]} (${file})`);
  const reducedCount = [...text.matchAll(/@media\s*\(prefers-reduced-motion:\s*reduce\)/g)].length;
  if (reducedCount) reducedMotion.set(file, reducedCount);
}
const collectScripts = (dir) => {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) collectScripts(path);
    else if (/\.(?:js|jsx|ts|tsx)$/i.test(entry)) {
      const count = [...readFileSync(path, 'utf8').matchAll(/\bstyle\s*=/g)].length;
      if (count) inlineStyles.set(path, count);
    }
  }
};
collectScripts('src');
const bypassAllowlist = JSON.parse(readFileSync('scripts/design-style-bypass-allowlist.json', 'utf8'));
const tokenRows = [...declarations.entries()].sort(([a], [b]) => category(a).localeCompare(category(b)) || a.localeCompare(b));
const lines = [
  '# Design-token inventory and component coverage', '',
  'Generated from current CSS source. Values are source declarations; component selectors, states, and media queries can still affect computed styles.', '',
  `**Scope:** ${files.length} CSS files; ${declarations.size} distinct custom-property names; ${[...declarations.values()].reduce((n, values) => n + values.length, 0)} declarations; ${[...references.values()].reduce((a, b) => a + b, 0)} CSS var() references.`, '',
  '## Token inventory', '', '| Category | Token | Value and source | Definitions | CSS references |', '|---|---|---|---:|---:|',
];
for (const [name, values] of tokenRows) {
  const sources = values.map((entry) => `\`${entry.value.replaceAll('|', '\\|')}\` (${entry.file}:${entry.line})`).join('; ');
  lines.push(`| ${category(name)} | \`${name}\` | ${sources} | ${values.length} | ${references.get(name) ?? 0} |`);
}
lines.push('', '## Literal scale and behavior inventory', '',
  'The following list captures CSS property values that are not custom-property declarations. Each entry includes its property, literal value, occurrence count, and source locations (up to three locations per value). These are audit evidence, not proposed tokens.', '');
for (const [key, locations] of [...propertyValues].sort(([a], [b]) => a.localeCompare(b))) {
  const [group, property, value] = key.split('\t');
  lines.push(`- **${group} — ${property}:** \`${value}\` — ${locations.length} occurrence(s); ${locations.slice(0, 3).join(', ')}${locations.length > 3 ? ', …' : ''}`);
}
lines.push('', '### Interactive states', '',
  `Interactive pseudo-state selector counts: ${[...interactionStates].sort(([a], [b]) => a.localeCompare(b)).map(([state, count]) => `\`${state}\` ${count}`).join('; ')}.`, '',
  '### Reduced-motion declarations', '',
  `Stylesheets with an explicit reduced-motion media block: ${[...reducedMotion].sort(([a], [b]) => a.localeCompare(b)).map(([file, count]) => `\`${file}\` (${count})`).join(', ') || 'none'}.`, '');
lines.push('### JSX inline-style bypasses', '',
  'These existing `style=` prop counts are migration exceptions. Guardian rejects growth above each reviewed file ceiling; this baseline does not approve the styles as a target design pattern.', '');
for (const [file, count] of [...inlineStyles].sort(([a], [b]) => a.localeCompare(b))) {
  lines.push(`- \`${file}\`: ${count} occurrence(s); reviewed ceiling ${bypassAllowlist.files[file] ?? 0}.`);
}
const unused = tokenRows.filter(([name]) => !references.has(name)).map(([name]) => `\`${name}\``);
const sameValues = new Map();
for (const [name, values] of declarations) for (const entry of values) {
  const owners = sameValues.get(entry.value) ?? new Set(); owners.add(name); sameValues.set(entry.value, owners);
}
lines.push('', '## Unused and duplicate candidates', '', `Properties with no CSS var() reference: ${unused.join(', ') || 'none'}. This is a candidate list only; JavaScript and inline style consumers may exist.`, '', 'Different property names with identical values:');
for (const [value, names] of sameValues) if (names.size > 1) lines.push(`- \`${value}\`: ${[...names].map((name) => `\`${name}\``).join(', ')}`);
lines.push('', 'Intentional semantic aliases include `--bg`/`--ink`, `--ink-line`/`--line`, `--bone`/`--vante-ink`/`--gold`, `--bone-faint`/`--mid`, and the font roles that currently select Inter Tight. Similar values in different motion vocabularies are not automatically interchangeable. `--shadow-lift` and some `--lum-*` values have no CSS variable references and need consumer review before deletion.', '',
  '## Literal colors, surfaces, and interaction states', '',
  `The source contains ${[...colors.values()].reduce((a, b) => a + b, 0)} hardcoded color occurrences across ${colors.size} distinct literal values. Many serve decorative gradients, alpha overlays, placeholder art, or the home-stage glass treatment. They are listed in \`scripts/design-style-allowlist.json\`; Guardian rejects unlisted values and increases in reviewed occurrence counts.`, '',
  'Radius and surface/elevation treatment is partly tokenized. `--radius` exists, while inner cards and surfaces use bespoke 4/5/8/10/12/16px radii and component shadows. Hover, focus, active, and disabled states are authored mainly in `vante.css`, `chrome.css`, and `sections.css`. The original ribbon interactions are in `Home.jsx` and `vante.css`.', '',
  '## Motion and responsive inventory', '',
  'Motion variables include the base `--ease-*` and `--dur-*`, `--animation-*`, and `--lum-*` curve, spring, duration, delay, and stagger families. Some transition values remain local to the component rule. Nine stylesheets contain keyframes; each currently has a reduced-motion block. The ribbon uses JavaScript scroll interpolation and immediately settles under reduced motion (`src/pages/Home.jsx:134-148,340-360,564-586`).', '', 'Breakpoints:',
);
for (const bp of breakpoints) lines.push(`- \`${bp.file}:${bp.line}\` — ${bp.kind}-width ${bp.value}.`);
lines.push('', 'The browser harness covers 1440, 1280, 1024, 768, 430, 390, 360, and 320px across six primary routes. Release detail and not-found are not in that route×viewport matrix. The fixed-A4 EPK is checked separately.', '',
  '## Component-to-token coverage', '', '| Route or component | Sources | Coverage and exceptions |', '|---|---|---|',
  '| Home and 3D ribbon | `Home.jsx`, `ribbonMath.js`, `vante.css`, `stage-backdrop.css` | Stage colors/type use the canonical foundation. Shape, perspective, geometry, and progress thresholds are JS design constants. Track length, WebGL setup, and dynamic link rectangles are specialized interaction geometry. |',
  '| Catalogue | `Catalog.jsx`, `ReleaseRow.jsx`, `ReleaseArtwork.jsx`; `sections.css`, `vante.css`, `motion-lumora.css` | Shared type/color aliases and reveal/row motion. Release gradients, radii, transitions, and metadata sizes remain component-level values. |',
  '| Release detail | `ReleaseDetail.jsx`; `sections.css`, `vante.css` | Shared color/type/layout aliases and common actions. Artwork treatment remains bespoke. |',
  '| Artist profile and web EPK | `Artist.jsx`; `sections.css`, `chrome.css`, `vante.css` | Shared website foundation, common EPK section/card styles; portrait and plate treatments are component-specific. |',
  '| Press and media | `Press.jsx`, `Media.jsx`; `sections.css`, `vante.css`, `reconstruction.css` | Shared page/chrome aliases. Press data is empty, so populated press cards are unverified. Editorial and media decoration has reviewed literals. |',
  '| Dashboard | `Dashboard.jsx`, `ArtistDashboard.jsx`, `dashboard.js`; `sections.css`, `vante.css` | Shared foundation. Local draft UI retains inline styles. Readiness rows now style both actual `strong/span` and legacy `dt/dd` markup. |',
  '| Header, footer, buttons, badges, mobile menu | `Layout.jsx`; `chrome.css`, `vante.css`, `tokens.css` | Base controls use semantic color, radius, type, and motion variables; Vante redefines component geometry and states. |',
  '| Forms, notifications, dialogs | Dashboard and home-menu JSX; `sections.css`, `chrome.css`, `vante.css` | Inputs and menu use local app styles; some input rules remain inline. Notification/dialog scope is limited by current UI. |',
  '| Standalone printable EPK | `public/downloads/blazehenshaw-epk.html`, `scripts/build-epk.mjs` | Intentional exception: isolated palette, embedded fonts/images, fixed A4 pages, and print rules matching the supplied brand template. |', '',
  '## Conflicts, duplicates, and documented exceptions', '',
  '`tokens.css` now owns the canonical website foundation. Before migration, palette values were redefined in `reconstruction.css` and `vante.css`; type families were redefined in `modern-pass.css` and `vante.css`. Import order selected the final values. The migration moved those effective values without changing the baseline appearance. `vante.css` remains global because it explicitly declares a unified home and inner-page system.', '',
  'Remaining cascade hotspots are component selectors shared across layers, including `.hdr`, `.wordmark`, `.page-head__title`, `.section`, `.btn`, `.filters__btn`, `.playable-art`, `.release-visual`, and editorial cards. Those selector families need component-by-component screenshot validation before consolidation. `reconstruction.css` also contains the home editorial composition and its appended polish rules.', '',
  'The active Vante accent alias `--gold` resolves to warm white. Older warm-gold color literals remain in legacy artwork gradients and are reviewed exceptions. Dashboard inline layout/input styles and JS-managed ribbon geometry are explicit style bypass exceptions. The standalone EPK is intentionally independent.', '',
  '## Next phase', '',
  'Remove remaining Dashboard inline styles through scoped classes, migrate repeatable literal surface colors into semantic tokens, and consolidate overlapping shared selectors with visual regression checks. Extend the responsive/ribbon matrix to release detail and not-found. Do not start production authentication, audience persistence, Spotify synchronization, or production dashboard integration until artist identity and source prerequisites are resolved.'
);
writeFileSync('docs/design-audit/TOKEN_INVENTORY.md', lines.join('\n') + '\n');
console.log(`Wrote TOKEN_INVENTORY.md (${declarations.size} token names; ${references.size} referenced names; ${colors.size} colors)`);
