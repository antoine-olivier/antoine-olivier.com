# Source code of antoine-olivier.com

This is the source of my personal website. Each research result is shown as an object under a glass dome that you can turn. A plain text view is always available.

## What this is

The site is a single page with a 3D scene. Each dome stands for one research result. It runs in the browser with Three.js, a library for 3D graphics. The files are plain HTML, CSS and JavaScript.

On small screens or with data saving on, the site shows a light view instead. The light view is plain text and images. A button named "Plain view" switches to it at any time.

## What it found

Nothing here is a measured result. The site is a presentation of other work, not a study. GitHub Pages serves it from the `main` branch under the domain antoine-olivier.com.

The numbers it shows are typed by hand into `results.js` and `safety-lab.js`. They are not read from the research repositories. When a result changes, those files need an update by hand.

## Method, limits and how to re-run

### Files

- `index.html`, `style.css`: page and styles.
- `scene.js`, `specimens.js`: the 3D scene and its objects.
- `mobile-diorama.js`: the light view for small screens.
- `results.js`, `safety-lab.js`: the text and numbers of each result.
- `vendor/three`: the Three.js library, MIT licence.
- `fonts/`, `assets/fonts`, `assets/hdr`, `assets/tex`: fonts, lighting maps and textures.
- `antoine-olivier-cv.pdf`: the CV.

### Run it locally

From the repository root:

```
python -m http.server 8000
```

Then open `http://localhost:8000`.

### Modes

- The 3D view is the default on wide screens.
- The light view applies below 900 px of width, with data saving on, or with `?lite` in the address.
- `?3d` forces the 3D view.
- Without JavaScript, a `noscript` fallback shows the text.

### Limits

The 3D view needs WebGL. Without it, use the plain view.

### Hosting

GitHub Pages serves the `main` branch. A `CNAME` file sets the domain `antoine-olivier.com`, and HTTPS is forced.

### Third-party parts

Three.js is under the MIT licence. Source Serif 4 and JetBrains Mono are under the SIL Open Font Licence.

### AI assistance

AI agents wrote the code of this site under the author's direction. The author is responsible for it.

## License

The source code is under the MIT license ([`LICENSE`](LICENSE)). Written text, images, fonts and lighting files are not covered by that license.
