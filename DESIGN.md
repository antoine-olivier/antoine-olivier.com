# DESIGN.md — antoine-olivier.com (v9 · Circular bell-jar table, right panel)

- **Regime**: Showcase / Experience. Desktop (> 860 px, tuned for 16:9: 1920×1080, 1366×768, 1440×810): top-down 3D walnut-and-brass turntable with 6 glass bell jars (Three.js, loaded after first paint), framed in the space left of a fixed right panel. Mobile (<= 860 px): thumb dial with static WebP jars, zero 3D.
- **Palette**: midnight navy `#0e1428`, panels `rgba(16, 22, 42, 0.92)`, brass hairlines `#c8a25a` (`rgba(200, 162, 90, 0.36)` at rest), ivory ink `#f5efe3`, muted slate `#aeb7cb`.
- **Fonts (2 self-hosted families)**: `Source Serif 4` (`fonts/sserif-400.ttf`, `sserif-600.ttf`) for the wordmark and headings; `Hanken Grotesk` (`assets/fonts/HankenGrotesk-VF.woff2`) for UI and prose.
- **Disclosure in 3 levels**: (1) right panel, desktop (`clamp(300px, 25vw, 480px)`, text `clamp(15px, calc(0.85vw + 2px), 19px)`): one plain sentence, then the numbered index 01–06 of the jars, then the active jar's sentence and one project per row, then a footer (registry line, check date, legal notice in a `<dialog>`); on mobile the same content sits under the jar image, above the dial; (2) single-project proof card in a native `<dialog>`; (3) links to repositories, Zenodo DOIs and pull requests.
- **Camera**: `setViewOffset` centers the table in the space left of the panel; the camera backs off when that space is narrow. The panel never covers the table.
- **Accessibility**: a visually hidden `h1` on desktop; the jar index keeps its buttons across selections (focus stays) and exposes `aria-pressed`; one `<main>` per view; UI text >= 13 px; axe-core 4.13 = 0 violation (EN and FR, 390×844 to 1920×1080).
- **No-JavaScript baseline**: `index.html` ships the 6 jar titles and sentences inside `#jar-rail`; `app.js` replaces them with the interactive index.
- **Motion**: `prefers-reduced-motion: reduce` disables transitions and 3D easing.
- **Share and search**: canonical, Open Graph and Twitter tags, `assets/og-image.png` (1200 × 630), `robots.txt`, `sitemap.xml`, `404.html`, `favicon.ico`.
