import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { artist, career } from '../src/content/artist.js';
import { soloReleases, collaborations } from '../src/content/releases.js';
import { videos } from '../src/content/media.js';

const root = resolve(import.meta.dirname, '..');
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const inlineAsset = async (filename, mime) => `data:${mime};base64,${(await readFile(resolve(root, 'public/media/epk', filename))).toString('base64')}`;
const [coverPhoto, profilePhoto, performancePhoto, eventsPhoto, brandPhoto, displayFont] = await Promise.all([
  inlineAsset('pdf-image-002.jpg', 'image/jpeg'),
  inlineAsset('pdf-image-015.jpg', 'image/jpeg'),
  inlineAsset('pdf-image-024.jpg', 'image/jpeg'),
  inlineAsset('pdf-image-031.jpg', 'image/jpeg'),
  inlineAsset('pdf-image-041.jpg', 'image/jpeg'),
  readFile(resolve(root, 'public/fonts/SofiaSansExtraCondensed-latin.woff2')).then((data) => data.toString('base64')),
]);
const solo = [...soloReleases].sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
const singles = solo.filter((release) => release.kind === 'Single');
const eps = solo.filter((release) => release.kind === 'EP');
const videosByYear = videos.reduce((groups, video) => {
  (groups[video.year] ??= []).push(video);
  return groups;
}, {});
const events = career.filter((item) => item.type !== 'award').sort((a, b) => a.year - b.year);
const awards = career.filter((item) => item.type === 'award').sort((a, b) => a.year - b.year);
const meta = (label, value) => `<div class="meta-item"><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`;
const releaseItem = (release) => `<li class="catalogue-item"><span class="catalogue-year">${esc(release.year)}</span><div><strong>${esc(release.title)}</strong>${release.credit ? `<span class="catalogue-credit">${esc(release.credit)}</span>` : ''}${release.tracks?.length ? `<span class="catalogue-detail">${release.tracks.map(esc).join(' · ')}</span>` : ''}</div></li>`;
const videoGroup = Object.entries(videosByYear).sort(([a], [b]) => Number(a) - Number(b)).map(([year, items]) => `<section class="video-year"><h3>${esc(year === 'null' ? 'Upload dates not listed' : year)}</h3><ul>${items.map((item) => `<li>${esc(item.title)}${item.credit ? ` <span>${esc(item.credit)}</span>` : ''}</li>`).join('')}</ul></section>`).join('');
const eventItem = (item) => `<li class="timeline-item"><span class="timeline-year">${esc(item.year)}</span><div><strong>${esc(item.title)}</strong><span>${esc([item.date, item.location].filter(Boolean).join(' · '))}</span></div></li>`;
const awardItem = (item) => `<li class="award-item"><span class="award-year">${esc(item.date ?? item.year)}</span><strong>${esc(item.title)}</strong><span>${esc([item.presentedBy, item.location].filter(Boolean).join(' · '))}</span></li>`;
const image = (src, alt = '') => `<img class="page-image" src="${src}" alt="${esc(alt)}"${alt ? '' : ' aria-hidden="true"'}>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(artist.displayName)} — Electronic Press Kit</title>
<style>
@font-face{font-family:Sofia;src:url(data:font/woff2;base64,${displayFont}) format('woff2');font-style:normal;font-weight:100 1000;font-display:swap}
@page{size:210mm 297mm;margin:0}
:root{color-scheme:dark;--paper:#050505;--white:#f7f7f5;--muted:#d0d0ce;--line:rgba(255,255,255,.84);--accent:#f7f7f5;--display:Sofia,'Arial Narrow',Impact,sans-serif;--body:Arial,Helvetica,sans-serif}
*{box-sizing:border-box}
main{margin:0;padding:0}
html,body{margin:0;min-width:0;background:#171717;color:var(--white);font-family:var(--body);font-size:10pt;line-height:1.42;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{position:relative;width:210mm;height:297mm;min-height:297mm;margin:12mm auto;overflow:hidden;background:var(--paper);break-after:page;page-break-after:always;isolation:isolate}
.page,.page-content{break-inside:avoid;page-break-inside:avoid}
.page:last-child{break-after:auto;page-break-after:auto}
.page-image{position:absolute;z-index:-2;inset:0;width:100%;height:100%;max-width:none;object-fit:cover}
.page-shade{position:absolute;z-index:-1;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.93) 0%,rgba(0,0,0,.76) 46%,rgba(0,0,0,.38) 100%),linear-gradient(0deg,rgba(0,0,0,.72),transparent 55%)}
.page-frame{position:absolute;inset:2.6mm;border:1px solid rgba(255,255,255,.88);pointer-events:none}
.page-content{position:relative;z-index:1;height:100%;padding:10mm 10mm 8mm;display:flex;flex-direction:column}
.eyebrow,.section-kicker,.folio,.meta-item span{font-family:var(--display);font-weight:800;text-transform:uppercase;letter-spacing:.12em}
.eyebrow{font-size:10pt;letter-spacing:.2em}
.cover{display:flex;flex-direction:column;padding:6mm 7mm;gap:4mm}
.cover .page-image{position:relative;inset:auto;z-index:0;width:100%;height:222mm;object-fit:cover;object-position:center 34%;border:1.1mm solid var(--white);outline:1px solid rgba(255,255,255,.65);outline-offset:1mm}
.cover-title{position:relative;z-index:1;margin:0;text-align:center;white-space:nowrap;font:900 36mm/.82 var(--display);letter-spacing:-.025em;text-transform:uppercase;color:transparent;-webkit-text-stroke:.45mm var(--white);text-shadow:0 0 1px rgba(255,255,255,.3)}
.cover-caption{display:flex;justify-content:space-between;gap:4mm;align-items:center;font:700 9pt/1.15 var(--display);text-transform:uppercase;letter-spacing:.08em}
.cover-caption span:last-child{text-align:right}
.meta-strip{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:2.5mm;padding:0 0 6mm;border-bottom:1px solid var(--line);margin-bottom:8mm}
.meta-item{text-align:center;min-width:0}.meta-item span{display:block;font-size:7.7pt;line-height:1.05;margin-bottom:1.5mm}.meta-item strong{display:block;font-size:7pt;line-height:1.15;text-transform:uppercase;overflow-wrap:anywhere}
.section-title{margin:0 0 3mm;font:900 23pt/.9 var(--display);text-transform:uppercase;letter-spacing:.01em}
.section-kicker{font-size:8pt;letter-spacing:.16em}
.profile .page-image{object-position:64% center}
.profile .page-shade{background:linear-gradient(90deg,rgba(0,0,0,.98) 0%,rgba(0,0,0,.9) 48%,rgba(0,0,0,.46) 100%),linear-gradient(0deg,rgba(0,0,0,.8),transparent 65%)}
.profile .page-content{padding:9mm 8mm 8mm}
.profile-copy{width:68%;max-width:136mm}
.bio p{margin:0 0 3.3mm;font-size:8.7pt;line-height:1.37;font-weight:700;text-transform:uppercase}
.identity-grid{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:3mm}
.identity-block{border-top:1px solid var(--line);padding-top:2.2mm}
.identity-block h3{margin:0 0 1.5mm;font:800 10pt/1 var(--display);text-transform:uppercase;letter-spacing:.08em}
.pills{display:flex;flex-wrap:wrap;gap:1.2mm}
.pill{padding:.8mm 2mm;border:1px solid rgba(255,255,255,.65);border-radius:99px;font-size:6.7pt;line-height:1.1;text-transform:uppercase;letter-spacing:.03em}
.vision{margin-top:4mm;padding:3mm 0 0;border-top:1px solid var(--line)}
.vision p{margin:1mm 0 0;font-size:8pt;line-height:1.32}
.profile .folio{margin-top:auto}
.catalogue .page-image{object-position:50% center}
.catalogue .page-shade{background:linear-gradient(90deg,rgba(0,0,0,.93) 0%,rgba(0,0,0,.72) 43%,rgba(0,0,0,.68) 70%,rgba(0,0,0,.94) 100%),linear-gradient(0deg,rgba(0,0,0,.9),transparent 50%)}
.catalogue .page-content{padding:10mm 9mm 8mm}
.dual-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:5mm}
.outline-heading{font:900 25pt/.9 var(--display);text-transform:uppercase;letter-spacing:.08em;color:transparent;-webkit-text-stroke:.35mm var(--white)}
.catalogue-columns{display:grid;grid-template-columns:1.35fr .85fr;gap:10mm;flex:1;min-height:0}
.catalogue-column h2{margin:0 0 3mm;font:900 13pt/.95 var(--display);text-transform:uppercase;letter-spacing:.06em}
.catalogue-list,.video-year ul{list-style:none;margin:0;padding:0}
.catalogue-item{display:grid;grid-template-columns:12mm 1fr;gap:2mm;padding:1.8mm 0;border-top:1px solid rgba(255,255,255,.42)}
.catalogue-year{font:900 11pt/1.1 var(--display)}
.catalogue-item strong{display:block;font:800 10pt/1.12 var(--display);text-transform:uppercase}
.catalogue-credit,.catalogue-detail{display:block;font-size:6.8pt;line-height:1.25;margin-top:.7mm}
.catalogue-detail{color:#dededb}
.video-year{margin:0 0 2mm;text-align:right}
.video-year h3{font:900 11pt/1 var(--display);letter-spacing:.08em;margin:0 0 .7mm}
.video-year li{font:700 8pt/1.25 var(--body);text-transform:uppercase;text-decoration:underline;text-decoration-thickness:.35px;text-underline-offset:1px}
.video-year li span{font-weight:400;text-decoration:none;text-transform:none}
.stat-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:2mm;margin-top:auto;padding-top:4mm;border-top:1px solid var(--line)}
.stat{text-align:center;border-right:1px solid rgba(255,255,255,.45)}.stat:last-child{border-right:0}.stat strong{display:block;font:900 20pt/.9 var(--display)}.stat span{display:block;margin-top:1mm;font:700 7pt/1 var(--display);text-transform:uppercase;letter-spacing:.08em}
.events .page-image{object-position:center center}
.events .page-shade{background:linear-gradient(90deg,rgba(0,0,0,.87),rgba(0,0,0,.48) 55%,rgba(0,0,0,.84)),linear-gradient(0deg,rgba(0,0,0,.82),transparent 70%)}
.events .page-content{padding:10mm 9mm 8mm}
.events-columns{display:grid;grid-template-columns:1fr .9fr;gap:8mm;margin-top:5mm}
.event-heading{margin:0 0 2.5mm;font:900 16pt/.9 var(--display);text-transform:uppercase}
.timeline,.awards-list{list-style:none;margin:0;padding:0}
.timeline-item{display:grid;grid-template-columns:15mm 1fr;gap:2mm;padding:2.5mm 0;border-top:1px solid rgba(255,255,255,.54)}
.timeline-year,.award-year{font:900 12pt/1 var(--display)}
.timeline-item strong,.award-item strong{display:block;font:800 10pt/1.1 var(--display);text-transform:uppercase}
.timeline-item span:last-child,.award-item span:last-child{display:block;margin-top:1mm;font-size:7.5pt;line-height:1.25;text-transform:uppercase}
.award-item{margin-bottom:3mm;padding:3mm;border:1px solid rgba(255,255,255,.76);background:rgba(0,0,0,.38)}
.award-year{display:block;margin-bottom:1.5mm}
.career-infographic{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-top:auto;padding:4mm 0 3mm;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.career-stat{display:flex;align-items:center;gap:2mm}.career-stat b{font:900 22pt/.9 var(--display)}.career-stat span{font:700 7pt/1.05 var(--display);text-transform:uppercase;letter-spacing:.06em}
.events .folio{margin-top:3mm}
.back .page-image{object-position:center 42%}
.back .page-shade{background:linear-gradient(180deg,rgba(0,0,0,.97) 0%,rgba(0,0,0,.84) 32%,rgba(0,0,0,.28) 67%,rgba(0,0,0,.8) 100%)}
.back .page-content{padding:13mm 12mm 9mm;text-align:center;align-items:center}
.back-title{margin:0 0 3mm;font:900 24pt/.9 var(--display);text-transform:uppercase}
.back-summary{max-width:178mm;margin:0 auto;font:800 8.5pt/1.45 var(--display);text-transform:uppercase;letter-spacing:.025em}
.back-vision{max-width:170mm;margin:3mm auto 0;font-size:8pt;line-height:1.35}
.back-stat-row{display:flex;justify-content:center;gap:5mm;margin-top:auto;padding:3mm 4mm;border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:rgba(0,0,0,.46)}
.back-stat{min-width:27mm;padding:0 2mm;border-right:1px solid rgba(255,255,255,.55)}.back-stat:last-child{border:0}.back-stat b{display:block;font:900 18pt/.9 var(--display)}.back-stat span{display:block;margin-top:1mm;font:700 6.5pt/1 var(--display);text-transform:uppercase;letter-spacing:.07em}
.back-wordmark{margin-top:7mm;font:900 17pt/.9 var(--display);letter-spacing:.12em;text-transform:uppercase;color:transparent;-webkit-text-stroke:.3mm var(--white)}
.folio{font-size:7pt;letter-spacing:.14em;text-transform:uppercase}
@media screen{body{padding:1px 0 12mm}.page{box-shadow:0 12px 48px rgba(0,0,0,.55);outline:1px solid rgba(255,255,255,.13)}}
@media print{html,body{width:210mm;height:auto;margin:0;padding:0;background:#000}main{margin:0;padding:0}.page{width:210mm;height:297mm;min-height:297mm;margin:0;break-before:page;break-after:page;break-inside:avoid;page-break-before:always;page-break-after:always;page-break-inside:avoid;box-shadow:none;outline:0}.page:first-child{break-before:auto;page-break-before:auto}.page:last-child{break-after:auto;page-break-after:auto}.page-content{margin:0;break-inside:avoid;page-break-inside:avoid}.page h1,.page h2,.page h3{break-after:avoid;page-break-after:avoid}.page p,.page li{orphans:3;widows:3}.identity-block,.catalogue-item,.video-year,.timeline-item,.award-item,.stat-strip,.career-infographic,.back-stat-row{break-inside:avoid;page-break-inside:avoid}.page-image{print-color-adjust:exact;-webkit-print-color-adjust:exact}.page-shade{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
</style>
</head>
<body>
<main aria-label="BLAZEHENSHAW electronic press kit">
<section class="page cover" aria-label="Front cover">
<h1 class="cover-title">${esc(artist.displayName)}</h1>
${image(coverPhoto, `${artist.displayName} portrait from the artist-supplied EPK`)}
<div class="cover-caption"><span>${esc(artist.roleLine)}</span><span>From ${esc(artist.originLine)}<br>Based in ${esc(artist.baseLine)}<br>${esc(artist.genreLine)}</span></div>
<div class="page-frame" aria-hidden="true"></div>
</section>
<section class="page profile" aria-label="Artist profile and music identity">
${image(profilePhoto)}<div class="page-shade" aria-hidden="true"></div>
<div class="page-content">
<div class="meta-strip">${meta('Stage name', artist.displayName)}${meta('Real name', artist.realName)}${meta('Genre', 'Afrobeats')}${meta('Origin', artist.originLine)}${meta('Base', artist.baseLine)}${meta('Years active', artist.yearsActive)}</div>
<div class="profile-copy"><p class="section-kicker">01 · Artist profile</p><h2 class="section-title">Biography</h2><div class="bio"><p>${esc(artist.shortBio)}</p>${artist.longBio.map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}</div>
<h2 class="section-title" style="margin-top:4mm">Music identity</h2><div class="identity-grid"><div class="identity-block"><h3>Sound</h3><div class="pills">${artist.genres.map((item) => `<span class="pill">${esc(item)}</span>`).join('')}</div></div><div class="identity-block"><h3>Themes</h3><div class="pills">${artist.themes.map((item) => `<span class="pill">${esc(item)}</span>`).join('')}</div></div></div>
<div class="vision"><span class="section-kicker">Artistic vision</span><p>${esc(artist.vision)}</p></div></div>
<div class="folio">BLAZEHENSHAW · 02 / 05</div>
</div>
</section>
<section class="page catalogue" aria-label="Music catalogue and official videos">
${image(performancePhoto)}<div class="page-shade" aria-hidden="true"></div>
<div class="page-content">
<div class="dual-head"><h1 class="outline-heading">Music</h1><h1 class="outline-heading">Videos</h1></div>
<div class="catalogue-columns"><div class="catalogue-column"><h2>Singles</h2><ul class="catalogue-list">${singles.map(releaseItem).join('')}</ul>${eps.map((release) => `<h2 style="margin-top:4mm">${esc(release.title)} · ${esc(release.kind)}</h2><div class="catalogue-item"><span class="catalogue-year">${esc(release.year)}</span><div><strong>Tracklist</strong><span class="catalogue-detail">${(release.tracks ?? []).map(esc).join(' · ')}</span></div></div>`).join('')}<h2 style="margin-top:4mm">Features & collaborations</h2><ul class="catalogue-list">${collaborations.map(releaseItem).join('')}</ul></div><div class="catalogue-column videos-column">${videoGroup}</div></div>
<div class="stat-strip"><div class="stat"><strong>${singles.length}</strong><span>Singles</span></div><div class="stat"><strong>${eps.length}</strong><span>EPs</span></div><div class="stat"><strong>${collaborations.length}</strong><span>Credits</span></div><div class="stat"><strong>${videos.length}</strong><span>Videos listed</span></div></div>
<div class="folio">BLAZEHENSHAW · 03 / 05</div>
</div>
</section>
<section class="page events" aria-label="Selected events and recognition">
${image(eventsPhoto)}<div class="page-shade" aria-hidden="true"></div>
<div class="page-content"><div class="dual-head"><h1 class="outline-heading">Events</h1><h1 class="outline-heading">Awards</h1></div>
<div class="events-columns"><div><h2 class="event-heading">Headlines & performances</h2><ul class="timeline">${events.map(eventItem).join('')}</ul></div><div><h2 class="event-heading">Recognition</h2><ul class="awards-list">${awards.map(awardItem).join('')}</ul></div></div>
<div class="career-infographic"><div class="career-stat"><b>${events.filter((item) => item.type === 'headline').length}</b><span>Headline events<br>listed</span></div><div class="career-stat"><b>${events.filter((item) => item.type === 'performing').length}</b><span>Festival / performance<br>listed</span></div><div class="career-stat"><b>${awards.length}</b><span>Award<br>listed</span></div></div>
<div class="folio">BLAZEHENSHAW · 04 / 05</div></div>
</section>
<section class="page back" aria-label="Back cover and artist summary">
${image(brandPhoto)}<div class="page-shade" aria-hidden="true"></div>
<div class="page-content"><p class="section-kicker">Artist-owned identity · Based in Lagos State, Nigeria</p><h1 class="back-title">Brand positioning</h1><p class="back-summary">${esc(artist.shortBio)}</p><p class="back-vision">${esc(artist.vision)}</p>
<div class="back-stat-row"><div class="back-stat"><b>${soloReleases.length}</b><span>Solo releases</span></div><div class="back-stat"><b>${collaborations.length}</b><span>Collaborations</span></div><div class="back-stat"><b>${videos.length}</b><span>Video titles</span></div><div class="back-stat"><b>${career.length}</b><span>Career entries</span></div></div>
<div class="back-wordmark">${esc(artist.displayName)}</div><div class="folio" style="margin-top:2mm">${esc(artist.genreLine)} · 05 / 05</div></div>
</section>
</main>
</body>
</html>`;

await mkdir(resolve(root, 'public/downloads'), { recursive: true });
await writeFile(resolve(root, 'public/downloads/blazehenshaw-epk.html'), html);
console.log('[epk] wrote five-page, source-driven standalone EPK with embedded source imagery');
