# DESIGN.md — antoine-olivier.com (v7 · Direction A: Galerie de Spécimens)

- **Regime**: B — Showcase / Experience (`Experience`), **comp-led** (locked from `comp_a_galerie_1796769891060.jpg`, approved by Antoine on 2026-12-08)
- **Visual Posture**: **Drenched Museum Gallery** — deep architectural midnight navy `#0B101D`, matte obsidian specimen cards `#111827` / `#131B2E`, fine warm brushed-brass hairlines `#C8A25A` (`rgba(200, 162, 90, 0.34)` resting, `#C8A25A` hover/active), crisp ivory ink `#F5F3EE`, muted slate `#9AA6BA`.
- **Fonts (<= 2 self-hosted families)**:
  - Display wordmark & specimen headings: `Source Serif 4` (`fonts/sserif-400.ttf`, `sserif-600.ttf`, `sserif-700.ttf`)
  - UI controls, L1/L2 prose & tabular badges: `Hanken Grotesk` (`assets/fonts/HankenGrotesk-VF.woff2`)
  - Note: Zero 3rd font family needed — `Hanken Grotesk` with `font-variant-numeric: tabular-nums` handles all badges and numbers cleanly.
- **Anti-Text-Bloat Rule**:
  - **Above the fold**: single-line header (`Antoine Olivier`, 5 domain filter pills, compact utility links + `EN / FR`) + 4-column specimen gallery grid.
  - **Zero paragraphs visible before click**: each specimen card displays ONLY (1) bespoke studio-lit sculptural object plate on dark pedestal, (2) short 2–4 word title, (3) one brass-bordered key proof badge.
  - **Progressive Disclosure on Click**: native `<dialog>` reveals L1 (1-sentence plain summary) → L2 (measured numbers, plain definitions, scope & limits) → L3 (GitHub, Zenodo DOI, PRs, reference tables).
- **Motion**: Zero load animation; subtle border/elevation hover from user gesture only; `prefers-reduced-motion: reduce` disables all transitions.
