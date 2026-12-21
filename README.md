# Source code of antoine-olivier.com

This repository holds the static source of [antoine-olivier.com](https://antoine-olivier.com), a bilingual personal showcase for independent AI safety and formal-verification research. On wide screens, six curated research groups appear under interactive 3D glass bell jars; on mobile screens, a lightweight thumb-dial uses static WebP images with zero 3D overhead. Every project opens a single proof card linking directly to its primary repository, Zenodo Concept DOI, or upstream pull request.

## Repository files

- `index.html`, `style.css`: page layout, single-line header, proof dialog, and responsive breakpoints.
- `app.js`: unified controller for language switching (`EN / FR`), bell-jar selection, mobile thumb dial, and proof cards.
- `data/catalog.js`: bilingual (`en` and `fr`) structured catalog for the six bell jars, metrics, defined terms, and limits.
- `scene.js`, `specimens.js`: Three.js overhead circular walnut-and-brass turntable and six procedural 3D specimens.
- `antoine-olivier-cv.pdf`, `antoine-olivier-cv-fr.pdf`: compiled 2-page public Typst CVs (EN and FR, `Source Serif 4` + `Hanken Grotesk` + `Cascadia Mono`, `P03 >= 9.0 pt`, linked dynamically to the `EN / FR` toggle).
- `assets/specimens/*.webp`, `assets/hdr/`, `assets/tex/`, `assets/fonts/`, `fonts/`: local WebP visuals, environment map, wood textures, and self-hosted fonts.
- `vendor/three/`: vendored Three.js library (MIT license).

## Run locally

From the repository root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. Use `?lang=fr` or `?lang=en` to set language directly, and `?static` to disable 3D motion.

## Hosting, privacy, and disclosures

- **Hosting:** Served via GitHub Pages from the `main` branch (`CNAME` sets `antoine-olivier.com`, HTTPS enforced).
- **Privacy:** Zero cookies, zero analytics, and zero external font or CDN requests.
- **AI assistance:** AI coding agents wrote the site implementation under the author's direction; the author owns all content and verification checks.

## License

Source code is licensed under the MIT License ([`LICENSE`](LICENSE)). Written text, photographs, fonts, and lighting assets are excluded from that license.
