# Design-token inventory and component coverage

Generated from current CSS source. Values are source declarations; component selectors, states, and media queries can still affect computed styles.

**Scope:** 13 CSS files; 93 distinct custom-property names; 107 declarations; 822 CSS var() references.

## Token inventory

| Category | Token | Value and source | Definitions | CSS references |
|---|---|---|---:|---:|
| Borders / radius | `--radius` | `2px` (tokens.css:42) | 1 | 2 |
| Color / surface | `--bg` | `#0a0a0b` (tokens.css:9) | 1 | 19 |
| Color / surface | `--bone` | `#f4f1ea` (tokens.css:18) | 1 | 38 |
| Color / surface | `--bone-dim` | `#b5b2ab` (tokens.css:19) | 1 | 40 |
| Color / surface | `--bone-faint` | `#8d8b86` (tokens.css:20) | 1 | 39 |
| Color / surface | `--gold` | `#f4f1ea` (tokens.css:21) | 1 | 46 |
| Color / surface | `--gold-bright` | `#ffffff` (tokens.css:22) | 1 | 18 |
| Color / surface | `--gold-faint` | `rgba(244, 241, 234, 0.22)` (tokens.css:23) | 1 | 7 |
| Color / surface | `--ink` | `#0a0a0b` (tokens.css:10) | 1 | 12 |
| Color / surface | `--ink-line` | `rgba(244, 241, 234, 0.14)` (tokens.css:13) | 1 | 55 |
| Color / surface | `--ink-line-strong` | `rgba(244, 241, 234, 0.28)` (tokens.css:14) | 1 | 16 |
| Color / surface | `--ink-panel` | `#151518` (tokens.css:12) | 1 | 7 |
| Color / surface | `--ink-raised` | `#111113` (tokens.css:11) | 1 | 10 |
| Color / surface | `--line` | `rgba(244, 241, 234, 0.14)` (tokens.css:17) | 1 | 50 |
| Color / surface | `--mid` | `#8d8b86` (tokens.css:16) | 1 | 28 |
| Color / surface | `--vante-ink` | `#f4f1ea` (tokens.css:15) | 1 | 76 |
| Component / motion parameter | `--btn-bg` | `var(--gold)` (chrome.css:206); `transparent` (chrome.css:232); `transparent` (chrome.css:244); `var(--vante-ink)` (vante.css:803); `rgba(244, 241, 234, 0.05)` (vante.css:828) | 5 | 2 |
| Component / motion parameter | `--btn-fg` | `#0a0a0a` (chrome.css:205); `var(--bone)` (chrome.css:233); `var(--bone-dim)` (chrome.css:245); `var(--bg)` (vante.css:804); `var(--vante-ink)` (vante.css:829) | 5 | 1 |
| Component / motion parameter | `--facade` | `:after` (vante.css:1048); `hover img` (vante.css:1073); `hover .player__play,
.player__poster:hover .player__play` (vante.css:1087) | 3 | 0 |
| Component / motion parameter | `--ghost` | `hover` (chrome.css:237); `hover` (vante.css:835) | 2 | 0 |
| Component / motion parameter | `--plain` | `:before` (tokens.css:209) | 1 | 0 |
| Component / motion parameter | `--quiet` | `hover` (chrome.css:251) | 1 | 0 |
| Motion curve / spring | `--animation-spring` | `cubic-bezier(0.16, 1, 0.3, 1)` (animation.css:13) | 1 | 5 |
| Motion curve / spring | `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` (tokens.css:36) | 1 | 2 |
| Motion curve / spring | `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` (tokens.css:35) | 1 | 114 |
| Motion curve / spring | `--ease-spring` | `cubic-bezier(0.34, 1.4, 0.5, 1)` (tokens.css:37) | 1 | 3 |
| Motion curve / spring | `--lum-curve-200-24` | `cubic-bezier(0.16, 1, 0.3, 1)` (motion-lumora.css:51) | 1 | 5 |
| Motion curve / spring | `--lum-curve-210-26` | `cubic-bezier(0.22, 1, 0.36, 1)` (motion-lumora.css:50) | 1 | 1 |
| Motion curve / spring | `--lum-curve-320-18` | `cubic-bezier(0.2, 0.8, 0.2, 1)` (motion-lumora.css:52) | 1 | 19 |
| Motion curve / spring | `--lum-ease-line` | `cubic-bezier(0.215, 0.61, 0.355, 1)` (motion-lumora.css:55) | 1 | 5 |
| Motion curve / spring | `--lum-ease-word` | `cubic-bezier(0.165, 0.84, 0.44, 1)` (motion-lumora.css:56) | 1 | 2 |
| Motion curve / spring | `--lum-spring-arrow` | `300 18` (motion-lumora.css:37) | 1 | 0 |
| Motion curve / spring | `--lum-spring-badge` | `280 18` (motion-lumora.css:39) | 1 | 0 |
| Motion curve / spring | `--lum-spring-card` | `260 22` (motion-lumora.css:38) | 1 | 0 |
| Motion curve / spring | `--lum-spring-carousel` | `300 28` (motion-lumora.css:45) | 1 | 0 |
| Motion curve / spring | `--lum-spring-hover` | `320 18` (motion-lumora.css:31) | 1 | 0 |
| Motion curve / spring | `--lum-spring-loader` | `220 30` (motion-lumora.css:43) | 1 | 0 |
| Motion curve / spring | `--lum-spring-loader-fade` | `260 26` (motion-lumora.css:44) | 1 | 0 |
| Motion curve / spring | `--lum-spring-modal` | `260 30` (motion-lumora.css:47) | 1 | 0 |
| Motion curve / spring | `--lum-spring-nav` | `320 22` (motion-lumora.css:32) | 1 | 0 |
| Motion curve / spring | `--lum-spring-overlay` | `280 32` (motion-lumora.css:46) | 1 | 0 |
| Motion curve / spring | `--lum-spring-partner` | `320 20` (motion-lumora.css:34) | 1 | 0 |
| Motion curve / spring | `--lum-spring-reveal` | `200 24` (motion-lumora.css:41) | 1 | 0 |
| Motion curve / spring | `--lum-spring-reveal-tight` | `180 26` (motion-lumora.css:40) | 1 | 0 |
| Motion curve / spring | `--lum-spring-row` | `240 26` (motion-lumora.css:36) | 1 | 0 |
| Motion curve / spring | `--lum-spring-social` | `320 16` (motion-lumora.css:33) | 1 | 0 |
| Motion curve / spring | `--lum-spring-tile` | `300 18` (motion-lumora.css:35) | 1 | 0 |
| Motion curve / spring | `--lum-spring-watermark` | `120 30` (motion-lumora.css:42) | 1 | 0 |
| Motion curve / spring | `--spring` | `0` (motion-lumora.css:101) | 1 | 22 |
| Motion timing / stagger | `--animation-slow` | `1100ms` (animation.css:12) | 1 | 0 |
| Motion timing / stagger | `--dur` | `480ms` (tokens.css:39) | 1 | 14 |
| Motion timing / stagger | `--dur-fast` | `220ms` (tokens.css:38) | 1 | 24 |
| Motion timing / stagger | `--dur-reveal` | `1100ms` (tokens.css:41) | 1 | 0 |
| Motion timing / stagger | `--dur-slow` | `900ms` (tokens.css:40) | 1 | 6 |
| Motion timing / stagger | `--lum-delay-card` | `400ms` (motion-lumora.css:87) | 1 | 0 |
| Motion timing / stagger | `--lum-delay-ctas` | `750ms` (motion-lumora.css:90) | 1 | 0 |
| Motion timing / stagger | `--lum-delay-eyebrow` | `200ms` (motion-lumora.css:84) | 1 | 0 |
| Motion timing / stagger | `--lum-delay-headline` | `250ms` (motion-lumora.css:85) | 1 | 0 |
| Motion timing / stagger | `--lum-delay-partners` | `550ms` (motion-lumora.css:88) | 1 | 0 |
| Motion timing / stagger | `--lum-delay-rating` | `650ms` (motion-lumora.css:89) | 1 | 0 |
| Motion timing / stagger | `--lum-delay-status` | `900ms` (motion-lumora.css:91) | 1 | 0 |
| Motion timing / stagger | `--lum-delay-watermark` | `300ms` (motion-lumora.css:86) | 1 | 0 |
| Motion timing / stagger | `--lum-dur-carousel` | `300ms` (motion-lumora.css:65) | 1 | 2 |
| Motion timing / stagger | `--lum-dur-hover` | `350ms` (motion-lumora.css:62) | 1 | 16 |
| Motion timing / stagger | `--lum-dur-line` | `900ms` (motion-lumora.css:59) | 1 | 3 |
| Motion timing / stagger | `--lum-dur-loader` | `1300ms` (motion-lumora.css:61) | 1 | 0 |
| Motion timing / stagger | `--lum-dur-modal` | `800ms` (motion-lumora.css:69) | 1 | 2 |
| Motion timing / stagger | `--lum-dur-overlay` | `500ms` (motion-lumora.css:66) | 1 | 3 |
| Motion timing / stagger | `--lum-dur-reveal` | `800ms` (motion-lumora.css:63) | 1 | 3 |
| Motion timing / stagger | `--lum-dur-reveal-tight` | `800ms` (motion-lumora.css:64) | 1 | 0 |
| Motion timing / stagger | `--lum-dur-word` | `700ms` (motion-lumora.css:60) | 1 | 2 |
| Motion timing / stagger | `--lum-stagger-create` | `120ms` (motion-lumora.css:75) | 1 | 0 |
| Motion timing / stagger | `--lum-stagger-footer-line` | `100ms` (motion-lumora.css:73) | 1 | 0 |
| Motion timing / stagger | `--lum-stagger-hero-line` | `120ms` (motion-lumora.css:72) | 1 | 0 |
| Motion timing / stagger | `--lum-stagger-nav` | `45ms` (motion-lumora.css:79) | 1 | 1 |
| Motion timing / stagger | `--lum-stagger-nav-base` | `80ms` (motion-lumora.css:80) | 1 | 1 |
| Motion timing / stagger | `--lum-stagger-portfolio` | `90ms` (motion-lumora.css:76) | 1 | 0 |
| Motion timing / stagger | `--lum-stagger-services` | `80ms` (motion-lumora.css:77) | 1 | 0 |
| Motion timing / stagger | `--lum-stagger-stats` | `90ms` (motion-lumora.css:78) | 1 | 0 |
| Motion timing / stagger | `--lum-stagger-word` | `35ms` (motion-lumora.css:74) | 1 | 0 |
| Motion timing / stagger | `--reveal-delay` | `1` (motion.css:38); `2` (motion.css:39); `3` (motion.css:40); `4` (motion.css:41) | 4 | 1 |
| Shadow / elevation | `--shadow-lift` | `0 24px 60px -20px rgba(0, 0, 0, 0.8)` (tokens.css:43) | 1 | 0 |
| Spacing / layout | `--gutter` | `clamp(1.1rem, 2.05vw, 2rem)` (tokens.css:30) | 1 | 15 |
| Spacing / layout | `--header-h` | `62px` (tokens.css:33) | 1 | 9 |
| Spacing / layout | `--lum-delay-header` | `150ms` (motion-lumora.css:83) | 1 | 0 |
| Spacing / layout | `--lum-spring-header` | `210 26` (motion-lumora.css:30) | 1 | 0 |
| Spacing / layout | `--max` | `1600px` (tokens.css:31) | 1 | 1 |
| Spacing / layout | `--rel-pad` | `0.5rem` (motion-lumora.css:199) | 1 | 4 |
| Spacing / layout | `--section-y` | `clamp(5rem, 11vw, 10rem)` (tokens.css:32) | 1 | 6 |
| Typography / font family | `--font-display` | `'Inter Tight', system-ui, -apple-system, sans-serif` (tokens.css:26) | 1 | 23 |
| Typography / font family | `--font-mono` | `'IBM Plex Mono', ui-monospace, monospace` (tokens.css:28) | 1 | 9 |
| Typography / font family | `--font-poster` | `'Inter Tight', system-ui, -apple-system, sans-serif` (tokens.css:27) | 1 | 13 |
| Typography / font family | `--font-sans` | `'Inter Tight', system-ui, -apple-system, sans-serif` (tokens.css:25) | 1 | 5 |

## Literal scale and behavior inventory

The following list captures CSS property values that are not custom-property declarations. Each entry includes its property, literal value, occurrence count, and source locations (up to three locations per value). These are audit evidence, not proposed tokens.

- **Borders and radii — border-radius:** `0` — 2 occurrence(s); vante.css:1213, vante.css:1991
- **Borders and radii — border-radius:** `0 0 1.1rem 1.1rem` — 1 occurrence(s); motion-lumora.css:355
- **Borders and radii — border-radius:** `1.1rem` — 1 occurrence(s); motion-lumora.css:483
- **Borders and radii — border-radius:** `100px` — 1 occurrence(s); sections.css:347
- **Borders and radii — border-radius:** `10px` — 9 occurrence(s); catalog-covers.css:48, vante.css:443, vante.css:1008, …
- **Borders and radii — border-radius:** `12px` — 5 occurrence(s); vante.css:1141, vante.css:1200, vante.css:1248, …
- **Borders and radii — border-radius:** `16px` — 2 occurrence(s); vante.css:1443, vante.css:1466
- **Borders and radii — border-radius:** `1px` — 1 occurrence(s); tokens.css:107
- **Borders and radii — border-radius:** `2px` — 1 occurrence(s); reconstruction.css:248
- **Borders and radii — border-radius:** `4px` — 1 occurrence(s); vante.css:937
- **Borders and radii — border-radius:** `50%` — 11 occurrence(s); marquee.css:48, modern-pass.css:150, motion.css:237, …
- **Borders and radii — border-radius:** `5px` — 1 occurrence(s); vante.css:616
- **Borders and radii — border-radius:** `6px` — 1 occurrence(s); vante.css:738
- **Borders and radii — border-radius:** `7px` — 1 occurrence(s); vante.css:2149
- **Borders and radii — border-radius:** `8px` — 8 occurrence(s); catalog-covers.css:60, catalog-covers.css:73, vante.css:601, …
- **Borders and radii — border-radius:** `999px` — 2 occurrence(s); catalog-covers.css:30, motion-lumora.css:446
- **Borders and radii — border-radius:** `99px` — 16 occurrence(s); vante.css:129, vante.css:142, vante.css:231, …
- **Borders and radii — border-radius:** `inherit` — 1 occurrence(s); modern-pass.css:130
- **Borders and radii — border-radius:** `var(--radius)` — 2 occurrence(s); chrome.css:219, chrome.css:309
- **Motion timings and transitions — animation-delay:** `130ms` — 1 occurrence(s); modern-pass.css:69
- **Motion timings and transitions — animation-duration:** `0.001ms !important` — 1 occurrence(s); chrome.css:525
- **Motion timings and transitions — transition:** `all 300ms var(--lum-curve-320-18)` — 1 occurrence(s); motion-lumora.css:448
- **Motion timings and transitions — transition:** `background 0.18s ease, border-color 0.18s ease` — 1 occurrence(s); vante.css:888
- **Motion timings and transitions — transition:** `background 0.18s ease, border-color 0.18s ease, color 0.18s ease` — 1 occurrence(s); vante.css:922
- **Motion timings and transitions — transition:** `background 0.18s ease, color 0.18s ease` — 1 occurrence(s); vante.css:1952
- **Motion timings and transitions — transition:** `background 0.18s ease, color 0.18s ease, border-color 0.18s ease` — 3 occurrence(s); vante.css:1755, vante.css:1784, vante.css:2153
- **Motion timings and transitions — transition:** `background 0.18s ease, color 0.18s ease, border-color 0.18s ease, transform 0.16s ease` — 1 occurrence(s); vante.css:859
- **Motion timings and transitions — transition:** `background 0.18s ease, color 0.18s ease, border-color 0.18s ease, transform 0.18s ease` — 2 occurrence(s); vante.css:239, vante.css:812
- **Motion timings and transitions — transition:** `background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.24s cubic-bezier(0.16, 1, 0.3, 1)` — 1 occurrence(s); vante.css:1083
- **Motion timings and transitions — transition:** `background 0.2s ease, color 0.2s ease, border-color 0.2s ease` — 1 occurrence(s); vante.css:1277
- **Motion timings and transitions — transition:** `background 280ms, transform 280ms var(--ease-out)` — 1 occurrence(s); reconstruction.css:92
- **Motion timings and transitions — transition:** `background 320ms var(--ease-out), color 320ms var(--ease-out), transform 420ms var(--ease-out)` — 1 occurrence(s); reconstruction.css:67
- **Motion timings and transitions — transition:** `background var(--dur-fast) var(--ease-out)` — 1 occurrence(s); sections.css:484
- **Motion timings and transitions — transition:** `background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)` — 1 occurrence(s); chrome.css:556
- **Motion timings and transitions — transition:** `background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out),
    border-color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)` — 1 occurrence(s); chrome.css:220
- **Motion timings and transitions — transition:** `background var(--dur-fast) var(--ease-out), padding-left var(--dur) var(--ease-out)` — 1 occurrence(s); sections.css:232
- **Motion timings and transitions — transition:** `background var(--dur-fast) var(--ease-out), transform var(--dur) var(--ease-out)` — 1 occurrence(s); sections.css:702
- **Motion timings and transitions — transition:** `background var(--dur) var(--ease-out),
    border-color var(--dur) var(--ease-out),
    backdrop-filter var(--dur) var(--ease-out)` — 1 occurrence(s); chrome.css:15
- **Motion timings and transitions — transition:** `background var(--lum-dur-hover) var(--lum-curve-320-18),
    padding-inline var(--lum-dur-hover) var(--lum-curve-320-18)` — 1 occurrence(s); motion-lumora.css:168
- **Motion timings and transitions — transition:** `background-color 420ms var(--ease-out), padding-inline 420ms var(--ease-out)` — 1 occurrence(s); motion.css:400
- **Motion timings and transitions — transition:** `border-color 0.22s ease, background 0.22s ease, transform 0.26s cubic-bezier(0.16, 1, 0.3, 1)` — 2 occurrence(s); vante.css:1144, vante.css:1252
- **Motion timings and transitions — transition:** `border-color 0.22s ease, transform 0.26s cubic-bezier(0.16, 1, 0.3, 1)` — 1 occurrence(s); vante.css:1203
- **Motion timings and transitions — transition:** `border-color 0.2s ease, background 0.2s ease` — 2 occurrence(s); vante.css:1634, vante.css:2259
- **Motion timings and transitions — transition:** `border-color 0.2s ease, background 0.2s ease, transform 0.24s cubic-bezier(0.16, 1, 0.3, 1)` — 2 occurrence(s); vante.css:2129, vante.css:2298
- **Motion timings and transitions — transition:** `border-color 0.2s, background 0.2s` — 1 occurrence(s); vante.css:605
- **Motion timings and transitions — transition:** `border-color 0.2s, background 0.2s, opacity 0.2s` — 1 occurrence(s); vante.css:302
- **Motion timings and transitions — transition:** `border-color 300ms, transform 500ms var(--ease-out)` — 1 occurrence(s); reconstruction.css:120
- **Motion timings and transitions — transition:** `color 0.18s ease, background 0.18s ease, opacity 0.18s ease, transform 0.16s ease` — 1 occurrence(s); vante.css:148
- **Motion timings and transitions — transition:** `color 0.18s ease, border-color 0.18s ease` — 1 occurrence(s); vante.css:1907
- **Motion timings and transitions — transition:** `color 0.18s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)` — 2 occurrence(s); vante.css:2092, vante.css:2187
- **Motion timings and transitions — transition:** `color 0.2s` — 1 occurrence(s); vante.css:348
- **Motion timings and transitions — transition:** `color 0.2s ease, padding-left 0.24s cubic-bezier(0.16, 1, 0.3, 1)` — 1 occurrence(s); vante.css:566
- **Motion timings and transitions — transition:** `color 0.2s ease, transform 0.24s cubic-bezier(0.16, 1, 0.3, 1)` — 1 occurrence(s); vante.css:1293
- **Motion timings and transitions — transition:** `color 280ms var(--ease-out), border-color 280ms var(--ease-out),
    background-color 280ms var(--ease-out)` — 1 occurrence(s); reconstruction.css:397
- **Motion timings and transitions — transition:** `color 280ms var(--ease-out), border-color 280ms var(--ease-out), background 280ms var(--ease-out), transform 360ms var(--ease-out)` — 1 occurrence(s); reconstruction.css:40
- **Motion timings and transitions — transition:** `color 320ms var(--ease-out)` — 2 occurrence(s); motion.css:434, motion.css:470
- **Motion timings and transitions — transition:** `color 320ms var(--ease-out), transform 420ms var(--animation-spring)` — 1 occurrence(s); animation.css:241
- **Motion timings and transitions — transition:** `color var(--dur-fast) var(--ease-out)` — 4 occurrence(s); chrome.css:81, chrome.css:365, chrome.css:425, …
- **Motion timings and transitions — transition:** `color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)` — 1 occurrence(s); sections.css:306
- **Motion timings and transitions — transition:** `color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out),
    background var(--dur-fast) var(--ease-out)` — 1 occurrence(s); sections.css:353
- **Motion timings and transitions — transition:** `gap var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)` — 1 occurrence(s); chrome.css:275
- **Motion timings and transitions — transition:** `none` — 10 occurrence(s); animation.css:260, animation.css:268, chrome.css:513, …
- **Motion timings and transitions — transition:** `none !important` — 6 occurrence(s); motion-lumora.css:536, motion-lumora.css:552, motion-lumora.css:563, …
- **Motion timings and transitions — transition:** `opacity 0.08s linear` — 1 occurrence(s); vante.css:420
- **Motion timings and transitions — transition:** `opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1), transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)` — 1 occurrence(s); vante.css:479
- **Motion timings and transitions — transition:** `opacity 0.25s ease` — 1 occurrence(s); vante.css:2023
- **Motion timings and transitions — transition:** `opacity 0.28s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.22s ease,
    transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)` — 1 occurrence(s); vante.css:449
- **Motion timings and transitions — transition:** `opacity 0.2s` — 1 occurrence(s); vante.css:375
- **Motion timings and transitions — transition:** `opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1)` — 1 occurrence(s); vante.css:1024
- **Motion timings and transitions — transition:** `opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1), transform 0.42s cubic-bezier(0.16, 1, 0.3, 1)` — 1 occurrence(s); vante.css:1166
- **Motion timings and transitions — transition:** `opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1), transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), filter 0.35s cubic-bezier(0.16, 1, 0.3, 1)` — 1 occurrence(s); vante.css:1065
- **Motion timings and transitions — transition:** `opacity 0.38s cubic-bezier(0.16, 1, 0.3, 1), transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)` — 2 occurrence(s); vante.css:1560, vante.css:1658
- **Motion timings and transitions — transition:** `opacity 280ms var(--ease-out), transform 280ms var(--ease-out),
    visibility 0s linear 280ms, color 280ms var(--ease-out),
    border-color 280ms var(--ease-out)` — 1 occurrence(s); chrome.css:475
- **Motion timings and transitions — transition:** `opacity 300ms var(--ease-out), width 300ms var(--ease-out),
    height 300ms var(--ease-out), margin 300ms var(--ease-out),
    background-color 300ms var(--ease-out)` — 1 occurrence(s); motion.css:241
- **Motion timings and transitions — transition:** `opacity 320ms var(--ease-out)` — 1 occurrence(s); modern-pass.css:97
- **Motion timings and transitions — transition:** `opacity 500ms var(--ease-out)` — 1 occurrence(s); reconstruction.css:46
- **Motion timings and transitions — transition:** `opacity 900ms var(--ease-out),
    transform 900ms var(--ease-out)` — 1 occurrence(s); motion.css:25
- **Motion timings and transitions — transition:** `opacity var(--dur-slow) var(--ease-out), transform var(--dur-slow) var(--ease-out)` — 1 occurrence(s); sections.css:1152
- **Motion timings and transitions — transition:** `opacity var(--lum-dur-carousel) var(--lum-curve-320-18),
    transform var(--lum-dur-carousel) var(--lum-curve-320-18)` — 1 occurrence(s); motion-lumora.css:424
- **Motion timings and transitions — transition:** `opacity var(--lum-dur-modal) var(--lum-curve-200-24)` — 1 occurrence(s); motion-lumora.css:473
- **Motion timings and transitions — transition:** `opacity var(--lum-dur-overlay) var(--lum-curve-200-24)` — 1 occurrence(s); motion-lumora.css:510
- **Motion timings and transitions — transition:** `opacity var(--lum-dur-overlay) var(--lum-ease-line),
    transform var(--lum-dur-overlay) var(--lum-ease-line)` — 1 occurrence(s); motion-lumora.css:518
- **Motion timings and transitions — transition:** `opacity var(--lum-dur-reveal) var(--lum-curve-200-24),
    transform var(--lum-dur-reveal) var(--lum-curve-200-24)` — 1 occurrence(s); motion-lumora.css:369
- **Motion timings and transitions — transition:** `outline-offset 220ms var(--ease-out)` — 1 occurrence(s); animation.css:20
- **Motion timings and transitions — transition:** `padding 320ms var(--ease-out), background 320ms` — 1 occurrence(s); reconstruction.css:95
- **Motion timings and transitions — transition:** `padding-left var(--dur) var(--ease-out), color var(--dur-fast) var(--ease-out)` — 1 occurrence(s); sections.css:800
- **Motion timings and transitions — transition:** `top var(--dur-fast) var(--ease-out)` — 1 occurrence(s); tokens.css:279
- **Motion timings and transitions — transition:** `transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)` — 1 occurrence(s); vante.css:2057
- **Motion timings and transitions — transition:** `transform 1000ms var(--animation-spring)` — 1 occurrence(s); animation.css:182
- **Motion timings and transitions — transition:** `transform 1100ms var(--ease-out)` — 1 occurrence(s); motion.css:56
- **Motion timings and transitions — transition:** `transform 1200ms var(--animation-spring)` — 1 occurrence(s); animation.css:207
- **Motion timings and transitions — transition:** `transform 1200ms var(--ease-out) 120ms` — 1 occurrence(s); motion.css:493
- **Motion timings and transitions — transition:** `transform 260ms var(--ease-out)` — 1 occurrence(s); modern-pass.css:81
- **Motion timings and transitions — transition:** `transform 280ms var(--ease-out)` — 2 occurrence(s); reconstruction.css:33, reconstruction.css:101
- **Motion timings and transitions — transition:** `transform 320ms var(--ease-spring)` — 2 occurrence(s); chrome.css:499, modern-pass.css:178
- **Motion timings and transitions — transition:** `transform 360ms var(--ease-out), background 280ms var(--ease-out)` — 1 occurrence(s); reconstruction.css:49
- **Motion timings and transitions — transition:** `transform 380ms var(--ease-out)` — 1 occurrence(s); reconstruction.css:269
- **Motion timings and transitions — transition:** `transform 380ms var(--ease-spring), background-color 300ms var(--ease-out)` — 1 occurrence(s); reconstruction.css:339
- **Motion timings and transitions — transition:** `transform 420ms var(--animation-spring)` — 1 occurrence(s); animation.css:59
- **Motion timings and transitions — transition:** `transform 420ms var(--ease-out)` — 3 occurrence(s); motion.css:356, motion.css:419, motion.css:479
- **Motion timings and transitions — transition:** `transform 420ms var(--ease-out), border-color 320ms var(--ease-out), background-color 320ms var(--ease-out)` — 1 occurrence(s); reconstruction.css:65
- **Motion timings and transitions — transition:** `transform 480ms var(--ease-out)` — 1 occurrence(s); motion.css:450
- **Motion timings and transitions — transition:** `transform 500ms var(--ease-out), filter 500ms var(--ease-out)` — 1 occurrence(s); sections.css:537
- **Motion timings and transitions — transition:** `transform 520ms var(--animation-spring),
    color 320ms var(--ease-out),
    border-color 420ms var(--ease-out),
    background-color 420ms var(--ease-out)` — 1 occurrence(s); animation.css:221
- **Motion timings and transitions — transition:** `transform 520ms var(--ease-out), background-color 420ms var(--ease-out)` — 1 occurrence(s); motion.css:461
- **Motion timings and transitions — transition:** `transform 600ms var(--ease-out), filter 600ms var(--ease-out), box-shadow 600ms var(--ease-out)` — 1 occurrence(s); reconstruction.css:45
- **Motion timings and transitions — transition:** `transform 620ms var(--ease-in-out)` — 1 occurrence(s); motion.css:282
- **Motion timings and transitions — transition:** `transform 620ms var(--ease-out)` — 1 occurrence(s); modern-pass.css:134
- **Motion timings and transitions — transition:** `transform 620ms var(--ease-out),
    border-color 420ms var(--ease-out),
    background-color 420ms var(--ease-out)` — 1 occurrence(s); motion.css:373
- **Motion timings and transitions — transition:** `transform 900ms var(--ease-out), filter 620ms var(--ease-out)` — 1 occurrence(s); motion.css:387
- **Motion timings and transitions — transition:** `transform 90ms linear` — 1 occurrence(s); modern-pass.css:85
- **Motion timings and transitions — transition:** `transform var(--dur-fast) var(--ease-out)` — 1 occurrence(s); sections.css:1099
- **Motion timings and transitions — transition:** `transform var(--dur-slow) var(--ease-out), filter var(--dur) var(--ease-out)` — 4 occurrence(s); sections.css:176, sections.css:671, sections.css:676, …
- **Motion timings and transitions — transition:** `transform var(--dur) var(--ease-out)` — 1 occurrence(s); chrome.css:94
- **Motion timings and transitions — transition:** `transform var(--lum-dur-hover) var(--lum-curve-320-18)` — 6 occurrence(s); motion-lumora.css:107, motion-lumora.css:113, motion-lumora.css:143, …
- **Motion timings and transitions — transition:** `transform var(--lum-dur-hover) var(--lum-curve-320-18),
    opacity var(--lum-dur-hover) var(--lum-curve-320-18)` — 4 occurrence(s); motion-lumora.css:120, motion-lumora.css:128, motion-lumora.css:136, …
- **Motion timings and transitions — transition:** `transform var(--lum-dur-line) var(--lum-ease-line),
    opacity var(--lum-dur-line) var(--lum-ease-line)` — 1 occurrence(s); motion-lumora.css:233
- **Motion timings and transitions — transition:** `transform var(--lum-dur-modal) var(--lum-curve-200-24)` — 1 occurrence(s); motion-lumora.css:488
- **Motion timings and transitions — transition:** `transform var(--lum-dur-reveal) var(--lum-curve-210-26)` — 1 occurrence(s); motion-lumora.css:356
- **Motion timings and transitions — transition:** `transform var(--lum-dur-word) var(--lum-ease-word),
    opacity var(--lum-dur-word) var(--lum-ease-word)` — 1 occurrence(s); motion-lumora.css:297
- **Motion timings and transitions — transition:** `width 100ms ease-out` — 1 occurrence(s); motion-lumora.css:400
- **Motion timings and transitions — transition:** `width var(--dur) var(--ease-out), opacity var(--dur-fast) linear,
    transform var(--dur) var(--ease-out)` — 1 occurrence(s); chrome.css:137
- **Motion timings and transitions — transition-delay:** `0s` — 1 occurrence(s); chrome.css:485
- **Motion timings and transitions — transition-delay:** `180ms` — 1 occurrence(s); sections.css:1163
- **Motion timings and transitions — transition-delay:** `270ms` — 1 occurrence(s); sections.css:1164
- **Motion timings and transitions — transition-delay:** `90ms` — 1 occurrence(s); sections.css:1162
- **Motion timings and transitions — transition-delay:** `calc(var(--i, 0) * var(--lum-stagger-nav) + var(--lum-stagger-nav-base))` — 1 occurrence(s); motion-lumora.css:526
- **Motion timings and transitions — transition-delay:** `calc(var(--reveal-delay, 0) * 90ms)` — 1 occurrence(s); motion.css:28
- **Motion timings and transitions — transition-delay:** `var(--line-delay, 0ms)` — 1 occurrence(s); motion.css:57
- **Motion timings and transitions — transition-duration:** `0.001ms !important` — 1 occurrence(s); chrome.css:527
- **Motion timings and transitions — transition-duration:** `300ms` — 1 occurrence(s); reconstruction.css:11
- **Spacing and layout literals — bottom:** `-18%` — 1 occurrence(s); vante.css:963
- **Spacing and layout literals — bottom:** `-1rem` — 1 occurrence(s); animation.css:177
- **Spacing and layout literals — bottom:** `-3px` — 1 occurrence(s); motion.css:350
- **Spacing and layout literals — bottom:** `.65rem` — 1 occurrence(s); sections.css:1311
- **Spacing and layout literals — bottom:** `.7rem` — 1 occurrence(s); reconstruction.css:51
- **Spacing and layout literals — bottom:** `.85rem` — 1 occurrence(s); sections.css:865
- **Spacing and layout literals — bottom:** `0` — 5 occurrence(s); animation.css:201, chrome.css:89, motion.css:414, …
- **Spacing and layout literals — bottom:** `0.6rem` — 1 occurrence(s); sections.css:1396
- **Spacing and layout literals — bottom:** `0.85rem` — 2 occurrence(s); sections.css:197, vante.css:1682
- **Spacing and layout literals — bottom:** `0.9rem` — 1 occurrence(s); sections.css:717
- **Spacing and layout literals — bottom:** `1.5rem` — 1 occurrence(s); reconstruction.css:134
- **Spacing and layout literals — bottom:** `18px` — 1 occurrence(s); vante.css:683
- **Spacing and layout literals — bottom:** `1rem` — 1 occurrence(s); sections.css:1373
- **Spacing and layout literals — bottom:** `26px` — 1 occurrence(s); vante.css:315
- **Spacing and layout literals — bottom:** `6.8rem` — 1 occurrence(s); reconstruction.css:165
- **Spacing and layout literals — bottom:** `clamp(1rem, 3vw, 2.25rem)` — 1 occurrence(s); chrome.css:455
- **Spacing and layout literals — bottom:** `clamp(1rem, 3vw, 2rem)` — 1 occurrence(s); reconstruction.css:85
- **Spacing and layout literals — bottom:** `clamp(2rem, 6vh, 3.5rem)` — 1 occurrence(s); sections.css:114
- **Spacing and layout literals — bottom:** `clamp(2rem, 8vw, 5rem)` — 1 occurrence(s); reconstruction.css:28
- **Spacing and layout literals — gap:** `.04em` — 1 occurrence(s); reconstruction.css:163
- **Spacing and layout literals — gap:** `.35rem` — 1 occurrence(s); reconstruction.css:39
- **Spacing and layout literals — gap:** `.45rem` — 1 occurrence(s); sections.css:607
- **Spacing and layout literals — gap:** `.55rem` — 2 occurrence(s); reconstruction.css:62, reconstruction.css:177
- **Spacing and layout literals — gap:** `.65rem` — 1 occurrence(s); reconstruction.css:120
- **Spacing and layout literals — gap:** `.6rem` — 3 occurrence(s); reconstruction.css:37, reconstruction.css:64, reconstruction.css:139
- **Spacing and layout literals — gap:** `.7rem` — 1 occurrence(s); reconstruction.css:32
- **Spacing and layout literals — gap:** `.8rem` — 3 occurrence(s); reconstruction.css:65, reconstruction.css:173, reconstruction.css:187
- **Spacing and layout literals — gap:** `.9rem` — 1 occurrence(s); sections.css:601
- **Spacing and layout literals — gap:** `0` — 2 occurrence(s); sections.css:784, sections.css:1028
- **Spacing and layout literals — gap:** `0.04em` — 1 occurrence(s); reconstruction.css:20
- **Spacing and layout literals — gap:** `0.06rem` — 1 occurrence(s); vante.css:2166
- **Spacing and layout literals — gap:** `0.12rem` — 3 occurrence(s); vante.css:1879, vante.css:2071, vante.css:2252
- **Spacing and layout literals — gap:** `0.15rem` — 1 occurrence(s); chrome.css:413
- **Spacing and layout literals — gap:** `0.16rem` — 1 occurrence(s); chrome.css:576
- **Spacing and layout literals — gap:** `0.25rem` — 2 occurrence(s); vante.css:1684, vante.css:2291
- **Spacing and layout literals — gap:** `0.28rem` — 1 occurrence(s); sections.css:501
- **Spacing and layout literals — gap:** `0.2rem` — 2 occurrence(s); chrome.css:168, sections.css:1289
- **Spacing and layout literals — gap:** `0.35rem` — 4 occurrence(s); chrome.css:289, motion-lumora.css:605, vante.css:1303, …
- **Spacing and layout literals — gap:** `0.35rem 0.75rem` — 1 occurrence(s); vante.css:1391
- **Spacing and layout literals — gap:** `0.35rem 1.5rem` — 1 occurrence(s); sections.css:1035
- **Spacing and layout literals — gap:** `0.3rem 0.55rem` — 1 occurrence(s); sections.css:318
- **Spacing and layout literals — gap:** `0.3rem 1.25rem` — 1 occurrence(s); sections.css:1107
- **Spacing and layout literals — gap:** `0.45rem` — 3 occurrence(s); sections.css:340, vante.css:1716, vante.css:2103
- **Spacing and layout literals — gap:** `0.4rem` — 6 occurrence(s); chrome.css:306, sections.css:1383, vante.css:1329, …
- **Spacing and layout literals — gap:** `0.4rem 0.65rem` — 1 occurrence(s); sections.css:264
- **Spacing and layout literals — gap:** `0.4rem 0.7rem` — 1 occurrence(s); vante.css:1874
- **Spacing and layout literals — gap:** `0.4rem 0.9rem` — 1 occurrence(s); sections.css:288
- **Spacing and layout literals — gap:** `0.55rem` — 3 occurrence(s); chrome.css:266, chrome.css:459, vante.css:1837
- **Spacing and layout literals — gap:** `0.5rem` — 9 occurrence(s); chrome.css:40, chrome.css:334, reconstruction.css:245, …
- **Spacing and layout literals — gap:** `0.5rem 1.25rem` — 1 occurrence(s); vante.css:638
- **Spacing and layout literals — gap:** `0.5rem 1.5rem` — 1 occurrence(s); chrome.css:436
- **Spacing and layout literals — gap:** `0.5rem 1.75rem` — 1 occurrence(s); sections.css:945
- **Spacing and layout literals — gap:** `0.65rem` — 5 occurrence(s); chrome.css:551, reconstruction.css:27, vante.css:1596, …
- **Spacing and layout literals — gap:** `0.65rem 1rem` — 1 occurrence(s); vante.css:1383
- **Spacing and layout literals — gap:** `0.6em` — 2 occurrence(s); motion-lumora.css:321, tokens.css:192
- **Spacing and layout literals — gap:** `0.6rem` — 4 occurrence(s); chrome.css:357, sections.css:1023, sections.css:1364, …
- **Spacing and layout literals — gap:** `0.6rem 1rem` — 2 occurrence(s); sections.css:433, vante.css:1604
- **Spacing and layout literals — gap:** `0.72rem` — 1 occurrence(s); vante.css:1575
- **Spacing and layout literals — gap:** `0.75rem` — 4 occurrence(s); motion-lumora.css:389, sections.css:117, sections.css:766, …
- **Spacing and layout literals — gap:** `0.75rem 1.5rem` — 1 occurrence(s); vante.css:1115
- **Spacing and layout literals — gap:** `0.75rem 1rem` — 1 occurrence(s); sections.css:107
- **Spacing and layout literals — gap:** `0.7rem` — 4 occurrence(s); chrome.css:209, sections.css:573, vante.css:2052, …
- **Spacing and layout literals — gap:** `0.85rem` — 2 occurrence(s); chrome.css:106, sections.css:1387
- **Spacing and layout literals — gap:** `0.8rem` — 1 occurrence(s); sections.css:1357
- **Spacing and layout literals — gap:** `0.8rem 2rem` — 1 occurrence(s); sections.css:481
- **Spacing and layout literals — gap:** `0.9rem` — 2 occurrence(s); chrome.css:175, chrome.css:279
- **Spacing and layout literals — gap:** `0.9rem 1.25rem` — 1 occurrence(s); sections.css:229
- **Spacing and layout literals — gap:** `1.1rem` — 2 occurrence(s); vante.css:597, vante.css:1123
- **Spacing and layout literals — gap:** `1.25rem` — 3 occurrence(s); motion-lumora.css:367, sections.css:992, vante.css:556
- **Spacing and layout literals — gap:** `1.25rem 1.5rem` — 1 occurrence(s); sections.css:913
- **Spacing and layout literals — gap:** `1.25rem 2rem` — 2 occurrence(s); sections.css:84, tokens.css:239
- **Spacing and layout literals — gap:** `1.2rem` — 1 occurrence(s); reconstruction.css:181
- **Spacing and layout literals — gap:** `1.3rem` — 1 occurrence(s); sections.css:1356
- **Spacing and layout literals — gap:** `1.45rem` — 1 occurrence(s); vante.css:1245
- **Spacing and layout literals — gap:** `1.4rem` — 1 occurrence(s); reconstruction.css:185
- **Spacing and layout literals — gap:** `1.4rem 1rem` — 1 occurrence(s); motion-lumora.css:599
- **Spacing and layout literals — gap:** `1.5rem` — 5 occurrence(s); chrome.css:33, chrome.css:350, reconstruction.css:75, …
- **Spacing and layout literals — gap:** `1.5rem 2.5rem` — 1 occurrence(s); sections.css:403
- **Spacing and layout literals — gap:** `12px` — 1 occurrence(s); vante.css:368
- **Spacing and layout literals — gap:** `1rem` — 19 occurrence(s); chrome.css:198, reconstruction.css:18, reconstruction.css:82, …
- **Spacing and layout literals — gap:** `2.25rem` — 2 occurrence(s); chrome.css:383, sections.css:62
- **Spacing and layout literals — gap:** `2px` — 2 occurrence(s); vante.css:125, vante.css:1924
- **Spacing and layout literals — gap:** `2rem` — 2 occurrence(s); motion-lumora.css:352, reconstruction.css:189
- **Spacing and layout literals — gap:** `3rem` — 2 occurrence(s); chrome.css:401, vante.css:537
- **Spacing and layout literals — gap:** `5px` — 3 occurrence(s); chrome.css:122, vante.css:1775, vante.css:1899
- **Spacing and layout literals — gap:** `7px` — 1 occurrence(s); vante.css:879
- **Spacing and layout literals — gap:** `8px` — 3 occurrence(s); vante.css:218, vante.css:228, vante.css:466
- **Spacing and layout literals — gap:** `clamp(0.6rem, 1.6vw, 1rem)` — 1 occurrence(s); sections.css:731
- **Spacing and layout literals — gap:** `clamp(1.1rem, 2.4vw, 2.2rem)` — 1 occurrence(s); chrome.css:66
- **Spacing and layout literals — gap:** `clamp(1.1rem, 3vw, 2.4rem)` — 1 occurrence(s); marquee.css:33
- **Spacing and layout literals — gap:** `clamp(1.25rem, 3vw, 2.25rem)` — 1 occurrence(s); sections.css:585
- **Spacing and layout literals — gap:** `clamp(1.25rem, 4vw, 3rem)` — 1 occurrence(s); sections.css:410
- **Spacing and layout literals — gap:** `clamp(1.5rem, 3vw, 2.75rem)` — 1 occurrence(s); tokens.css:258
- **Spacing and layout literals — gap:** `clamp(1.5rem, 4vw, 3.5rem)` — 1 occurrence(s); sections.css:154
- **Spacing and layout literals — gap:** `clamp(1.5rem, 4vw, 4rem)` — 1 occurrence(s); reconstruction.css:80
- **Spacing and layout literals — gap:** `clamp(1.5rem, 5vw, 5rem)` — 2 occurrence(s); reconstruction.css:61, reconstruction.css:105
- **Spacing and layout literals — gap:** `clamp(1rem, 2.1vw, 2rem)` — 1 occurrence(s); reconstruction.css:8
- **Spacing and layout literals — gap:** `clamp(2rem, 5vw, 4rem)` — 1 occurrence(s); sections.css:829
- **Spacing and layout literals — gap:** `clamp(2rem, 6vw, 5.5rem)` — 1 occurrence(s); sections.css:1345
- **Spacing and layout literals — gap:** `clamp(2rem, 8vw, 8rem)` — 1 occurrence(s); reconstruction.css:117
- **Spacing and layout literals — height:** `.8rem` — 1 occurrence(s); reconstruction.css:71
- **Spacing and layout literals — height:** `0.25rem` — 1 occurrence(s); motion-lumora.css:445
- **Spacing and layout literals — height:** `0.42em` — 1 occurrence(s); marquee.css:47
- **Spacing and layout literals — height:** `1.05rem` — 1 occurrence(s); sections.css:711
- **Spacing and layout literals — height:** `1.35rem` — 2 occurrence(s); reconstruction.css:68, reconstruction.css:343
- **Spacing and layout literals — height:** `1.45rem` — 1 occurrence(s); reconstruction.css:41
- **Spacing and layout literals — height:** `100%` — 33 occurrence(s); catalog-covers.css:16, catalog-covers.css:39, motion-lumora.css:398, …
- **Spacing and layout literals — height:** `100svh` — 2 occurrence(s); vante.css:35, vante.css:705
- **Spacing and layout literals — height:** `100vh` — 2 occurrence(s); vante.css:34, vante.css:704
- **Spacing and layout literals — height:** `10px` — 4 occurrence(s); chrome.css:294, motion.css:235, vante.css:1796, …
- **Spacing and layout literals — height:** `118px` — 1 occurrence(s); catalog-covers.css:46
- **Spacing and layout literals — height:** `11px` — 1 occurrence(s); vante.css:2318
- **Spacing and layout literals — height:** `13px` — 3 occurrence(s); chrome.css:284, sections.css:824, sections.css:1098
- **Spacing and layout literals — height:** `14px` — 1 occurrence(s); reconstruction.css:33
- **Spacing and layout literals — height:** `1px` — 11 occurrence(s); animation.css:178, chrome.css:90, chrome.css:135, …
- **Spacing and layout literals — height:** `1rem` — 1 occurrence(s); reconstruction.css:94
- **Spacing and layout literals — height:** `2.3rem` — 1 occurrence(s); reconstruction.css:127
- **Spacing and layout literals — height:** `2.45rem` — 1 occurrence(s); reconstruction.css:67
- **Spacing and layout literals — height:** `2.8rem` — 2 occurrence(s); reconstruction.css:40, reconstruction.css:92
- **Spacing and layout literals — height:** `24px` — 1 occurrence(s); vante.css:2090
- **Spacing and layout literals — height:** `28px` — 2 occurrence(s); vante.css:140, vante.css:2147
- **Spacing and layout literals — height:** `2px` — 1 occurrence(s); motion.css:264
- **Spacing and layout literals — height:** `2rem` — 2 occurrence(s); chrome.css:565, reconstruction.css:56
- **Spacing and layout literals — height:** `3.25rem` — 1 occurrence(s); sections.css:128
- **Spacing and layout literals — height:** `3.2rem` — 1 occurrence(s); reconstruction.css:49
- **Spacing and layout literals — height:** `30px` — 1 occurrence(s); vante.css:1290
- **Spacing and layout literals — height:** `34px` — 2 occurrence(s); vante.css:676, vante.css:881
- **Spacing and layout literals — height:** `36px` — 1 occurrence(s); vante.css:229
- **Spacing and layout literals — height:** `4.2rem` — 1 occurrence(s); reconstruction.css:334
- **Spacing and layout literals — height:** `42%` — 1 occurrence(s); vante.css:171
- **Spacing and layout literals — height:** `42px` — 1 occurrence(s); vante.css:1272
- **Spacing and layout literals — height:** `44px` — 4 occurrence(s); catalog-covers.css:59, catalog-covers.css:72, chrome.css:124, …
- **Spacing and layout literals — height:** `46px` — 1 occurrence(s); motion.css:251
- **Spacing and layout literals — height:** `6px` — 1 occurrence(s); vante.css:280
- **Spacing and layout literals — height:** `80%` — 1 occurrence(s); vante.css:975
- **Spacing and layout literals — height:** `900vh` — 1 occurrence(s); vante.css:26
- **Spacing and layout literals — height:** `90px` — 1 occurrence(s); vante.css:615
- **Spacing and layout literals — height:** `9px` — 1 occurrence(s); chrome.css:330
- **Spacing and layout literals — height:** `auto` — 2 occurrence(s); tokens.css:81, vante.css:965
- **Spacing and layout literals — height:** `clamp(3.6rem, 8vw, 4.6rem)` — 1 occurrence(s); sections.css:696
- **Spacing and layout literals — height:** `var(--header-h)` — 1 occurrence(s); chrome.css:12
- **Spacing and layout literals — inset:** `-7px` — 1 occurrence(s); modern-pass.css:148
- **Spacing and layout literals — inset:** `0` — 45 occurrence(s); animation.css:41, catalog-covers.css:14, modern-pass.css:88, …
- **Spacing and layout literals — inset:** `0 0 auto 0` — 1 occurrence(s); chrome.css:10
- **Spacing and layout literals — inset:** `10%` — 1 occurrence(s); vante.css:973
- **Spacing and layout literals — inset:** `auto` — 1 occurrence(s); reconstruction.css:86
- **Spacing and layout literals — inset:** `auto 0 0 0` — 2 occurrence(s); sections.css:761, sections.css:876
- **Spacing and layout literals — inset:** `var(--header-h) 0 0 0` — 1 occurrence(s); chrome.css:150
- **Spacing and layout literals — left:** `.75rem` — 1 occurrence(s); reconstruction.css:51
- **Spacing and layout literals — left:** `.7rem` — 1 occurrence(s); sections.css:1312
- **Spacing and layout literals — left:** `0` — 12 occurrence(s); animation.css:175, animation.css:202, chrome.css:87, …
- **Spacing and layout literals — left:** `0.9rem` — 1 occurrence(s); sections.css:196
- **Spacing and layout literals — left:** `18px` — 2 occurrence(s); vante.css:667, vante.css:681
- **Spacing and layout literals — left:** `1rem` — 4 occurrence(s); sections.css:715, sections.css:866, tokens.css:270, …
- **Spacing and layout literals — left:** `3.5vw` — 1 occurrence(s); vante.css:391
- **Spacing and layout literals — left:** `32px` — 3 occurrence(s); vante.css:112, vante.css:179, vante.css:313
- **Spacing and layout literals — left:** `50%` — 4 occurrence(s); reconstruction.css:49, vante.css:86, vante.css:190, …
- **Spacing and layout literals — left:** `8px` — 1 occurrence(s); catalog-covers.css:24
- **Spacing and layout literals — left:** `var(--gutter)` — 1 occurrence(s); reconstruction.css:193
- **Spacing and layout literals — margin:** `-1px` — 1 occurrence(s); tokens.css:288
- **Spacing and layout literals — margin:** `-23px 0 0 -23px` — 1 occurrence(s); motion.css:252
- **Spacing and layout literals — margin:** `-5px 0 0 -5px` — 1 occurrence(s); motion.css:236
- **Spacing and layout literals — margin:** `0` — 19 occurrence(s); reconstruction.css:81, sections.css:99, sections.css:334, …
- **Spacing and layout literals — margin:** `0 0 0 22px` — 1 occurrence(s); vante.css:126
- **Spacing and layout literals — margin:** `0 0.9em` — 1 occurrence(s); vante.css:361
- **Spacing and layout literals — margin:** `0 1.65rem 2rem` — 1 occurrence(s); motion-lumora.css:591
- **Spacing and layout literals — margin:** `0.12rem 0 0` — 1 occurrence(s); vante.css:1618
- **Spacing and layout literals — margin:** `0.1rem 0 0` — 1 occurrence(s); vante.css:1325
- **Spacing and layout literals — margin:** `0.35rem 0 0` — 1 occurrence(s); vante.css:2222
- **Spacing and layout literals — margin:** `0.45rem 0 1rem` — 1 occurrence(s); reconstruction.css:20
- **Spacing and layout literals — margin:** `1rem var(--gutter) 0` — 1 occurrence(s); reconstruction.css:103
- **Spacing and layout literals — margin:** `2.75rem 0 1.1rem` — 1 occurrence(s); sections.css:434
- **Spacing and layout literals — margin:** `auto 0` — 1 occurrence(s); vante.css:538
- **Spacing and layout literals — margin:** `auto 0 0` — 1 occurrence(s); vante.css:2036
- **Spacing and layout literals — max-width:** `100%` — 5 occurrence(s); reconstruction.css:12, reconstruction.css:124, tokens.css:79, …
- **Spacing and layout literals — max-width:** `12ch` — 1 occurrence(s); sections.css:139
- **Spacing and layout literals — max-width:** `12rem` — 1 occurrence(s); reconstruction.css:170
- **Spacing and layout literals — max-width:** `14ch` — 1 occurrence(s); reconstruction.css:138
- **Spacing and layout literals — max-width:** `15ch` — 1 occurrence(s); sections.css:68
- **Spacing and layout literals — max-width:** `17em` — 1 occurrence(s); vante.css:694
- **Spacing and layout literals — max-width:** `18rem` — 1 occurrence(s); reconstruction.css:167
- **Spacing and layout literals — max-width:** `24ch` — 1 occurrence(s); motion-lumora.css:380
- **Spacing and layout literals — max-width:** `24em` — 1 occurrence(s); vante.css:327
- **Spacing and layout literals — max-width:** `310px` — 1 occurrence(s); vante.css:1542
- **Spacing and layout literals — max-width:** `32rem` — 1 occurrence(s); motion-lumora.css:481
- **Spacing and layout literals — max-width:** `34ch` — 2 occurrence(s); tokens.css:244, vante.css:2223
- **Spacing and layout literals — max-width:** `34rem` — 1 occurrence(s); reconstruction.css:27
- **Spacing and layout literals — max-width:** `40ch` — 1 occurrence(s); reconstruction.css:78
- **Spacing and layout literals — max-width:** `42ch` — 1 occurrence(s); reconstruction.css:132
- **Spacing and layout literals — max-width:** `46ch` — 1 occurrence(s); tokens.css:172
- **Spacing and layout literals — max-width:** `46rem` — 1 occurrence(s); sections.css:87
- **Spacing and layout literals — max-width:** `48ch` — 2 occurrence(s); reconstruction.css:113, reconstruction.css:118
- **Spacing and layout literals — max-width:** `50ch` — 1 occurrence(s); reconstruction.css:107
- **Spacing and layout literals — max-width:** `52ch` — 1 occurrence(s); sections.css:1017
- **Spacing and layout literals — max-width:** `58ch` — 1 occurrence(s); sections.css:276
- **Spacing and layout literals — max-width:** `60ch` — 1 occurrence(s); sections.css:565
- **Spacing and layout literals — max-width:** `62ch` — 2 occurrence(s); chrome.css:445, sections.css:557
- **Spacing and layout literals — max-width:** `660px` — 1 occurrence(s); sections.css:1355
- **Spacing and layout literals — max-width:** `66ch` — 1 occurrence(s); sections.css:985
- **Spacing and layout literals — max-width:** `74ch` — 1 occurrence(s); sections.css:455
- **Spacing and layout literals — max-width:** `78%` — 1 occurrence(s); reconstruction.css:166
- **Spacing and layout literals — max-width:** `8ch` — 2 occurrence(s); reconstruction.css:90, sections.css:1257
- **Spacing and layout literals — max-width:** `var(--max)` — 1 occurrence(s); tokens.css:222
- **Spacing and layout literals — min-height:** `0` — 8 occurrence(s); chrome.css:247, sections.css:1406, vante.css:1578, …
- **Spacing and layout literals — min-height:** `100%` — 3 occurrence(s); sections.css:1325, vante.css:1480, vante.css:1490
- **Spacing and layout literals — min-height:** `100dvh` — 2 occurrence(s); motion.css:185, tokens.css:214
- **Spacing and layout literals — min-height:** `100svh` — 1 occurrence(s); sections.css:8
- **Spacing and layout literals — min-height:** `100vh` — 2 occurrence(s); motion.css:184, tokens.css:213
- **Spacing and layout literals — min-height:** `14rem` — 1 occurrence(s); reconstruction.css:190
- **Spacing and layout literals — min-height:** `152px` — 2 occurrence(s); vante.css:2005, vante.css:2020
- **Spacing and layout literals — min-height:** `16rem` — 3 occurrence(s); reconstruction.css:145, sections.css:621, sections.css:631
- **Spacing and layout literals — min-height:** `175px` — 1 occurrence(s); vante.css:1969
- **Spacing and layout literals — min-height:** `17rem` — 2 occurrence(s); reconstruction.css:120, reconstruction.css:194
- **Spacing and layout literals — min-height:** `2.2rem` — 1 occurrence(s); reconstruction.css:168
- **Spacing and layout literals — min-height:** `200px` — 1 occurrence(s); vante.css:1521
- **Spacing and layout literals — min-height:** `220px` — 1 occurrence(s); vante.css:1506
- **Spacing and layout literals — min-height:** `22rem` — 1 occurrence(s); reconstruction.css:136
- **Spacing and layout literals — min-height:** `240px` — 2 occurrence(s); vante.css:1528, vante.css:2198
- **Spacing and layout literals — min-height:** `25rem` — 1 occurrence(s); reconstruction.css:182
- **Spacing and layout literals — min-height:** `300px` — 2 occurrence(s); vante.css:2014, vante.css:2028
- **Spacing and layout literals — min-height:** `30rem` — 1 occurrence(s); reconstruction.css:82
- **Spacing and layout literals — min-height:** `32px` — 2 occurrence(s); vante.css:1749, vante.css:1942
- **Spacing and layout literals — min-height:** `34px` — 5 occurrence(s); chrome.css:421, sections.css:299, sections.css:1138, …
- **Spacing and layout literals — min-height:** `36px` — 3 occurrence(s); vante.css:841, vante.css:848, vante.css:912
- **Spacing and layout literals — min-height:** `38px` — 1 occurrence(s); chrome.css:257
- **Spacing and layout literals — min-height:** `40px` — 3 occurrence(s); chrome.css:267, reconstruction.css:37, vante.css:1338
- **Spacing and layout literals — min-height:** `42px` — 1 occurrence(s); vante.css:804
- **Spacing and layout literals — min-height:** `44px` — 4 occurrence(s); chrome.css:358, chrome.css:460, chrome.css:590, …
- **Spacing and layout literals — min-height:** `46px` — 1 occurrence(s); chrome.css:210
- **Spacing and layout literals — min-height:** `6.5rem` — 1 occurrence(s); reconstruction.css:65
- **Spacing and layout literals — min-height:** `60vh` — 1 occurrence(s); sections.css:1366
- **Spacing and layout literals — min-height:** `80svh` — 1 occurrence(s); reconstruction.css:164
- **Spacing and layout literals — min-height:** `92svh` — 1 occurrence(s); sections.css:143
- **Spacing and layout literals — min-height:** `auto` — 2 occurrence(s); motion.css:544, motion.css:545
- **Spacing and layout literals — min-height:** `clamp(22rem, 63vw, 47rem)` — 1 occurrence(s); reconstruction.css:24
- **Spacing and layout literals — min-height:** `var(--header-h)` — 1 occurrence(s); chrome.css:552
- **Spacing and layout literals — min-height:** `var(--pin-height, 200vh)` — 1 occurrence(s); motion.css:178
- **Spacing and layout literals — min-width:** `0` — 22 occurrence(s); reconstruction.css:82, reconstruction.css:120, sections.css:259, …
- **Spacing and layout literals — min-width:** `3.5rem` — 1 occurrence(s); motion-lumora.css:330
- **Spacing and layout literals — min-width:** `34px` — 1 occurrence(s); chrome.css:591
- **Spacing and layout literals — padding:** `.35rem .45rem` — 2 occurrence(s); reconstruction.css:168, sections.css:1314
- **Spacing and layout literals — padding:** `.9rem` — 1 occurrence(s); reconstruction.css:65
- **Spacing and layout literals — padding:** `.9rem 0` — 1 occurrence(s); reconstruction.css:133
- **Spacing and layout literals — padding:** `0` — 7 occurrence(s); sections.css:660, sections.css:1296, tokens.css:96, …
- **Spacing and layout literals — padding:** `0 0.15rem` — 1 occurrence(s); chrome.css:582
- **Spacing and layout literals — padding:** `0 0.3em` — 1 occurrence(s); vante.css:197
- **Spacing and layout literals — padding:** `0 13px` — 2 occurrence(s); vante.css:677, vante.css:882
- **Spacing and layout literals — padding:** `0 14px` — 1 occurrence(s); vante.css:913
- **Spacing and layout literals — padding:** `0 16px` — 1 occurrence(s); vante.css:230
- **Spacing and layout literals — padding:** `0 var(--gutter) 1.6rem` — 1 occurrence(s); reconstruction.css:75
- **Spacing and layout literals — padding:** `0.15rem 0` — 1 occurrence(s); sections.css:300
- **Spacing and layout literals — padding:** `0.28rem 0.55rem` — 1 occurrence(s); chrome.css:307
- **Spacing and layout literals — padding:** `0.2rem 0` — 1 occurrence(s); chrome.css:422
- **Spacing and layout literals — padding:** `0.35rem 0` — 1 occurrence(s); chrome.css:41
- **Spacing and layout literals — padding:** `0.38rem 0` — 1 occurrence(s); vante.css:1717
- **Spacing and layout literals — padding:** `0.3rem 0.6rem` — 1 occurrence(s); reconstruction.css:289
- **Spacing and layout literals — padding:** `0.45rem` — 1 occurrence(s); sections.css:1289
- **Spacing and layout literals — padding:** `0.45rem 0` — 2 occurrence(s); chrome.css:268, vante.css:2053
- **Spacing and layout literals — padding:** `0.45rem 1rem` — 2 occurrence(s); vante.css:842, vante.css:849
- **Spacing and layout literals — padding:** `0.48rem 0.68rem` — 1 occurrence(s); vante.css:2123
- **Spacing and layout literals — padding:** `0.4rem 0.2rem` — 1 occurrence(s); chrome.css:359
- **Spacing and layout literals — padding:** `0.55rem 0` — 1 occurrence(s); chrome.css:75
- **Spacing and layout literals — padding:** `0.55rem 0.7rem` — 1 occurrence(s); vante.css:2253
- **Spacing and layout literals — padding:** `0.55rem 0.95rem` — 1 occurrence(s); chrome.css:258
- **Spacing and layout literals — padding:** `0.56rem 0` — 1 occurrence(s); vante.css:1722
- **Spacing and layout literals — padding:** `0.5rem 0` — 1 occurrence(s); sections.css:1091
- **Spacing and layout literals — padding:** `0.5rem 0.9rem` — 1 occurrence(s); sections.css:345
- **Spacing and layout literals — padding:** `0.5rem 1rem` — 1 occurrence(s); vante.css:1339
- **Spacing and layout literals — padding:** `0.65rem 0` — 1 occurrence(s); vante.css:1605
- **Spacing and layout literals — padding:** `0.65rem 1.35rem` — 1 occurrence(s); vante.css:805
- **Spacing and layout literals — padding:** `0.6rem 0.75rem` — 1 occurrence(s); chrome.css:508
- **Spacing and layout literals — padding:** `0.6rem 1rem` — 2 occurrence(s); chrome.css:461, reconstruction.css:391
- **Spacing and layout literals — padding:** `0.72rem 0` — 1 occurrence(s); sections.css:1361
- **Spacing and layout literals — padding:** `0.75rem 0.85rem` — 1 occurrence(s); sections.css:762
- **Spacing and layout literals — padding:** `0.75rem 1.1rem` — 1 occurrence(s); tokens.css:273
- **Spacing and layout literals — padding:** `0.78rem 0.95rem 0.9rem` — 1 occurrence(s); vante.css:1698
- **Spacing and layout literals — padding:** `0.85rem` — 1 occurrence(s); vante.css:1507
- **Spacing and layout literals — padding:** `0.85rem 0` — 1 occurrence(s); vante.css:557
- **Spacing and layout literals — padding:** `0.85rem 0.95rem` — 1 occurrence(s); vante.css:1834
- **Spacing and layout literals — padding:** `0.8rem 0.95rem` — 1 occurrence(s); vante.css:2292
- **Spacing and layout literals — padding:** `0.8rem 0.9rem` — 1 occurrence(s); vante.css:2133
- **Spacing and layout literals — padding:** `0.8rem 1.4rem` — 1 occurrence(s); chrome.css:211
- **Spacing and layout literals — padding:** `0.95rem` — 1 occurrence(s); vante.css:1513
- **Spacing and layout literals — padding:** `0.95rem 1.05rem` — 1 occurrence(s); vante.css:1217
- **Spacing and layout literals — padding:** `0.9rem` — 2 occurrence(s); sections.css:1375, vante.css:599
- **Spacing and layout literals — padding:** `0.9rem 0` — 2 occurrence(s); chrome.css:176, sections.css:1108
- **Spacing and layout literals — padding:** `0.9rem 1rem` — 1 occurrence(s); vante.css:1178
- **Spacing and layout literals — padding:** `1.05rem 0.25rem` — 1 occurrence(s); sections.css:1036
- **Spacing and layout literals — padding:** `1.05rem 0.35rem` — 1 occurrence(s); sections.css:798
- **Spacing and layout literals — padding:** `1.15rem` — 1 occurrence(s); reconstruction.css:164
- **Spacing and layout literals — padding:** `1.15rem 0.25rem` — 1 occurrence(s); sections.css:230
- **Spacing and layout literals — padding:** `1.25rem .3rem` — 1 occurrence(s); reconstruction.css:95
- **Spacing and layout literals — padding:** `1.2rem` — 1 occurrence(s); reconstruction.css:139
- **Spacing and layout literals — padding:** `1.2rem 1.35rem` — 1 occurrence(s); vante.css:2230
- **Spacing and layout literals — padding:** `1.35rem 0.25rem` — 1 occurrence(s); sections.css:946
- **Spacing and layout literals — padding:** `1.35rem 0.5rem` — 1 occurrence(s); sections.css:242
- **Spacing and layout literals — padding:** `1.35rem 1.4rem` — 1 occurrence(s); vante.css:1246
- **Spacing and layout literals — padding:** `1.5rem` — 3 occurrence(s); motion-lumora.css:486, reconstruction.css:307, vante.css:1537
- **Spacing and layout literals — padding:** `12px 14px` — 1 occurrence(s); vante.css:442
- **Spacing and layout literals — padding:** `18px 18px 24px` — 1 occurrence(s); vante.css:698
- **Spacing and layout literals — padding:** `1rem` — 2 occurrence(s); motion-lumora.css:469, reconstruction.css:136
- **Spacing and layout literals — padding:** `1rem 1.1rem` — 1 occurrence(s); sections.css:877
- **Spacing and layout literals — padding:** `1rem 1.25rem` — 1 occurrence(s); vante.css:1116
- **Spacing and layout literals — padding:** `2.5rem 0` — 1 occurrence(s); sections.css:374
- **Spacing and layout literals — padding:** `26px 32px 32px` — 1 occurrence(s); vante.css:523
- **Spacing and layout literals — padding:** `2px 0` — 1 occurrence(s); vante.css:1905
- **Spacing and layout literals — padding:** `2px 9px` — 1 occurrence(s); vante.css:1750
- **Spacing and layout literals — padding:** `2rem` — 1 occurrence(s); motion-lumora.css:496
- **Spacing and layout literals — padding:** `2rem var(--gutter)` — 1 occurrence(s); reconstruction.css:110
- **Spacing and layout literals — padding:** `3px` — 2 occurrence(s); vante.css:127, vante.css:1925
- **Spacing and layout literals — padding:** `3px 8px` — 1 occurrence(s); vante.css:498
- **Spacing and layout literals — padding:** `3px 9px` — 1 occurrence(s); catalog-covers.css:29
- **Spacing and layout literals — padding:** `3rem 0` — 1 occurrence(s); vante.css:539
- **Spacing and layout literals — padding:** `4px 9px` — 1 occurrence(s); vante.css:1943
- **Spacing and layout literals — padding:** `5px 10px` — 2 occurrence(s); vante.css:467, vante.css:1776
- **Spacing and layout literals — padding:** `6px 11px` — 1 occurrence(s); vante.css:411
- **Spacing and layout literals — padding:** `7px 14px` — 1 occurrence(s); vante.css:293
- **Spacing and layout literals — padding:** `calc(var(--header-h) + clamp(1.6rem, 3vw, 2.4rem)) var(--gutter) 0` — 1 occurrence(s); reconstruction.css:17
- **Spacing and layout literals — padding:** `clamp(0.95rem, 1.8vw, 1.25rem)` — 1 occurrence(s); vante.css:1576
- **Spacing and layout literals — padding:** `clamp(1.2rem, 3vw, 2.25rem)` — 1 occurrence(s); reconstruction.css:82
- **Spacing and layout literals — padding:** `clamp(1.2rem, 4vw, 3.5rem)` — 1 occurrence(s); reconstruction.css:24
- **Spacing and layout literals — padding:** `clamp(1.5rem, 3.5vw, 2.25rem)` — 1 occurrence(s); sections.css:994
- **Spacing and layout literals — padding:** `clamp(1.5rem, 3vw, 2.15rem) 0.25rem` — 1 occurrence(s); sections.css:482
- **Spacing and layout literals — padding:** `clamp(1.6rem, 3vw, 2.8rem) var(--gutter)` — 1 occurrence(s); reconstruction.css:61
- **Spacing and layout literals — padding:** `clamp(1.75rem, 6vw, 3rem) var(--gutter) 3rem` — 1 occurrence(s); chrome.css:153
- **Spacing and layout literals — padding:** `clamp(1rem, 2.4vw, 1.8rem)` — 1 occurrence(s); sections.css:1215
- **Spacing and layout literals — padding:** `clamp(2rem, 6vw, 6rem) var(--gutter)` — 1 occurrence(s); reconstruction.css:105
- **Spacing and layout literals — padding:** `clamp(3rem, 8vw, 8rem) var(--gutter)` — 1 occurrence(s); reconstruction.css:117
- **Spacing and layout literals — padding:** `var(--section-y) var(--gutter) calc(var(--section-y) * 1.15)` — 1 occurrence(s); reconstruction.css:129
- **Spacing and layout literals — right:** `-18%` — 2 occurrence(s); sections.css:1272, vante.css:962
- **Spacing and layout literals — right:** `.75rem` — 1 occurrence(s); reconstruction.css:51
- **Spacing and layout literals — right:** `.7rem` — 1 occurrence(s); sections.css:1310
- **Spacing and layout literals — right:** `.8rem` — 1 occurrence(s); reconstruction.css:170
- **Spacing and layout literals — right:** `0` — 5 occurrence(s); animation.css:176, chrome.css:88, vante.css:50, …
- **Spacing and layout literals — right:** `0.6rem` — 1 occurrence(s); sections.css:1396
- **Spacing and layout literals — right:** `0.9rem` — 1 occurrence(s); sections.css:198
- **Spacing and layout literals — right:** `1.15rem` — 1 occurrence(s); reconstruction.css:165
- **Spacing and layout literals — right:** `1.25rem` — 1 occurrence(s); reconstruction.css:127
- **Spacing and layout literals — right:** `1.5rem` — 1 occurrence(s); reconstruction.css:155
- **Spacing and layout literals — right:** `18px` — 2 occurrence(s); vante.css:668, vante.css:682
- **Spacing and layout literals — right:** `1rem` — 3 occurrence(s); sections.css:716, sections.css:864, vante.css:1681
- **Spacing and layout literals — right:** `3.5vw` — 1 occurrence(s); vante.css:392
- **Spacing and layout literals — right:** `32px` — 3 occurrence(s); vante.css:113, vante.css:180, vante.css:314
- **Spacing and layout literals — right:** `auto` — 1 occurrence(s); reconstruction.css:193
- **Spacing and layout literals — right:** `clamp(1.5rem, 8vw, 8rem)` — 1 occurrence(s); reconstruction.css:28
- **Spacing and layout literals — right:** `clamp(1rem, 2.5vw, 2.25rem)` — 1 occurrence(s); reconstruction.css:35
- **Spacing and layout literals — right:** `clamp(1rem, 3vw, 2.25rem)` — 1 occurrence(s); chrome.css:454
- **Spacing and layout literals — right:** `clamp(1rem, 3vw, 2rem)` — 1 occurrence(s); reconstruction.css:85
- **Spacing and layout literals — right:** `var(--gutter)` — 3 occurrence(s); reconstruction.css:134, sections.css:113, sections.css:1372
- **Spacing and layout literals — top:** `-0.62em` — 1 occurrence(s); vante.css:191
- **Spacing and layout literals — top:** `-100%` — 1 occurrence(s); tokens.css:271
- **Spacing and layout literals — top:** `.8rem` — 1 occurrence(s); reconstruction.css:170
- **Spacing and layout literals — top:** `0` — 9 occurrence(s); animation.css:200, motion.css:183, motion.css:231, …
- **Spacing and layout literals — top:** `1.1rem` — 1 occurrence(s); reconstruction.css:127
- **Spacing and layout literals — top:** `13%` — 1 occurrence(s); sections.css:1273
- **Spacing and layout literals — top:** `16px` — 1 occurrence(s); vante.css:1441
- **Spacing and layout literals — top:** `18px` — 1 occurrence(s); vante.css:669
- **Spacing and layout literals — top:** `1rem` — 1 occurrence(s); tokens.css:283
- **Spacing and layout literals — top:** `26px` — 2 occurrence(s); vante.css:114, vante.css:288
- **Spacing and layout literals — top:** `37.5%` — 1 occurrence(s); vante.css:181
- **Spacing and layout literals — top:** `50%` — 3 occurrence(s); reconstruction.css:49, vante.css:87, vante.css:393
- **Spacing and layout literals — top:** `8px` — 1 occurrence(s); catalog-covers.css:23
- **Spacing and layout literals — top:** `calc(50% - 1.12em)` — 1 occurrence(s); vante.css:64
- **Spacing and layout literals — top:** `calc(50% + 0.14em)` — 1 occurrence(s); vante.css:68
- **Spacing and layout literals — top:** `clamp(1rem, 2.5vw, 2.25rem)` — 1 occurrence(s); reconstruction.css:35
- **Spacing and layout literals — width:** `.8rem` — 1 occurrence(s); reconstruction.css:71
- **Spacing and layout literals — width:** `0.375rem` — 1 occurrence(s); motion-lumora.css:457
- **Spacing and layout literals — width:** `0.42em` — 1 occurrence(s); marquee.css:46
- **Spacing and layout literals — width:** `1.05rem` — 1 occurrence(s); sections.css:711
- **Spacing and layout literals — width:** `1.1em` — 1 occurrence(s); chrome.css:373
- **Spacing and layout literals — width:** `1.35rem` — 2 occurrence(s); reconstruction.css:68, reconstruction.css:343
- **Spacing and layout literals — width:** `1.45rem` — 1 occurrence(s); reconstruction.css:41
- **Spacing and layout literals — width:** `1.9rem` — 1 occurrence(s); tokens.css:202
- **Spacing and layout literals — width:** `100%` — 51 occurrence(s); catalog-covers.css:15, catalog-covers.css:38, catalog-covers.css:45, …
- **Spacing and layout literals — width:** `10px` — 4 occurrence(s); chrome.css:293, motion.css:234, vante.css:1795, …
- **Spacing and layout literals — width:** `11px` — 1 occurrence(s); vante.css:2317
- **Spacing and layout literals — width:** `12px` — 1 occurrence(s); vante.css:279
- **Spacing and layout literals — width:** `13px` — 3 occurrence(s); chrome.css:284, sections.css:824, sections.css:1097
- **Spacing and layout literals — width:** `14px` — 2 occurrence(s); chrome.css:143, reconstruction.css:33
- **Spacing and layout literals — width:** `15em` — 1 occurrence(s); vante.css:89
- **Spacing and layout literals — width:** `1px` — 2 occurrence(s); sections.css:127, tokens.css:286
- **Spacing and layout literals — width:** `1rem` — 2 occurrence(s); motion-lumora.css:452, reconstruction.css:94
- **Spacing and layout literals — width:** `2.3rem` — 1 occurrence(s); reconstruction.css:127
- **Spacing and layout literals — width:** `2.45rem` — 1 occurrence(s); reconstruction.css:67
- **Spacing and layout literals — width:** `2.8rem` — 2 occurrence(s); reconstruction.css:40, reconstruction.css:92
- **Spacing and layout literals — width:** `22px` — 4 occurrence(s); chrome.css:142, chrome.css:145, chrome.css:146, …
- **Spacing and layout literals — width:** `24px` — 1 occurrence(s); vante.css:2089
- **Spacing and layout literals — width:** `28px` — 1 occurrence(s); vante.css:2146
- **Spacing and layout literals — width:** `2px` — 2 occurrence(s); motion.css:415, reconstruction.css:265
- **Spacing and layout literals — width:** `2rem` — 2 occurrence(s); chrome.css:564, reconstruction.css:56
- **Spacing and layout literals — width:** `3.2rem` — 1 occurrence(s); reconstruction.css:49
- **Spacing and layout literals — width:** `30px` — 2 occurrence(s); vante.css:139, vante.css:1289
- **Spacing and layout literals — width:** `4.1rem` — 1 occurrence(s); sections.css:1405
- **Spacing and layout literals — width:** `4.2rem` — 1 occurrence(s); reconstruction.css:333
- **Spacing and layout literals — width:** `4.3rem` — 1 occurrence(s); sections.css:1336
- **Spacing and layout literals — width:** `42px` — 1 occurrence(s); vante.css:1271
- **Spacing and layout literals — width:** `44px` — 3 occurrence(s); catalog-covers.css:58, catalog-covers.css:71, chrome.css:123
- **Spacing and layout literals — width:** `46px` — 1 occurrence(s); motion.css:250
- **Spacing and layout literals — width:** `5.5rem` — 1 occurrence(s); sections.css:521
- **Spacing and layout literals — width:** `60px` — 1 occurrence(s); vante.css:614
- **Spacing and layout literals — width:** `72%` — 1 occurrence(s); sections.css:1270
- **Spacing and layout literals — width:** `74%` — 1 occurrence(s); vante.css:964
- **Spacing and layout literals — width:** `80%` — 1 occurrence(s); vante.css:974
- **Spacing and layout literals — width:** `85%` — 1 occurrence(s); sections.css:1293
- **Spacing and layout literals — width:** `9px` — 1 occurrence(s); chrome.css:330
- **Spacing and layout literals — width:** `auto` — 3 occurrence(s); chrome.css:580, reconstruction.css:246, vante.css:880
- **Spacing and layout literals — width:** `calc(100vw - 1.2rem)` — 1 occurrence(s); sections.css:1396
- **Spacing and layout literals — width:** `clamp(11rem, 25vw, 23rem)` — 1 occurrence(s); reconstruction.css:28
- **Spacing and layout literals — width:** `clamp(3.6rem, 8vw, 4.6rem)` — 1 occurrence(s); sections.css:695
- **Spacing and layout literals — width:** `clamp(9rem, 28vw, 15rem)` — 1 occurrence(s); reconstruction.css:155
- **Spacing and layout literals — width:** `fit-content` — 4 occurrence(s); reconstruction.css:32, reconstruction.css:288, sections.css:618, …
- **Spacing and layout literals — width:** `max-content` — 2 occurrence(s); marquee.css:18, motion.css:101
- **Spacing and layout literals — width:** `min(100%, 1060px)` — 1 occurrence(s); vante.css:1373
- **Spacing and layout literals — width:** `min(100%, 1600px)` — 1 occurrence(s); reconstruction.css:14
- **Spacing and layout literals — width:** `min(22rem, 72vw)` — 1 occurrence(s); motion-lumora.css:386
- **Spacing and layout literals — width:** `min(28vw, 20rem)` — 1 occurrence(s); animation.css:203
- **Spacing and layout literals — width:** `min(34vw, 9.5rem)` — 1 occurrence(s); reconstruction.css:165
- **Spacing and layout literals — width:** `min(390px, calc(100vw - 2rem))` — 1 occurrence(s); sections.css:1374
- **Spacing and layout literals — width:** `min(44%, 13rem)` — 1 occurrence(s); reconstruction.css:85
- **Surfaces and elevation — box-shadow:** `0 0 0 1.5rem rgba(238, 215, 174, 0.025), 0 0 0 3rem rgba(238, 215, 174, 0.02)` — 1 occurrence(s); sections.css:1276
- **Surfaces and elevation — box-shadow:** `0 0 0 1.5rem rgba(255,255,255,.025), 0 0 0 3rem rgba(255,255,255,.02)` — 1 occurrence(s); reconstruction.css:147
- **Surfaces and elevation — box-shadow:** `0 0 2.5rem rgba(255,255,255,.22)` — 1 occurrence(s); reconstruction.css:47
- **Surfaces and elevation — box-shadow:** `0 1.5rem 4rem rgba(0,0,0,.5)` — 1 occurrence(s); reconstruction.css:30
- **Surfaces and elevation — box-shadow:** `0 1rem 2.5rem rgba(0,0,0,.45)` — 1 occurrence(s); reconstruction.css:85
- **Surfaces and elevation — box-shadow:** `0 24px 70px rgba(0, 0, 0, 0.7)` — 1 occurrence(s); sections.css:1378
- **Surfaces and elevation — box-shadow:** `0 26px 76px rgba(0, 0, 0, 0.62)` — 1 occurrence(s); vante.css:1468
- **Surfaces and elevation — text-shadow:** `-2px 0 rgba(201, 169, 106, 0.45), 2px 0 rgba(255, 255, 255, 0.2)` — 1 occurrence(s); sections.css:1174
- **Surfaces and elevation — text-shadow:** `0 2px 28px rgba(0, 0, 0, 0.35)` — 1 occurrence(s); sections.css:1264
- **Surfaces and elevation — text-shadow:** `2px 0 rgba(201, 169, 106, 0.55), -2px 0 rgba(255, 255, 255, 0.28)` — 1 occurrence(s); sections.css:1173
- **Surfaces and elevation — text-shadow:** `none` — 2 occurrence(s); sections.css:1172, sections.css:1175
- **Typography scale and roles — font-family:** `'IBM Plex Mono', monospace` — 3 occurrence(s); vante.css:749, vante.css:782, vante.css:933
- **Typography scale and roles — font-family:** `'Inter Tight', system-ui, sans-serif` — 27 occurrence(s); vante.css:11, vante.css:51, vante.css:205, …
- **Typography scale and roles — font-family:** `'Sofia Sans Extra Condensed'` — 2 occurrence(s); fonts-poster.css:4, fonts-poster.css:13
- **Typography scale and roles — font-family:** `var(--font-display)` — 23 occurrence(s); chrome.css:42, chrome.css:178, chrome.css:406, …
- **Typography scale and roles — font-family:** `var(--font-mono)` — 9 occurrence(s); chrome.css:360, chrome.css:467, chrome.css:577, …
- **Typography scale and roles — font-family:** `var(--font-poster)` — 13 occurrence(s); chrome.css:537, chrome.css:570, marquee.css:35, …
- **Typography scale and roles — font-family:** `var(--font-sans)` — 5 occurrence(s); chrome.css:54, chrome.css:188, motion.css:144, …
- **Typography scale and roles — font-size:** `.43rem` — 1 occurrence(s); reconstruction.css:168
- **Typography scale and roles — font-size:** `.46rem` — 1 occurrence(s); reconstruction.css:171
- **Typography scale and roles — font-size:** `.48rem` — 2 occurrence(s); reconstruction.css:170, sections.css:1317
- **Typography scale and roles — font-size:** `.52rem` — 1 occurrence(s); reconstruction.css:162
- **Typography scale and roles — font-size:** `.55rem` — 3 occurrence(s); reconstruction.css:35, reconstruction.css:36, reconstruction.css:176
- **Typography scale and roles — font-size:** `.58rem` — 5 occurrence(s); reconstruction.css:70, reconstruction.css:91, reconstruction.css:134, …
- **Typography scale and roles — font-size:** `.5rem` — 1 occurrence(s); reconstruction.css:51
- **Typography scale and roles — font-size:** `.62rem` — 2 occurrence(s); reconstruction.css:97, reconstruction.css:137
- **Typography scale and roles — font-size:** `.65rem` — 2 occurrence(s); reconstruction.css:103, reconstruction.css:115
- **Typography scale and roles — font-size:** `.67rem` — 1 occurrence(s); reconstruction.css:32
- **Typography scale and roles — font-size:** `.72rem` — 1 occurrence(s); reconstruction.css:78
- **Typography scale and roles — font-size:** `.7rem` — 1 occurrence(s); reconstruction.css:133
- **Typography scale and roles — font-size:** `.84rem` — 1 occurrence(s); reconstruction.css:113
- **Typography scale and roles — font-size:** `.86rem` — 1 occurrence(s); reconstruction.css:132
- **Typography scale and roles — font-size:** `.95rem` — 1 occurrence(s); reconstruction.css:38
- **Typography scale and roles — font-size:** `.9rem` — 2 occurrence(s); reconstruction.css:107, reconstruction.css:118
- **Typography scale and roles — font-size:** `0.29rem` — 1 occurrence(s); sections.css:1292
- **Typography scale and roles — font-size:** `0.34rem` — 1 occurrence(s); sections.css:1290
- **Typography scale and roles — font-size:** `0.52rem` — 1 occurrence(s); chrome.css:577
- **Typography scale and roles — font-size:** `0.55rem` — 1 occurrence(s); sections.css:924
- **Typography scale and roles — font-size:** `0.56rem` — 8 occurrence(s); chrome.css:55, chrome.css:310, sections.css:119, …
- **Typography scale and roles — font-size:** `0.58rem` — 3 occurrence(s); sections.css:91, sections.css:969, sections.css:1389
- **Typography scale and roles — font-size:** `0.5em` — 1 occurrence(s); motion.css:154
- **Typography scale and roles — font-size:** `0.62rem` — 9 occurrence(s); chrome.css:259, chrome.css:361, chrome.css:587, …
- **Typography scale and roles — font-size:** `0.63rem` — 1 occurrence(s); chrome.css:442
- **Typography scale and roles — font-size:** `0.64rem` — 2 occurrence(s); sections.css:514, sections.css:1386
- **Typography scale and roles — font-size:** `0.65rem` — 1 occurrence(s); reconstruction.css:9
- **Typography scale and roles — font-size:** `0.66rem` — 11 occurrence(s); chrome.css:578, motion-lumora.css:323, motion-lumora.css:407, …
- **Typography scale and roles — font-size:** `0.6rem` — 8 occurrence(s); catalog-covers.css:31, chrome.css:189, chrome.css:468, …
- **Typography scale and roles — font-size:** `0.72rem` — 7 occurrence(s); chrome.css:76, sections.css:280, sections.css:446, …
- **Typography scale and roles — font-size:** `0.78rem` — 6 occurrence(s); sections.css:273, sections.css:1110, vante.css:843, …
- **Typography scale and roles — font-size:** `0.7rem` — 6 occurrence(s); chrome.css:215, chrome.css:269, sections.css:506, …
- **Typography scale and roles — font-size:** `0.82rem` — 5 occurrence(s); sections.css:1014, sections.css:1062, sections.css:1068, …
- **Typography scale and roles — font-size:** `0.84rem` — 4 occurrence(s); sections.css:982, vante.css:1619, vante.css:1733, …
- **Typography scale and roles — font-size:** `0.85rem` — 6 occurrence(s); chrome.css:496, sections.css:554, sections.css:811, …
- **Typography scale and roles — font-size:** `0.86rem` — 1 occurrence(s); sections.css:100
- **Typography scale and roles — font-size:** `0.875rem` — 1 occurrence(s); motion-lumora.css:381
- **Typography scale and roles — font-size:** `0.8rem` — 5 occurrence(s); chrome.css:423, chrome.css:571, sections.css:1363, …
- **Typography scale and roles — font-size:** `0.95rem` — 3 occurrence(s); tokens.css:176, vante.css:1404, vante.css:2324
- **Typography scale and roles — font-size:** `0.98rem` — 1 occurrence(s); sections.css:976
- **Typography scale and roles — font-size:** `0.9rem` — 4 occurrence(s); chrome.css:375, sections.css:376, vante.css:1184, …
- **Typography scale and roles — font-size:** `1.08rem` — 1 occurrence(s); chrome.css:538
- **Typography scale and roles — font-size:** `1.15rem` — 2 occurrence(s); sections.css:886, sections.css:963
- **Typography scale and roles — font-size:** `1.25rem` — 1 occurrence(s); sections.css:1384
- **Typography scale and roles — font-size:** `1.2rem` — 2 occurrence(s); reconstruction.css:5, vante.css:1317
- **Typography scale and roles — font-size:** `10.5px` — 1 occurrence(s); vante.css:1947
- **Typography scale and roles — font-size:** `11.5px` — 2 occurrence(s); vante.css:415, vante.css:750
- **Typography scale and roles — font-size:** `11px` — 1 occurrence(s); vante.css:695
- **Typography scale and roles — font-size:** `12.5px` — 2 occurrence(s); vante.css:234, vante.css:319
- **Typography scale and roles — font-size:** `12px` — 2 occurrence(s); vante.css:678, vante.css:898
- **Typography scale and roles — font-size:** `16px` — 2 occurrence(s); tokens.css:66, vante.css:672
- **Typography scale and roles — font-size:** `1rem` — 2 occurrence(s); vante.css:623, vante.css:1886
- **Typography scale and roles — font-size:** `9.5px` — 1 occurrence(s); vante.css:497
- **Typography scale and roles — font-size:** `clamp(0.48rem, 0.8vw, 0.62rem)` — 1 occurrence(s); sections.css:1244
- **Typography scale and roles — font-size:** `clamp(0.65rem, 1vw, 0.9rem)` — 1 occurrence(s); sections.css:1291
- **Typography scale and roles — font-size:** `clamp(0.95rem, 1.5vw, 1.05rem)` — 1 occurrence(s); sections.css:900
- **Typography scale and roles — font-size:** `clamp(0.95rem, 2vw, 1.15rem)` — 1 occurrence(s); sections.css:211
- **Typography scale and roles — font-size:** `clamp(0.98rem, 1.8vw, 1.12rem)` — 1 occurrence(s); sections.css:265
- **Typography scale and roles — font-size:** `clamp(1.02rem, 1.6vw, 1.2rem)` — 1 occurrence(s); tokens.css:157
- **Typography scale and roles — font-size:** `clamp(1.05rem, 1.9vw, 1.25rem)` — 1 occurrence(s); sections.css:906
- **Typography scale and roles — font-size:** `clamp(1.08rem, 2.2vw, 1.3rem)` — 1 occurrence(s); chrome.css:43
- **Typography scale and roles — font-size:** `clamp(1.2rem, 2.4vw, 1.6rem)` — 1 occurrence(s); sections.css:547
- **Typography scale and roles — font-size:** `clamp(1.2rem, 6vw, 1.8rem)` — 1 occurrence(s); reconstruction.css:178
- **Typography scale and roles — font-size:** `clamp(1.35rem, 3vw, 1.9rem)` — 1 occurrence(s); sections.css:1008
- **Typography scale and roles — font-size:** `clamp(1.35rem, 3vw, 2.75rem)` — 1 occurrence(s); reconstruction.css:98
- **Typography scale and roles — font-size:** `clamp(1.3rem, 2.5vw, 1.85rem)` — 1 occurrence(s); sections.css:1358
- **Typography scale and roles — font-size:** `clamp(1.45rem, 2vw, 1.85rem)` — 1 occurrence(s); vante.css:1690
- **Typography scale and roles — font-size:** `clamp(1.4rem, 2.5vw, 2.2rem)` — 1 occurrence(s); sections.css:612
- **Typography scale and roles — font-size:** `clamp(1.4rem, 2.5vw, 2.5rem)` — 1 occurrence(s); reconstruction.css:112
- **Typography scale and roles — font-size:** `clamp(1.4rem, 2.8vw, 1.85rem)` — 1 occurrence(s); sections.css:441
- **Typography scale and roles — font-size:** `clamp(1.5rem, 2.4vw, 2.2rem)` — 1 occurrence(s); vante.css:1587
- **Typography scale and roles — font-size:** `clamp(1.5rem, 3vw, 2.8rem)` — 1 occurrence(s); reconstruction.css:126
- **Typography scale and roles — font-size:** `clamp(1.5rem, 4.2vw, 3.1rem)` — 1 occurrence(s); marquee.css:38
- **Typography scale and roles — font-size:** `clamp(1.6rem, 3.4vw, 2.3rem)` — 1 occurrence(s); sections.css:415
- **Typography scale and roles — font-size:** `clamp(1.7rem, 3.4vw, 2.3rem)` — 1 occurrence(s); chrome.css:407
- **Typography scale and roles — font-size:** `clamp(1.8rem, 3vw, 3rem)` — 2 occurrence(s); reconstruction.css:63, reconstruction.css:138
- **Typography scale and roles — font-size:** `clamp(1.9rem, 7vw, 3rem)` — 1 occurrence(s); motion-lumora.css:611
- **Typography scale and roles — font-size:** `clamp(1.9rem, 8vw, 2.7rem)` — 1 occurrence(s); chrome.css:179
- **Typography scale and roles — font-size:** `clamp(16px, 1.3vw, 19px)` — 3 occurrence(s); vante.css:206, vante.css:722, vante.css:731
- **Typography scale and roles — font-size:** `clamp(1rem, 1.55vw, 1.18rem)` — 1 occurrence(s); tokens.css:169
- **Typography scale and roles — font-size:** `clamp(2.1rem, 7.4vw, 6.2rem)` — 1 occurrence(s); motion.css:146
- **Typography scale and roles — font-size:** `clamp(2.2rem, 7.8vw, 6rem)` — 1 occurrence(s); modern-pass.css:58
- **Typography scale and roles — font-size:** `clamp(2.4rem, 8.5vw, 6.5rem)` — 1 occurrence(s); tokens.css:143
- **Typography scale and roles — font-size:** `clamp(2.5rem, 6.7vw, 6.2rem)` — 1 occurrence(s); reconstruction.css:31
- **Typography scale and roles — font-size:** `clamp(2.6rem, 12vw, 9.5rem)` — 1 occurrence(s); reconstruction.css:378
- **Typography scale and roles — font-size:** `clamp(2.6rem, 9.5vw, 7rem)` — 2 occurrence(s); sections.css:395, tokens.css:251
- **Typography scale and roles — font-size:** `clamp(2.7rem, 12vw, 4.5rem)` — 1 occurrence(s); reconstruction.css:169
- **Typography scale and roles — font-size:** `clamp(2.7rem, 6.2vw, 6rem)` — 1 occurrence(s); reconstruction.css:106
- **Typography scale and roles — font-size:** `clamp(2.85rem, 8.4vw, 7.4rem)` — 1 occurrence(s); tokens.css:115
- **Typography scale and roles — font-size:** `clamp(2.8rem, 10.5vw, 9rem)` — 1 occurrence(s); modern-pass.css:52
- **Typography scale and roles — font-size:** `clamp(2.8rem, 11vw, 4.3rem)` — 1 occurrence(s); reconstruction.css:172
- **Typography scale and roles — font-size:** `clamp(2.8rem, 8.5vw, 8rem)` — 1 occurrence(s); reconstruction.css:77
- **Typography scale and roles — font-size:** `clamp(2rem, 3.2vw, 2.9rem)` — 1 occurrence(s); vante.css:2214
- **Typography scale and roles — font-size:** `clamp(2rem, 4.6vw, 3.5rem)` — 1 occurrence(s); tokens.css:149
- **Typography scale and roles — font-size:** `clamp(2rem, 5.4vw, 5.8rem)` — 1 occurrence(s); sections.css:1259
- **Typography scale and roles — font-size:** `clamp(2rem, 5vw, 4.2rem)` — 1 occurrence(s); vante.css:560
- **Typography scale and roles — font-size:** `clamp(3.1rem, 11.5vw, 10rem)` — 1 occurrence(s); reconstruction.css:12
- **Typography scale and roles — font-size:** `clamp(3.2rem, 11vw, 9.5rem)` — 1 occurrence(s); tokens.css:121
- **Typography scale and roles — font-size:** `clamp(3.4rem, 15.5vw, 13.5rem)` — 1 occurrence(s); tokens.css:139
- **Typography scale and roles — font-size:** `clamp(3.4rem, 17vw, 4.35rem)` — 1 occurrence(s); reconstruction.css:163
- **Typography scale and roles — font-size:** `clamp(3.4rem, 6vw, 6rem)` — 1 occurrence(s); reconstruction.css:90
- **Typography scale and roles — font-size:** `clamp(3.6rem, 16vw, 6rem)` — 1 occurrence(s); reconstruction.css:192
- **Typography scale and roles — font-size:** `clamp(3.7rem, 14vw, 5.3rem)` — 1 occurrence(s); reconstruction.css:183
- **Typography scale and roles — font-size:** `clamp(3rem, 12vw, 5rem)` — 1 occurrence(s); reconstruction.css:175
- **Typography scale and roles — font-size:** `clamp(3rem, 13.5vw, 11.5rem)` — 1 occurrence(s); modern-pass.css:57
- **Typography scale and roles — font-size:** `clamp(4.4rem, 14.5vw, 13.5rem)` — 1 occurrence(s); modern-pass.css:49
- **Typography scale and roles — font-size:** `clamp(40px, 6.7vw, 130px)` — 1 occurrence(s); vante.css:53
- **Typography scale and roles — font-size:** `clamp(4rem, 12vw, 11.5rem)` — 1 occurrence(s); reconstruction.css:131
- **Typography scale and roles — font-size:** `clamp(5.2rem, 16.5vw, 15.5rem)` — 1 occurrence(s); reconstruction.css:20
- **Typography scale and roles — font-size:** `clamp(9px, 0.74vw, 13px)` — 1 occurrence(s); vante.css:91
- **Typography scale and roles — font-weight:** `100 1000` — 2 occurrence(s); fonts-poster.css:7, fonts-poster.css:16
- **Typography scale and roles — font-weight:** `400` — 20 occurrence(s); chrome.css:50, modern-pass.css:40, reconstruction.css:63, …
- **Typography scale and roles — font-weight:** `500` — 35 occurrence(s); chrome.css:77, chrome.css:578, chrome.css:587, …
- **Typography scale and roles — font-weight:** `600` — 16 occurrence(s); chrome.css:56, chrome.css:190, chrome.css:216, …
- **Typography scale and roles — font-weight:** `800` — 1 occurrence(s); motion.css:145
- **Typography scale and roles — font-weight:** `900` — 13 occurrence(s); chrome.css:539, chrome.css:572, marquee.css:36, …
- **Typography scale and roles — letter-spacing:** `-.025em` — 2 occurrence(s); reconstruction.css:98, reconstruction.css:131
- **Typography scale and roles — letter-spacing:** `-.035em` — 2 occurrence(s); reconstruction.css:31, reconstruction.css:90
- **Typography scale and roles — letter-spacing:** `-.04em` — 2 occurrence(s); reconstruction.css:63, reconstruction.css:106
- **Typography scale and roles — letter-spacing:** `-0.005em` — 6 occurrence(s); modern-pass.css:58, sections.css:397, tokens.css:135, …
- **Typography scale and roles — letter-spacing:** `-0.015em` — 5 occurrence(s); chrome.css:541, modern-pass.css:46, tokens.css:151, …
- **Typography scale and roles — letter-spacing:** `-0.01em` — 5 occurrence(s); modern-pass.css:53, reconstruction.css:5, sections.css:267, …
- **Typography scale and roles — letter-spacing:** `-0.022em` — 1 occurrence(s); tokens.css:117
- **Typography scale and roles — letter-spacing:** `-0.025em` — 2 occurrence(s); reconstruction.css:12, vante.css:908
- **Typography scale and roles — letter-spacing:** `-0.02em` — 7 occurrence(s); reconstruction.css:380, vante.css:208, vante.css:625, …
- **Typography scale and roles — letter-spacing:** `-0.03em` — 2 occurrence(s); motion.css:148, vante.css:1692
- **Typography scale and roles — letter-spacing:** `-0.045em` — 1 occurrence(s); vante.css:770
- **Typography scale and roles — letter-spacing:** `-0.04em` — 3 occurrence(s); reconstruction.css:20, vante.css:562, vante.css:2216
- **Typography scale and roles — letter-spacing:** `-0.055em` — 1 occurrence(s); vante.css:55
- **Typography scale and roles — letter-spacing:** `.08em` — 1 occurrence(s); reconstruction.css:171
- **Typography scale and roles — letter-spacing:** `.12em` — 3 occurrence(s); reconstruction.css:51, reconstruction.css:70, reconstruction.css:97
- **Typography scale and roles — letter-spacing:** `.13em` — 2 occurrence(s); reconstruction.css:32, reconstruction.css:143
- **Typography scale and roles — letter-spacing:** `.14em` — 3 occurrence(s); reconstruction.css:91, reconstruction.css:133, reconstruction.css:137
- **Typography scale and roles — letter-spacing:** `.15em` — 1 occurrence(s); reconstruction.css:35
- **Typography scale and roles — letter-spacing:** `.16em` — 2 occurrence(s); reconstruction.css:134, sections.css:869
- **Typography scale and roles — letter-spacing:** `.1em` — 2 occurrence(s); reconstruction.css:162, sections.css:1318
- **Typography scale and roles — letter-spacing:** `0` — 5 occurrence(s); sections.css:213, vante.css:844, vante.css:857, …
- **Typography scale and roles — letter-spacing:** `0.005em` — 1 occurrence(s); chrome.css:44
- **Typography scale and roles — letter-spacing:** `0.02em` — 3 occurrence(s); chrome.css:578, sections.css:282, tokens.css:278
- **Typography scale and roles — letter-spacing:** `0.03em` — 1 occurrence(s); vante.css:94
- **Typography scale and roles — letter-spacing:** `0.04em` — 5 occurrence(s); sections.css:448, sections.css:820, sections.css:1292, …
- **Typography scale and roles — letter-spacing:** `0.05em` — 2 occurrence(s); vante.css:291, vante.css:474
- **Typography scale and roles — letter-spacing:** `0.06em` — 5 occurrence(s); chrome.css:443, vante.css:332, vante.css:371, …
- **Typography scale and roles — letter-spacing:** `0.08em` — 6 occurrence(s); catalog-covers.css:32, sections.css:1290, vante.css:577, …
- **Typography scale and roles — letter-spacing:** `0.12em` — 3 occurrence(s); chrome.css:577, sections.css:464, sections.css:1140
- **Typography scale and roles — letter-spacing:** `0.14em` — 9 occurrence(s); chrome.css:217, chrome.css:271, motion-lumora.css:324, …
- **Typography scale and roles — letter-spacing:** `0.15em` — 2 occurrence(s); chrome.css:312, sections.css:350
- **Typography scale and roles — letter-spacing:** `0.16em` — 8 occurrence(s); chrome.css:78, chrome.css:260, chrome.css:469, …
- **Typography scale and roles — letter-spacing:** `0.17em` — 1 occurrence(s); reconstruction.css:9
- **Typography scale and roles — letter-spacing:** `0.18em` — 4 occurrence(s); chrome.css:362, chrome.css:587, reconstruction.css:356, …
- **Typography scale and roles — letter-spacing:** `0.1em` — 9 occurrence(s); sections.css:253, sections.css:302, sections.css:508, …
- **Typography scale and roles — letter-spacing:** `0.22em` — 2 occurrence(s); sections.css:92, tokens.css:184
- **Typography scale and roles — letter-spacing:** `0.24em` — 2 occurrence(s); chrome.css:191, tokens.css:195
- **Typography scale and roles — letter-spacing:** `0.28em` — 2 occurrence(s); chrome.css:57, sections.css:120
- **Typography scale and roles — letter-spacing:** `0.2em` — 5 occurrence(s); sections.css:204, sections.css:424, sections.css:892, …
- **Typography scale and roles — letter-spacing:** `inherit` — 1 occurrence(s); vante.css:346
- **Typography scale and roles — line-height:** `.8` — 1 occurrence(s); reconstruction.css:131
- **Typography scale and roles — line-height:** `.82` — 2 occurrence(s); reconstruction.css:90, reconstruction.css:163
- **Typography scale and roles — line-height:** `.83` — 1 occurrence(s); reconstruction.css:77
- **Typography scale and roles — line-height:** `.92` — 1 occurrence(s); reconstruction.css:106
- **Typography scale and roles — line-height:** `.95` — 2 occurrence(s); reconstruction.css:31, reconstruction.css:63
- **Typography scale and roles — line-height:** `0.82` — 2 occurrence(s); reconstruction.css:20, tokens.css:134
- **Typography scale and roles — line-height:** `0.84` — 4 occurrence(s); reconstruction.css:379, sections.css:396, sections.css:1261, …
- **Typography scale and roles — line-height:** `0.88` — 2 occurrence(s); sections.css:1291, tokens.css:122
- **Typography scale and roles — line-height:** `0.9` — 1 occurrence(s); motion-lumora.css:612
- **Typography scale and roles — line-height:** `0.94` — 1 occurrence(s); tokens.css:116
- **Typography scale and roles — line-height:** `0.96` — 1 occurrence(s); vante.css:772
- **Typography scale and roles — line-height:** `0.98` — 1 occurrence(s); vante.css:2217
- **Typography scale and roles — line-height:** `1` — 10 occurrence(s); chrome.css:180, chrome.css:376, chrome.css:408, …
- **Typography scale and roles — line-height:** `1.02` — 4 occurrence(s); reconstruction.css:138, tokens.css:150, vante.css:563, …
- **Typography scale and roles — line-height:** `1.08` — 1 occurrence(s); reconstruction.css:112
- **Typography scale and roles — line-height:** `1.1` — 1 occurrence(s); reconstruction.css:98
- **Typography scale and roles — line-height:** `1.15` — 3 occurrence(s); sections.css:1384, vante.css:1320, vante.css:1889
- **Typography scale and roles — line-height:** `1.2` — 2 occurrence(s); sections.css:548, vante.css:198
- **Typography scale and roles — line-height:** `1.28` — 1 occurrence(s); sections.css:268
- **Typography scale and roles — line-height:** `1.3` — 2 occurrence(s); tokens.css:158, vante.css:93
- **Typography scale and roles — line-height:** `1.35` — 2 occurrence(s); sections.css:1358, vante.css:320
- **Typography scale and roles — line-height:** `1.4` — 3 occurrence(s); sections.css:934, vante.css:1194, vante.css:2039
- **Typography scale and roles — line-height:** `1.42` — 1 occurrence(s); vante.css:2332
- **Typography scale and roles — line-height:** `1.45` — 1 occurrence(s); vante.css:2225
- **Typography scale and roles — line-height:** `1.5` — 2 occurrence(s); sections.css:1245, sections.css:1386
- **Typography scale and roles — line-height:** `1.55` — 2 occurrence(s); reconstruction.css:78, sections.css:274
- **Typography scale and roles — line-height:** `1.6` — 3 occurrence(s); reconstruction.css:103, sections.css:563, tokens.css:68
- **Typography scale and roles — line-height:** `1.65` — 2 occurrence(s); sections.css:1015, tokens.css:170
- **Typography scale and roles — line-height:** `1.68` — 2 occurrence(s); sections.css:1063, sections.css:1069
- **Typography scale and roles — line-height:** `1.7` — 4 occurrence(s); reconstruction.css:113, reconstruction.css:132, sections.css:457, …
- **Typography scale and roles — line-height:** `1.72` — 1 occurrence(s); sections.css:983
- **Typography scale and roles — line-height:** `1.75` — 3 occurrence(s); reconstruction.css:107, reconstruction.css:118, tokens.css:177
- **Typography scale and roles — line-height:** `1.8` — 1 occurrence(s); sections.css:901
- **Typography scale and roles — text-transform:** `none` — 9 occurrence(s); sections.css:214, vante.css:725, vante.css:734, …
- **Typography scale and roles — text-transform:** `uppercase` — 70 occurrence(s); catalog-covers.css:33, chrome.css:58, chrome.css:79, …

### Interactive states

Interactive pseudo-state selector counts: `:active (vante.css)` 4; `:disabled (sections.css)` 1; `:disabled (vante.css)` 4; `:focus (tokens.css)` 1; `:focus-visible (animation.css)` 12; `:focus-visible (chrome.css)` 4; `:focus-visible (modern-pass.css)` 3; `:focus-visible (motion.css)` 5; `:focus-visible (reconstruction.css)` 11; `:focus-visible (tokens.css)` 1; `:focus-visible (vante.css)` 19; `:focus-within (animation.css)` 1; `:focus-within (motion.css)` 2; `:focus-within (sections.css)` 1; `:hover (animation.css)` 25; `:hover (chrome.css)` 14; `:hover (marquee.css)` 1; `:hover (modern-pass.css)` 3; `:hover (motion-lumora.css)` 2; `:hover (motion.css)` 23; `:hover (reconstruction.css)` 17; `:hover (sections.css)` 15; `:hover (vante.css)` 48.

### Reduced-motion declarations

Stylesheets with an explicit reduced-motion media block: `animation.css` (1), `chrome.css` (2), `marquee.css` (1), `modern-pass.css` (1), `motion-lumora.css` (1), `motion.css` (1), `reconstruction.css` (2), `sections.css` (1), `tokens.css` (1), `vante.css` (2).

### JSX inline-style bypasses

These existing `style=` prop counts are migration exceptions. Guardian rejects growth above each reviewed file ceiling; this baseline does not approve the styles as a target design pattern.

- `src/App.jsx`: 4 occurrence(s); reviewed ceiling 4.
- `src/components/Img.jsx`: 1 occurrence(s); reviewed ceiling 1.
- `src/components/Motion.jsx`: 2 occurrence(s); reviewed ceiling 2.
- `src/components/MotionKit.jsx`: 3 occurrence(s); reviewed ceiling 3.
- `src/pages/Artist.jsx`: 4 occurrence(s); reviewed ceiling 4.
- `src/pages/Catalog.jsx`: 2 occurrence(s); reviewed ceiling 2.
- `src/pages/Dashboard.jsx`: 9 occurrence(s); reviewed ceiling 9.
- `src/pages/Home.jsx`: 1 occurrence(s); reviewed ceiling 1.
- `src/pages/ReleaseDetail.jsx`: 7 occurrence(s); reviewed ceiling 7.

## Unused and duplicate candidates

Properties with no CSS var() reference: `--facade`, `--ghost`, `--plain`, `--quiet`, `--lum-spring-arrow`, `--lum-spring-badge`, `--lum-spring-card`, `--lum-spring-carousel`, `--lum-spring-hover`, `--lum-spring-loader`, `--lum-spring-loader-fade`, `--lum-spring-modal`, `--lum-spring-nav`, `--lum-spring-overlay`, `--lum-spring-partner`, `--lum-spring-reveal`, `--lum-spring-reveal-tight`, `--lum-spring-row`, `--lum-spring-social`, `--lum-spring-tile`, `--lum-spring-watermark`, `--animation-slow`, `--dur-reveal`, `--lum-delay-card`, `--lum-delay-ctas`, `--lum-delay-eyebrow`, `--lum-delay-headline`, `--lum-delay-partners`, `--lum-delay-rating`, `--lum-delay-status`, `--lum-delay-watermark`, `--lum-dur-loader`, `--lum-dur-reveal-tight`, `--lum-stagger-create`, `--lum-stagger-footer-line`, `--lum-stagger-hero-line`, `--lum-stagger-portfolio`, `--lum-stagger-services`, `--lum-stagger-stats`, `--lum-stagger-word`, `--shadow-lift`, `--lum-delay-header`, `--lum-spring-header`. This is a candidate list only; JavaScript and inline style consumers may exist.

Different property names with identical values:
- `1100ms`: `--animation-slow`, `--dur-reveal`
- `cubic-bezier(0.16, 1, 0.3, 1)`: `--animation-spring`, `--lum-curve-200-24`, `--ease-out`
- `var(--vante-ink)`: `--btn-fg`, `--btn-bg`
- `hover`: `--ghost`, `--quiet`
- `300 18`: `--lum-spring-tile`, `--lum-spring-arrow`
- `900ms`: `--lum-dur-line`, `--lum-delay-status`, `--dur-slow`
- `800ms`: `--lum-dur-reveal`, `--lum-dur-reveal-tight`, `--lum-dur-modal`
- `300ms`: `--lum-dur-carousel`, `--lum-delay-watermark`
- `120ms`: `--lum-stagger-hero-line`, `--lum-stagger-create`
- `90ms`: `--lum-stagger-portfolio`, `--lum-stagger-stats`
- `80ms`: `--lum-stagger-services`, `--lum-stagger-nav-base`
- `#0a0a0b`: `--bg`, `--ink`
- `rgba(244, 241, 234, 0.14)`: `--ink-line`, `--line`
- `#f4f1ea`: `--vante-ink`, `--bone`, `--gold`
- `#8d8b86`: `--mid`, `--bone-faint`
- `'Inter Tight', system-ui, -apple-system, sans-serif`: `--font-sans`, `--font-display`, `--font-poster`

Intentional semantic aliases include `--bg`/`--ink`, `--ink-line`/`--line`, `--bone`/`--vante-ink`/`--gold`, `--bone-faint`/`--mid`, and the font roles that currently select Inter Tight. Similar values in different motion vocabularies are not automatically interchangeable. `--shadow-lift` and some `--lum-*` values have no CSS variable references and need consumer review before deletion.

## Literal colors, surfaces, and interaction states

The source contains 277 hardcoded color occurrences across 181 distinct literal values. Many serve decorative gradients, alpha overlays, placeholder art, or the home-stage glass treatment. They are listed in `scripts/design-style-allowlist.json`; Guardian rejects unlisted values and increases in reviewed occurrence counts.

Radius and surface/elevation treatment is partly tokenized. `--radius` exists, while inner cards and surfaces use bespoke 4/5/8/10/12/16px radii and component shadows. Hover, focus, active, and disabled states are authored mainly in `vante.css`, `chrome.css`, and `sections.css`. The original ribbon interactions are in `Home.jsx` and `vante.css`.

## Motion and responsive inventory

Motion variables include the base `--ease-*` and `--dur-*`, `--animation-*`, and `--lum-*` curve, spring, duration, delay, and stagger families. Some transition values remain local to the component rule. Nine stylesheets contain keyframes; each currently has a reduced-motion block. The ribbon uses JavaScript scroll interpolation and immediately settles under reduced motion (`src/pages/Home.jsx:134-148,340-360,564-586`).

Breakpoints:
- `chrome.css:70` — min-width 1000px.
- `chrome.css:114` — min-width 620px.
- `chrome.css:130` — min-width 1000px.
- `chrome.css:399` — min-width 860px.
- `chrome.css:506` — max-width 520px.
- `chrome.css:548` — min-width 1000px.
- `modern-pass.css:48` — min-width 621px.
- `motion-lumora.css:198` — min-width 760px.
- `motion-lumora.css:494` — min-width 640px.
- `motion-lumora.css:625` — min-width 760px.
- `motion-lumora.css:634` — min-width 1100px.
- `reconstruction.css:57` — max-width 759px.
- `reconstruction.css:152` — max-width 900px.
- `reconstruction.css:160` — max-width 620px.
- `reconstruction.css:242` — min-width 900px.
- `sections.css:133` — min-width 1000px.
- `sections.css:137` — min-width 900px.
- `sections.css:142` — max-width 720px.
- `sections.css:160` — min-width 900px.
- `sections.css:236` — max-width 759px.
- `sections.css:240` — min-width 760px.
- `sections.css:293` — min-width 760px.
- `sections.css:488` — min-width 820px.
- `sections.css:578` — min-width 820px.
- `sections.css:590` — min-width 900px.
- `sections.css:736` — min-width 760px.
- `sections.css:790` — min-width 760px.
- `sections.css:804` — min-width 760px.
- `sections.css:835` — min-width 940px.
- `sections.css:920` — min-width 640px.
- `sections.css:951` — min-width 760px.
- `sections.css:1003` — min-width 760px.
- `sections.css:1041` — min-width 700px.
- `sections.css:1114` — min-width 720px.
- `sections.css:1334` — min-width 760px.
- `sections.css:1351` — min-width 900px.
- `sections.css:1395` — max-width 520px.
- `stage-backdrop.css:37` — max-width 720px.
- `tokens.css:263` — min-width 860px.
- `vante.css:543` — min-width 900px.
- `vante.css:666` — max-width 760px.
- `vante.css:1127` — min-width 640px.
- `vante.css:1133` — min-width 1020px.
- `vante.css:1229` — min-width 620px.
- `vante.css:1235` — min-width 980px.
- `vante.css:1425` — max-width 900px.
- `vante.css:1473` — min-width 1020px.
- `vante.css:1495` — min-width 1020px.
- `vante.css:1512` — min-width 1020px.
- `vante.css:1546` — min-width 1020px.
- `vante.css:1807` — min-width 1020px.
- `vante.css:1825` — min-width 820px.
- `vante.css:1848` — min-width 820px.
- `vante.css:1862` — min-width 1020px.
- `vante.css:1978` — min-width 1020px.
- `vante.css:2109` — min-width 520px.
- `vante.css:2205` — min-width 1020px.

The browser harness covers 1440, 1280, 1024, 768, 430, 390, 360, and 320px across six primary routes. Release detail and not-found are not in that route×viewport matrix. The fixed-A4 EPK is checked separately.

## Component-to-token coverage

| Route or component | Sources | Coverage and exceptions |
|---|---|---|
| Home and 3D ribbon | `Home.jsx`, `ribbonMath.js`, `vante.css`, `stage-backdrop.css` | Stage colors/type use the canonical foundation. Shape, perspective, geometry, and progress thresholds are JS design constants. Track length, WebGL setup, and dynamic link rectangles are specialized interaction geometry. |
| Catalogue | `Catalog.jsx`, `ReleaseRow.jsx`, `ReleaseArtwork.jsx`; `sections.css`, `vante.css`, `motion-lumora.css` | Shared type/color aliases and reveal/row motion. Release gradients, radii, transitions, and metadata sizes remain component-level values. |
| Release detail | `ReleaseDetail.jsx`; `sections.css`, `vante.css` | Shared color/type/layout aliases and common actions. Artwork treatment remains bespoke. |
| Artist profile and web EPK | `Artist.jsx`; `sections.css`, `chrome.css`, `vante.css` | Shared website foundation, common EPK section/card styles; portrait and plate treatments are component-specific. |
| Press and media | `Press.jsx`, `Media.jsx`; `sections.css`, `vante.css`, `reconstruction.css` | Shared page/chrome aliases. Press data is empty, so populated press cards are unverified. Editorial and media decoration has reviewed literals. |
| Dashboard | `Dashboard.jsx`, `ArtistDashboard.jsx`, `dashboard.js`; `sections.css`, `vante.css` | Shared foundation. Local draft UI retains inline styles. Readiness rows now style both actual `strong/span` and legacy `dt/dd` markup. |
| Header, footer, buttons, badges, mobile menu | `Layout.jsx`; `chrome.css`, `vante.css`, `tokens.css` | Base controls use semantic color, radius, type, and motion variables; Vante redefines component geometry and states. |
| Forms, notifications, dialogs | Dashboard and home-menu JSX; `sections.css`, `chrome.css`, `vante.css` | Inputs and menu use local app styles; some input rules remain inline. Notification/dialog scope is limited by current UI. |
| Standalone printable EPK | `public/downloads/blazehenshaw-epk.html`, `scripts/build-epk.mjs` | Intentional exception: isolated palette, embedded fonts/images, fixed A4 pages, and print rules matching the supplied brand template. |

## Conflicts, duplicates, and documented exceptions

`tokens.css` now owns the canonical website foundation. Before migration, palette values were redefined in `reconstruction.css` and `vante.css`; type families were redefined in `modern-pass.css` and `vante.css`. Import order selected the final values. The migration moved those effective values without changing the baseline appearance. `vante.css` remains global because it explicitly declares a unified home and inner-page system.

Remaining cascade hotspots are component selectors shared across layers, including `.hdr`, `.wordmark`, `.page-head__title`, `.section`, `.btn`, `.filters__btn`, `.playable-art`, `.release-visual`, and editorial cards. Those selector families need component-by-component screenshot validation before consolidation. `reconstruction.css` also contains the home editorial composition and its appended polish rules.

The active Vante accent alias `--gold` resolves to warm white. Older warm-gold color literals remain in legacy artwork gradients and are reviewed exceptions. Dashboard inline layout/input styles and JS-managed ribbon geometry are explicit style bypass exceptions. The standalone EPK is intentionally independent.

## Next phase

Remove remaining Dashboard inline styles through scoped classes, migrate repeatable literal surface colors into semantic tokens, and consolidate overlapping shared selectors with visual regression checks. Extend the responsive/ribbon matrix to release detail and not-found. Do not start production authentication, audience persistence, Spotify synchronization, or production dashboard integration until artist identity and source prerequisites are resolved.
