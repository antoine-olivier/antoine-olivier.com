// Unified controller for Concept 2:
// - Desktop (> 860px, tuned for 16:9): 3/4 Overhead Circular 3D Walnut & Brass Turntable with 6 concrete bell jars + right side panel.
// - Mobile (<= 860px): Bespoke Horological Thumb-Dial (0 Three.js overhead, crisp WebP bell jars + curved bottom dial).
// - Click any project pill: Calm single-project proof card (1 project at a time, Previous/Next navigation).

import { UI, JARS } from './data/catalog.js';

const params = new URLSearchParams(location.search);
let lang = (() => {
  const q = params.get('lang');
  if (q === 'fr' || q === 'en') return q;
  try {
    const saved = localStorage.getItem('ao_lang');
    if (saved === 'fr' || saved === 'en') return saved;
  } catch { /* ignore */ }
  return 'en';
})();

let activeJarIdx = 0;
let openProjIdx = 0;
let sceneApi = null;
let fallbackMode = false;

const els = {
  scene: document.getElementById('scene'),
  stageFallback: document.getElementById('stage-fallback'),
  fbImg: document.getElementById('fb-jar-img'),
  fbBadge: document.getElementById('fb-jar-badge'),
  fbTitle: document.getElementById('fb-jar-title'),
  fbPrev: document.getElementById('fb-prev'),
  fbNext: document.getElementById('fb-next'),
  fbCounter: document.getElementById('fb-counter'),
  roleText: document.getElementById('hdr-role'),
  cvLink: document.getElementById('hdr-cv'),
  langToggle: document.getElementById('lang-toggle'),
  jarRail: document.getElementById('jar-rail'),
  l1JarName: document.getElementById('l1-jar-name'),
  l1JarSentence: document.getElementById('l1-jar-sentence'),
  l1Pills: document.getElementById('l1-pills'),
  // Mobile elements
  mobShowcase: document.getElementById('mob-showcase'),
  mobImg: document.getElementById('mob-jar-img'),
  mobTag: document.getElementById('mob-jar-tag'),
  mobTitle: document.getElementById('mob-jar-title'),
  mobL1: document.getElementById('mob-jar-l1'),
  mobPills: document.getElementById('mob-pills'),
  mobDialTrack: document.getElementById('mob-dial-track'),
  // Single-project modal
  dialog: document.getElementById('proj-dialog'),
  pdJar: document.getElementById('pd-jar'),
  pdStatus: document.getElementById('pd-status'),
  pdBody: document.getElementById('pd-body'),
  pdClose: document.getElementById('pd-close'),
  pdPrev: document.getElementById('pd-prev'),
  pdNext: document.getElementById('pd-next'),
  pdCounter: document.getElementById('pd-counter'),
};

const SHORT_DIAL_LABELS = {
  'ai-safety': { en: 'Safety', fr: 'Sûreté' },
  'audits': { en: 'Audits', fr: 'Audits' },
  'astronomy': { en: 'Space', fr: 'Espace' },
  'lean-proofs': { en: 'Proofs', fr: 'Preuves' },
  'math-tables': { en: 'Tables', fr: 'Tables' },
  'software-tools': { en: 'Tools', fr: 'Outils' },
};

function esc(s) {
  return String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function selectJar(idx, from3d = false) {
  activeJarIdx = ((idx % JARS.length) + JARS.length) % JARS.length;
  renderActiveJar();
  if (!from3d && sceneApi) sceneApi.focusJar(activeJarIdx);
}

function renderStaticText() {
  document.documentElement.lang = lang;
  document.title = lang === 'fr' ? 'Antoine Olivier · Chercheur indépendant' : 'Antoine Olivier · Independent Researcher';
  els.roleText.textContent = lang === 'fr' ? 'Chercheur indépendant' : 'Independent Researcher';
  if (els.cvLink) {
    els.cvLink.setAttribute('href', lang === 'fr' ? 'antoine-olivier-cv-fr.pdf' : 'antoine-olivier-cv.pdf');
    els.cvLink.setAttribute('hreflang', lang);
  }
  const intro = document.getElementById('panel-intro');
  if (intro) intro.textContent = UI[lang].subtitle;
  const hint = document.getElementById('panel-hint');
  if (hint) hint.textContent = fallbackMode ? UI[lang].hintFallback : UI[lang].hint;
  const mobIntro = document.getElementById('mob-intro');
  if (mobIntro) mobIntro.textContent = UI[lang].subtitle;
  // Panel footer: where the full register lives, check date, legal notice
  const f = UI[lang].footer;
  const footLine = document.getElementById('foot-line');
  if (footLine) footLine.innerHTML = `${esc(f.roleLine)} <a href="https://github.com/antoine-olivier/research" rel="noopener">${esc(f.registerLink)}</a>.`;
  const footAsOf = document.getElementById('foot-asof');
  if (footAsOf) footAsOf.textContent = f.asOf;
  const footLegal = document.getElementById('foot-legal');
  if (footLegal) footLegal.textContent = f.legalBtn;
  const mobAsOf = document.getElementById('mob-asof');
  if (mobAsOf) mobAsOf.textContent = f.asOf;
  const mobLegal = document.getElementById('mob-legal');
  if (mobLegal) mobLegal.textContent = f.legalBtn;
  const legalTitle = document.getElementById('legal-title');
  if (legalTitle) legalTitle.textContent = UI[lang].legal.title;
  const legalBody = document.getElementById('legal-body');
  if (legalBody) legalBody.innerHTML = UI[lang].legal.body.map((t) => `<p>${esc(t)}</p>`).join('');
  const legalClose = document.getElementById('legal-close');
  if (legalClose) legalClose.textContent = UI[lang].dialog.close;
  const pageH1 = document.getElementById('page-h1');
  if (pageH1) pageH1.textContent = lang === 'fr' ? 'Antoine Olivier — Chercheur indépendant' : 'Antoine Olivier — Independent Researcher';
  els.pdClose.textContent = lang === 'fr' ? 'Fermer' : 'Close';
  els.pdPrev.textContent = lang === 'fr' ? '← Précédent' : '← Previous';
  els.pdNext.textContent = lang === 'fr' ? 'Suivant →' : 'Next →';
  if (els.fbPrev) els.fbPrev.textContent = lang === 'fr' ? '← Précédent' : '← Previous';
  if (els.fbNext) els.fbNext.textContent = lang === 'fr' ? 'Suivant →' : 'Next →';
  els.langToggle.querySelectorAll('.lang-opt').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.lang === lang);
  });
}

function renderActiveJar() {
  const jar = JARS[activeJarIdx];
  const loc = jar[lang];

  // Desktop quick-spin rail: built once per language, then only toggled in place (keeps keyboard focus)
  if (els.jarRail.dataset.lang !== lang) {
    els.jarRail.dataset.lang = lang;
    els.jarRail.innerHTML = JARS.map((j, i) => `
      <button type="button" class="rail-btn" data-idx="${i}" aria-pressed="false"><span class="idx-num" aria-hidden="true">0${i + 1}</span><span class="idx-title">${esc(j.shortTitle[lang])}</span></button>
    `).join('');
  }
  els.jarRail.querySelectorAll('.rail-btn').forEach((b, i) => {
    const on = i === activeJarIdx;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });

  // Desktop calm bottom L1 bar
  els.l1JarName.textContent = jar.badge[lang]; // the jar name is already highlighted in the index above
  els.l1JarSentence.textContent = loc.l1;
  // Desktop rows wrap on two lines: full name minus the parenthetical, never truncated
  els.l1Pills.innerHTML = loc.projects.map((p, pIdx) => `
    <button type="button" class="proj-pill" data-pidx="${pIdx}"><span>${esc(p.row || p.name.split('(')[0].trim())}</span><span aria-hidden="true">→</span></button>
  `).join('');

  // Desktop 2D fallback showcase (synced when WebGL is unavailable)
  if (els.fbImg) { els.fbImg.src = jar.image; els.fbImg.alt = loc.title; }
  if (els.fbBadge) els.fbBadge.textContent = jar.badge[lang];
  if (els.fbTitle) els.fbTitle.textContent = loc.title;
  if (els.fbCounter) els.fbCounter.textContent = `${activeJarIdx + 1} / ${JARS.length}`;

  // Mobile showcase + horological thumb dial
  els.mobImg.src = jar.image;
  els.mobImg.alt = loc.title;
  els.mobTag.textContent = jar.badge[lang];
  els.mobTitle.textContent = jar.shortTitle[lang];
  els.mobL1.textContent = loc.l1;
  els.mobPills.innerHTML = loc.projects.map((p, pIdx) => `
    <button type="button" class="proj-pill" data-pidx="${pIdx}"><span>${esc(p.row || p.name.split('(')[0].trim())}</span><span aria-hidden="true">→</span></button>
  `).join('');

  if (els.mobDialTrack.dataset.lang !== lang) {
    els.mobDialTrack.dataset.lang = lang;
    els.mobDialTrack.innerHTML = JARS.map((j, i) => `
      <button type="button" role="tab" class="dial-node" data-idx="${i}" aria-selected="false">
        <span class="dial-medallion"><img src="${esc(j.image)}" alt="" width="46" height="46"></span>
        <span class="dial-lbl">${esc(SHORT_DIAL_LABELS[j.id][lang])}</span>
      </button>
    `).join('');
  }
  els.mobDialTrack.querySelectorAll('.dial-node').forEach((b, i) => {
    const on = i === activeJarIdx;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-selected', String(on));
  });

  if (els.dialog.open) renderProjectDialog();
}

function renderProjectDialog() {
  const jar = JARS[activeJarIdx];
  const loc = jar[lang];
  const proj = loc.projects[openProjIdx];
  if (!proj) return;
  const t = UI[lang].dialog;

  els.pdJar.textContent = jar.shortTitle[lang];
  els.pdStatus.textContent = proj.status;
  els.pdCounter.textContent = `${openProjIdx + 1} / ${loc.projects.length}`;
  els.pdPrev.disabled = openProjIdx === 0;
  els.pdNext.disabled = openProjIdx >= loc.projects.length - 1;

  const kpisHtml = proj.metrics.map((m) => `
    <div class="pd-kpi">
      <span class="pd-kpi-val">${esc(m.val)}</span>
      <span class="pd-kpi-lbl">${esc(m.label)}</span>
    </div>
  `).join('');

  const linksHtml = proj.links.map((lnk) => `
    <a class="pd-link" href="${esc(lnk.url)}" target="_blank" rel="noopener">${esc(lnk.label)} ↗</a>
  `).join('');

  const termsHtml = loc.terms.map((tm) => `<li><strong>${esc(tm.term)}:</strong> ${esc(tm.def)}</li>`).join('');

  els.pdBody.innerHTML = `
    <h2 id="pd-title" class="pd-title">${esc(proj.name)}</h2>
    ${proj.gloss ? `<p class="pd-gloss">${esc(t.statusLabel)} ${esc(proj.gloss)}</p>` : ''}
    <p class="pd-l1">${esc(proj.l1)}</p>
    <div class="pd-kpis">${kpisHtml}</div>
    <p class="pd-detail">${esc(proj.detail)}</p>
    <div class="pd-links">${linksHtml}</div>
    <details class="pd-more">
      <summary>${esc(t.moreLabel)}</summary>
      <ul>
        ${termsHtml}
        <li><strong>${esc(t.limitsLabel)}:</strong> ${esc(loc.limits)}</li>
      </ul>
    </details>
  `;
}

function openProject(pIdx) {
  openProjIdx = pIdx;
  renderProjectDialog();
  if (!els.dialog.open) els.dialog.showModal();
  els.pdBody.scrollTop = 0;
  updateScrollCue();
}

// Shadow above the dialog footer while more text sits below the fold
function updateScrollCue() {
  const b = els.pdBody;
  b.parentElement.classList.toggle('has-more', b.scrollTop + b.clientHeight < b.scrollHeight - 4);
}
els.pdBody.addEventListener('scroll', updateScrollCue, { passive: true });
window.addEventListener('resize', () => { if (els.dialog.open) updateScrollCue(); });

// Wire events
els.langToggle.addEventListener('click', (e) => {
  const clicked = e.target.closest('[data-lang]')?.dataset.lang;
  const next = (clicked === 'en' || clicked === 'fr') ? clicked : (lang === 'en' ? 'fr' : 'en');
  lang = next === lang ? (lang === 'en' ? 'fr' : 'en') : next;
  try { localStorage.setItem('ao_lang', lang); } catch { /* ignore */ }
  const u = new URL(location.href); u.searchParams.set('lang', lang);
  history.replaceState(null, '', u.toString());
  renderStaticText();
  renderActiveJar();
});

els.jarRail.addEventListener('click', (e) => {
  const b = e.target.closest('[data-idx]');
  if (b) selectJar(Number(b.dataset.idx));
});

els.mobDialTrack.addEventListener('click', (e) => {
  const b = e.target.closest('[data-idx]');
  if (b) selectJar(Number(b.dataset.idx));
});

[els.l1Pills, els.mobPills].forEach((box) => {
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pidx]');
    if (b) openProject(Number(b.dataset.pidx));
  });
});

const legalDialog = document.getElementById('legal-dialog');
['foot-legal', 'mob-legal'].forEach((id) => document.getElementById(id)?.addEventListener('click', () => legalDialog.showModal()));
document.getElementById('legal-close')?.addEventListener('click', () => legalDialog.close());
legalDialog?.addEventListener('click', (e) => { if (e.target === legalDialog) legalDialog.close(); });
els.pdClose.addEventListener('click', () => els.dialog.close());
els.dialog.addEventListener('click', (e) => { if (e.target === els.dialog) els.dialog.close(); });
els.pdPrev.addEventListener('click', () => { if (openProjIdx > 0) { openProjIdx--; renderProjectDialog(); } });
els.pdNext.addEventListener('click', () => {
  const max = JARS[activeJarIdx][lang].projects.length - 1;
  if (openProjIdx < max) { openProjIdx++; renderProjectDialog(); }
});
els.fbPrev?.addEventListener('click', () => selectJar(activeJarIdx - 1));
els.fbNext?.addEventListener('click', () => selectJar(activeJarIdx + 1));

// Mobile swipe gesture on showcase
let touchX = 0;
els.mobShowcase.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
els.mobShowcase.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 45) selectJar(activeJarIdx + (dx < 0 ? 1 : -1));
}, { passive: true });

// Keyboard arrows spin the circular table when dialog is closed
addEventListener('keydown', (e) => {
  if (els.dialog.open) {
    if (e.key === 'ArrowLeft' && !els.pdPrev.disabled) { openProjIdx--; renderProjectDialog(); }
    if (e.key === 'ArrowRight' && !els.pdNext.disabled) { openProjIdx++; renderProjectDialog(); }
    return;
  }
  if (e.key === 'ArrowLeft') selectJar(activeJarIdx - 1);
  if (e.key === 'ArrowRight') selectJar(activeJarIdx + 1);
});

renderStaticText();
renderActiveJar();

// Load 3D Circular Turntable ONLY on desktop (> 860px) so mobile stays ultra-fast & native!
// Also loads later if a narrow window (tablet rotation, window resize) becomes wide.
let sceneLoading = false;
function activateFallback() {
  fallbackMode = true;
  if (els.scene) els.scene.hidden = true;
  if (els.stageFallback) els.stageFallback.hidden = false;
  renderStaticText();
  renderActiveJar();
  window.__sceneReady = true;
}

function loadScene() {
  if (sceneLoading || fallbackMode) return;
  if (params.has('nowebgl')) {
    activateFallback();
    return;
  }
  sceneLoading = true;
  const canvas = els.scene;
  canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    activateFallback();
  }, { once: true });
  import('./scene.js').then((mod) => {
    sceneApi = mod.initCircularTable({
      canvas,
      jars: JARS,
      initialIdx: activeJarIdx,
      onSelectJar: (idx) => selectJar(idx, true),
    });
    if (!sceneApi) activateFallback();
  }).catch(() => {
    sceneLoading = false;
    activateFallback();
  });
}

if (window.innerWidth > 860 || params.has('3d')) {
  loadScene();
} else {
  window.__sceneReady = true;
  const wide = matchMedia('(min-width: 861px)');
  wide.addEventListener('change', (e) => { if (e.matches) loadScene(); });
}
