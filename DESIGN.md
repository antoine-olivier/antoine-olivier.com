# DESIGN.md — antoine-olivier.com (v9 · Circular bell-jar table)

- **Regime**: Showcase / Experience. Desktop (> 860 px): top-down 3D walnut-and-brass turntable with 6 glass bell jars (Three.js, loaded after first paint). Mobile (<= 860 px): thumb dial with static WebP jars, zero 3D.
- **Palette**: midnight navy `#0e1428`, panels `rgba(16, 22, 42, 0.92)`, brass hairlines `#c8a25a` (`rgba(200, 162, 90, 0.36)` at rest), ivory ink `#f5efe3`, muted slate `#aeb7cb`.
- **Fonts (2 self-hosted families)**: `Source Serif 4` (`fonts/sserif-400.ttf`, `sserif-600.ttf`) for the wordmark and headings; `Hanken Grotesk` (`assets/fonts/HankenGrotesk-VF.woff2`) for UI and prose.
- **Disclosure in 3 levels**: (1) bottom bar, desktop: one sentence on top, project pills wrapping underneath (never side by side with the sentence); (2) single-project proof card in a native `<dialog>`; (3) links to repositories, Zenodo DOIs and pull requests.
- **Accessibility**: a visually hidden `h1` on desktop; the jar rail keeps its buttons across selections (focus stays) and exposes `aria-pressed`; the rail scrolls sideways below ~1000 px instead of overflowing.
- **Motion**: `prefers-reduced-motion: reduce` disables transitions and 3D easing.
- **Share and search**: canonical, Open Graph and Twitter tags, `assets/og-image.png` (1200 × 630), `robots.txt`, `sitemap.xml`, `404.html`, `favicon.ico`.
