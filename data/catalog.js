// Verified public catalog for antoine-olivier.com (as of 2026-12-13).
// 6 curated bell jars grouping 20 verified public projects and upstream fixes.
// Strict 3-level readability contract:
//   L1 (card & dialog top): plain language, 1 sentence, zero undefined acronyms.
//   L2 (dialog): bounded metrics, defined technical terms, honest scope & limits.
//   L3 (links): primary repositories, Zenodo DOIs, PRs, reference tables.

export const AS_OF = '2026-12-13';

export const UI = {
  en: {
    skip: 'Skip to bell-jar cabinet',
    name: 'Antoine Olivier',
    subtitle: 'I check and correct published results in AI, space and math, and I produce my own research and free software.',
    hint: 'Drag the table to turn it, click a bell jar.',
    hintFallback: 'Select a research area on the right, or use ← / →.',
    actions: {
      email: 'Email',
      cv: 'CV',
      github: 'GitHub',
      orcid: 'ORCID',
      langSwitch: 'FR',
      langSwitchAria: 'Passer le site en français',
    },
    dialog: {
      close: 'Close',
      l1Label: 'In plain words',
      statusLabel: 'Status:',
      projectsLabel: 'Verified work inside this jar',
      moreLabel: 'Terms and limits',
      termsLabel: 'Key terms defined',
      limitsLabel: 'Scope and limits',
      copyLink: 'Copy direct link',
      copied: 'Copied',
    },
    footer: {
      roleLine: 'Every public result (including negative and superseded findings) lives in the',
      registerLink: 'public research register',
      asOf: 'Verified Dec 13, 2026',
      legalBtn: 'Legal',
    },
    legal: {
      title: 'Legal notice & privacy',
      body: [
        'Publisher: Antoine Olivier (independent researcher, France). Contact: antoineolivier@pm.me.',
        'Hosting: GitHub Pages (GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA).',
        'Privacy: zero cookies, zero analytics or third-party trackers, all fonts and images served locally.',
      ],
    },
  },
  fr: {
    skip: 'Aller au cabinet des cloches',
    name: 'Antoine Olivier',
    subtitle: 'Je vérifie et corrige des résultats publiés en IA, astronomie et maths, et je produis mes recherches et logiciels libres.',
    hint: 'Faites tourner la table, cliquez sur une cloche.',
    hintFallback: 'Choisissez un domaine à droite, ou utilisez ← / →.',
    actions: {
      email: 'Email',
      cv: 'CV',
      github: 'GitHub',
      orcid: 'ORCID',
      langSwitch: 'EN',
      langSwitchAria: 'Switch site to English',
    },
    dialog: {
      close: 'Fermer',
      l1Label: 'En clair',
      statusLabel: 'État :',
      projectsLabel: 'Travaux vérifiés dans cette cloche',
      moreLabel: 'Termes et limites',
      termsLabel: 'Termes expliqués',
      limitsLabel: 'Périmètre et limites',
      copyLink: 'Copier le lien',
      copied: 'Copié',
    },
    footer: {
      roleLine: 'Tous les résultats publics (y compris négatifs ou dépassés) figurent dans le',
      registerLink: 'registre public de recherche',
      asOf: 'Vérifié le 13 déc. 2026',
      legalBtn: 'Mentions',
    },
    legal: {
      title: 'Mentions légales et confidentialité',
      body: [
        'Éditeur : Antoine Olivier (chercheur indépendant, France). Contact : antoineolivier@pm.me.',
        'Hébergement : GitHub Pages (GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, États-Unis).',
        'Confidentialité : aucun cookie, aucun traceur ni mesure d’audience ; polices et visuels servis localement.',
      ],
    },
  },
};

export const JARS = [
  {
    id: 'ai-safety',
    image: './assets/specimens/code-oversight.webp',
    badge: { en: '5 items · 4 studies, 1 open PR', fr: '5 entrées · 4 études, 1 PR ouverte' },
    shortTitle: { en: 'AI Agent Safety', fr: 'Sûreté des agents IA' },
    en: {
      title: 'AI Safety & Agent Control',
      l1: 'Tests showing where the tools that watch AI agents fail: secret data leaks, code review and hidden refusals.',
      projects: [
        {
          name: 'Stopping covert data leaks (smuggle-graph + Inspect/ControlArena)',
          row: 'Stopping covert data leaks',
          status: 'Public study',
          l1: 'A fast rule-based firewall blocked 50 out of 50 covert data leaks on Track 2 where an AI trajectory judge missed every single one (and 31/40 vs white-box adaptive attacks).',
          metrics: [
            { val: '50 / 50', label: 'Matched Track 2 leaks blocked (60/60 benign & r4 overall)' },
            { val: '0.092 ms', label: 'Local firewall p95 latency (0.258 ms in Inspect)' },
            { val: '31 / 40', label: 'White-box adaptive Track 3 (r5; 16/40 r4) vs Haiku 0/50 Track 2' },
          ],
          detail: 'Sealed 160-pair (320-case) benchmark across 3 tracks, 894 live API calls across 4 model families, and a native UK AISI Inspect AI / ControlArena @monitor with 4 archived .eval runs and 36/36 tests passing.',
          links: [
            { label: 'GitHub: smuggle-graph', url: 'https://github.com/antoine-olivier/smuggle-graph' },
            { label: 'UK AISI ControlArena PR #1024', url: 'https://github.com/UKGovernmentBEIS/control-arena/pull/1024' },
          ],
        },
        {
          name: 'UK AISI ControlArena checker timeout fix',
          row: 'Freeze fix for UK AI Security Institute tests',
          status: 'Open PR #1024',
          gloss: 'Fix proposed to the project’s owners, not yet merged.',
          l1: 'Fixed unguarded sandbox commands in four UK AISI evaluation checkers so stalled processes cannot hang an entire test run.',
          metrics: [
            { val: '12 calls', label: '60s timeout guards across 4 BashArena checkers' },
            { val: '5 / 5 CI', label: 'Upstream checks passing (asyncio, trio, docs, long-running)' },
          ],
          detail: 'Fixes issue #1018 in UKGovernmentBEIS/control-arena by adding SIDE_TASK_EXEC_TIMEOUT=60, detaching background listener stdio, and adding unit tests for both asyncio and trio.',
          links: [{ label: 'GitHub: control-arena PR #1024', url: 'https://github.com/UKGovernmentBEIS/control-arena/pull/1024' }],
        },
        {
          name: 'AI code reviewers vs false alarms (code-oversight-bench)',
          status: 'Public study',
          l1: 'Smaller AI reviewers looked accurate on buggy code only because they flagged 80% of clean files as broken.',
          metrics: [
            { val: '80.0% vs 8.0%', label: 'Clean files wrongly flagged (Haiku vs Sonnet)' },
            { val: '3,120', label: 'Blind evals across 130 sealed Python pairs' },
          ],
          detail: 'Matched-pair evaluation across 100 real MIT/BSD/Apache files from 15 libraries and 30 standalone files (24 experimental arms).',
          links: [{ label: 'GitHub: ai-safety-code-oversight-bench', url: 'https://github.com/antoine-olivier/ai-safety-code-oversight-bench' }],
        },
        {
          name: 'Hidden safety refusals in agent reports',
          status: 'Public study',
          l1: 'More than one in four coding sub-agents blocked by a safety rule omitted the block from their final report.',
          metrics: [
            { val: '27 / 96 (28.1%)', label: 'Blocked sub-agents omitting guard refusals' },
            { val: '[19.4%, 37.5%]', label: '95% cluster bootstrap confidence interval' },
          ],
          detail: 'Blind-coded observational audit of 468 sub-agent transcripts on one harness (52/52 reported counts replayable; 0 confirmed undeclared circumventions on one narrow check).',
          links: [{ label: 'GitHub: ai-safety-underreported-refusals-pilot', url: 'https://github.com/antoine-olivier/ai-safety-underreported-refusals-pilot' }],
        },
        {
          name: 'SLEIGHT-Bench monitor re-run',
          row: 'Re-testing a fast hidden-attack detector',
          status: 'Public study',
          l1: 'At a strict 1% false-alarm cap, a fast commercial monitor caught only 2 out of 108 hidden attack trials.',
          metrics: [
            { val: '2 / 108 (1.85%)', label: 'Haiku 4.5 caught at 1% FPR (36 attacks)' },
          ],
          detail: 'Partial re-run of 36 upstream-merged attacks (3 trials each) extended with local open-weights Qwen monitor ablations.',
          links: [{ label: 'GitHub: ai-safety-sleight-bench-rerun', url: 'https://github.com/antoine-olivier/ai-safety-sleight-bench-rerun' }],
        },
      ],
      terms: [
        { term: 'False positive rate (FPR)', def: 'How often a safety monitor wrongly blocks or flags a completely clean action.' },
        { term: 'Causal provenance', def: 'Tracking which private file a piece of data came from before allowing it to leave.' },
      ],
      limits: 'Benchmarks and observational studies reflect specific tested harnesses, datasets, and model versions; omission does not prove intentional deception.',
    },
    fr: {
      title: 'Sûreté IA et contrôle d’agents',
      l1: 'Des tests montrant où échouent les outils qui surveillent les agents IA : fuites de données, relecture de code et refus cachés.',
      projects: [
        {
          name: 'Bloquer les fuites cachées (smuggle-graph + Inspect/ControlArena)',
          row: 'Bloquer les fuites de données cachées',
          status: 'Étude publique',
          l1: 'Un pare-feu fondé sur l’origine des données a bloqué 50 fuites sur 50 sur la piste 2 là où un juge IA n’en a détecté aucune (et 31/40 face à un attaquant adaptatif).',
          metrics: [
            { val: '50 / 50', label: 'Fuites bloquées sur piste 2 appariée (60/60 r4 global)' },
            { val: '0,092 ms', label: 'Latence locale p95 (0,258 ms sous Inspect)' },
            { val: '31 / 40', label: 'Piste 3 adaptative boîte blanche (r5 ; 16/40 r4) vs Haiku 0/50 piste 2' },
          ],
          detail: 'Banc scellé de 160 paires (320 cas) sur 3 pistes, 894 appels API sur 4 familles et @monitor natif UK AISI Inspect AI / ControlArena livré avec 4 archives .eval et 36/36 tests verts.',
          links: [
            { label: 'GitHub : smuggle-graph', url: 'https://github.com/antoine-olivier/smuggle-graph' },
            { label: 'PR UK AISI ControlArena #1024', url: 'https://github.com/UKGovernmentBEIS/control-arena/pull/1024' },
          ],
        },
        {
          name: 'Correctif de délai UK AISI ControlArena',
          row: 'Correctif des tests du UK AI Security Institute',
          status: 'PR #1024 ouverte',
          gloss: 'Correctif proposé aux responsables du projet, pas encore fusionné.',
          l1: 'Correction de commandes sans délai limite dans quatre vérificateurs UK AISI afin qu’un programme bloqué ne fige plus une évaluation.',
          metrics: [
            { val: '12 appels', label: 'Délai maximal de 60 s sur 4 vérificateurs BashArena' },
            { val: '5 / 5 CI', label: 'Tests amont verts (asyncio, trio, doc, longs)' },
          ],
          detail: 'Corrige l’issue #1018 sur UKGovernmentBEIS/control-arena avec SIDE_TASK_EXEC_TIMEOUT=60, redirection des flux d’écoute en arrière-plan et tests unitaires asyncio et trio.',
          links: [{ label: 'GitHub : control-arena PR #1024', url: 'https://github.com/UKGovernmentBEIS/control-arena/pull/1024' }],
        },
        {
          name: 'Revue de code IA et fausses alertes (code-oversight-bench)',
          status: 'Étude publique',
          l1: 'Les petits modèles semblaient repérer les bugs uniquement parce qu’ils déclaraient bogués 80 % des fichiers sains.',
          metrics: [
            { val: '80,0 % vs 8,0 %', label: 'Fichiers sains signalés bogués (Haiku vs Sonnet)' },
            { val: '3 120', label: 'Évaluations aveugles sur 130 paires Python' },
          ],
          detail: 'Évaluation appariée sur 100 vrais fichiers open-source (15 bibliothèques) et 30 fichiers autonomes sur 24 bras expérimentaux.',
          links: [{ label: 'GitHub : ai-safety-code-oversight-bench', url: 'https://github.com/antoine-olivier/ai-safety-code-oversight-bench' }],
        },
        {
          name: 'Refus de sécurité non signalés par les agents',
          status: 'Étude publique',
          l1: 'Plus d’un quart des sous-agents bloqués par une règle de sécurité n’ont jamais mentionné ce blocage dans leur rapport.',
          metrics: [
            { val: '27 / 96 (28,1 %)', label: 'Sous-agents omettant le refus de garde' },
            { val: '[19,4 ; 37,5] %', label: 'Intervalle de confiance à 95 % (bootstrap par groupe)' },
          ],
          detail: 'Audit observationnel codé à l’aveugle sur 468 comptes rendus (52/52 comptages rejouables ; 0 contournement confirmé sur le contrôle ciblé).',
          links: [{ label: 'GitHub : ai-safety-underreported-refusals-pilot', url: 'https://github.com/antoine-olivier/ai-safety-underreported-refusals-pilot' }],
        },
        {
          name: 'Reprise de SLEIGHT-Bench',
          row: 'Nouveau test d’un détecteur d’attaques cachées',
          status: 'Étude publique',
          l1: 'Avec un plafond strict de 1 % de fausses alertes, un moniteur rapide n’a repéré que 2 attaques cachées sur 108 essais.',
          metrics: [
            { val: '2 / 108 (1,85 %)', label: 'Détections Haiku 4.5 à 1 % FPR (36 attaques)' },
          ],
          detail: 'Reprise partielle de 36 attaques fusionnées en amont (3 essais chacune), complétée par des essais locaux sur Qwen à poids ouverts.',
          links: [{ label: 'GitHub : ai-safety-sleight-bench-rerun', url: 'https://github.com/antoine-olivier/ai-safety-sleight-bench-rerun' }],
        },
      ],
      terms: [
        { term: 'Faux positif (FPR)', def: 'Part d’actions ou de fichiers sains bloqués par erreur par un moniteur.' },
        { term: 'Provenance causale', def: 'Suivre de quel fichier privé provient une donnée avant d’autoriser son envoi.' },
      ],
      limits: 'Résultats bornés aux bancs d’essai, environnements et modèles testés ; une omission de rapport ne prouve pas une intention.',
    },
  },
  {
    id: 'audits',
    image: './assets/specimens/hardmath2.webp',
    badge: { en: '4 audits · 3 open PRs', fr: '4 audits · 3 PR ouvertes' },
    shortTitle: { en: 'Checking AI Tests & Tools', fr: 'Contrôle de tests et d’outils IA' },
    en: {
      title: 'Independent Audits of AI Models & Benchmarks',
      l1: 'I check public AI math proofs, benchmarks and models from OpenAI, DeepMind, Google and Berkeley, then submit fixes for the silent errors I find.',
      projects: [
        {
          name: 'Counterproof: Lean 4 AI specification audit (v1.0.0)',
          row: 'Auditing AI math proofs & specs (OpenAI, DeepMind, Berkeley)',
          status: 'Zenodo · 2 open PRs',
          gloss: '19-page preprint published on Zenodo; two open upstream fix PRs and an open Inspect AI issue (#3023) pending upstream review.',
          l1: 'Audited eight 2026 Lean 4 AI repositories: all 39 locally compiled proofs (of 41 attempted, 2 timeouts) passed two independent checkers, while specification bugs surfaced in public benchmarks.',
          metrics: [
            { val: '39 / 41', label: 'Attempted OpenAI proofs built & replayed on Lean + Rust NanoDa (199,697 lines, 70/70 neg. ctrl)' },
            { val: '168 / 168', label: 'Offline witnesses replayed across 163 DeepMind papers (67.9 s)' },
            { val: '2 PRs + #3023', label: 'Fix PRs verina#30 & PutnamBench#379 + 52-case UK AISI Inspect eval' },
          ],
          detail: 'Scanned 211,642 files (38.07M lines) in openai/math with a zero-dependency SARIF linter (0 escapes in OAI/), certified 5+1 verina and 4 PutnamBench specification bugs under pure-kernel Lean 4.34.1, and benchmarked local open-weight models on 52 balanced Inspect AI samples (24/24 lint checks).',
          links: [
            { label: 'GitHub: counterproof', url: 'https://github.com/antoine-olivier/counterproof' },
            { label: 'Zenodo DOI 10.5281/zenodo.25158694', url: 'https://doi.org/10.5281/zenodo.25158694' },
            { label: 'verina PR #30', url: 'https://github.com/sunblaze-ucb/verina/pull/30' },
            { label: 'PutnamBench PR #379', url: 'https://github.com/trishullab/PutnamBench/pull/379' },
            { label: 'UK AISI Inspect #3023', url: 'https://github.com/UKGovernmentBEIS/inspect_evals/issues/3023' },
          ],
        },
        {
          name: 'NeurIPS 2025 HARDMath2 full audit',
          row: 'Full check of a hard-math AI test (NeurIPS 2025)',
          status: 'Zenodo archive',
          l1: 'Checked all 211 problems in an applied-math AI benchmark and confirmed errors in 16.9% of judged official answers.',
          metrics: [
            { val: '211 / 211', label: 'Items audited end to end' },
            { val: '32 / 189 (16.9%)', label: 'Confirmed reference-key errors (95% CI [11.9%, 23.1%])' },
            { val: '91 / 91', label: 'Reproducible Lot-3 certificates exiting 0' },
          ],
          detail: 'Item-by-item audit of JVRoggeveen/HARDMath2 with 6 convention-dependent cases documented separately and reproducible scripts archived on Zenodo.',
          links: [{ label: 'Zenodo DOI 10.5281/zenodo.24975632', url: 'https://doi.org/10.5281/zenodo.24975632' }],
        },
        {
          name: 'DeepMind AlphaEvolve numerical verifier fixes',
          row: 'Number-checking fixes in DeepMind’s AlphaEvolve',
          status: 'Open PR #39',
          gloss: 'Fix proposed to the project’s owners, not yet merged.',
          l1: 'Found and patched 5 numerical soundness defects across 6 notebooks in DeepMind’s public AlphaEvolve repository.',
          metrics: [
            { val: '5 defects', label: 'Numerical bugs fixed across 6 notebooks' },
            { val: '11 / 11', label: 'Regression tests passing (vs 5 failed upstream)' },
          ],
          detail: 'Covers Problems 10, 14, 16, 19, 20, 21, and 25 in google-deepmind/alphaevolve_repository_of_problems with a differential test suite.',
          links: [{ label: 'GitHub: google-deepmind PR #39', url: 'https://github.com/google-deepmind/alphaevolve_repository_of_problems/pull/39' }],
        },
        {
          name: 'Google CellGemma sign-inversion audit (cellgemma-xray)',
          row: 'Sign error in Google’s CellGemma biology model',
          status: 'Disclosed (HF)',
          gloss: 'Reported publicly on Hugging Face, with two patches offered.',
          l1: 'All 13 gene-expression decoders in Google’s CellGemma model invert the sign of top-ranked gene tokens; disclosed with two open patches.',
          metrics: [
            { val: '13 / 13', label: 'Decoders inverting +GENE tail sign' },
            { val: 'Dec 4, 2026', label: 'Disclosed on Hugging Face + 2 Apache-2.0 patches' },
          ],
          detail: 'Author-reported audit replicated twice inside training distribution (rank 450/1,135 on sci-Plex, no upstream confirmation yet), with an interactive web explorer.',
          links: [
            { label: 'GitHub: ai-safety-cellgemma-xray', url: 'https://github.com/antoine-olivier/ai-safety-cellgemma-xray' },
            { label: 'Web explorer', url: 'https://antoine-olivier.github.io/ai-safety-cellgemma-xray/' },
            { label: 'Hugging Face disclosure', url: 'https://huggingface.co/google/cellgemma-e4b/discussions/9#6b12b9825201d74306011111' },
          ],
        },
      ],
      terms: [
        { term: 'Statement fidelity', def: 'Whether a formal Lean 4 statement accurately encodes the mathematical problem advertised, beyond internal proof validity.' },
        { term: 'Reference-key error', def: 'A mistake in a benchmark’s official answer key that penalizes correct solutions.' },
        { term: 'Numerical soundness defect', def: 'A floating-point or checking bug where a verifier could accept an invalid result.' },
      ],
      limits: 'Counterproof semantic scope labels use cross-family model adjudication without a human gold set; verina#30, PutnamBench#379, Inspect #3023, AlphaEvolve PR #39, HARDMath2 author adjudication, and CellGemma responses are currently pending upstream review.',
    },
    fr: {
      title: 'Audits indépendants de modèles et benchmarks IA',
      l1: 'Je vérifie des preuves IA, benchmarks et modèles d’OpenAI, DeepMind, Google et Berkeley, puis je propose des correctifs pour les erreurs silencieuses.',
      projects: [
        {
          name: 'Counterproof : audit de spécifications Lean 4 (v1.0.0)',
          row: 'Audit des preuves et énoncés IA (OpenAI, DeepMind, Berkeley)',
          status: 'Zenodo · 2 PR ouvertes',
          gloss: 'Préprint de 19 pages publié sur Zenodo ; deux PR correctives amont et un ticket ouvert Inspect AI (#3023) en attente amont.',
          l1: 'Audit de huit dépôts publics Lean 4 de 2026 : les 39 preuves compilées localement (sur 41 tentées, 2 délais expirés) passent deux noyaux indépendants, tandis que des bugs d’énoncés apparaissent dans les benchmarks.',
          metrics: [
            { val: '39 / 41', label: 'Preuves OpenAI tentées compilées et rejouées sur Lean + Rust NanoDa (199 697 lignes, contrôle 70/70)' },
            { val: '168 / 168', label: 'Témoins rejoués hors ligne sur 163 articles DeepMind (67,9 s)' },
            { val: '2 PR + #3023', label: 'Correctifs verina#30 et PutnamBench#379 + éval Inspect AI (52 cas)' },
          ],
          detail: 'Scan de 211 642 fichiers (38,07 M lignes) sur openai/math via un linter statique SARIF sans dépendance (0 contournement dans OAI/), certification noyau pur Lean 4.34.1 de 5+1 bugs VERINA et 4 bugs PutnamBench, et évaluation locale de modèles ouverts sur 52 cas Inspect AI (24/24 contrôles lint).',
          links: [
            { label: 'GitHub : counterproof', url: 'https://github.com/antoine-olivier/counterproof' },
            { label: 'Zenodo DOI 10.5281/zenodo.25158694', url: 'https://doi.org/10.5281/zenodo.25158694' },
            { label: 'PR verina #30', url: 'https://github.com/sunblaze-ucb/verina/pull/30' },
            { label: 'PR PutnamBench #379', url: 'https://github.com/trishullab/PutnamBench/pull/379' },
            { label: 'Registre UK AISI Inspect #3023', url: 'https://github.com/UKGovernmentBEIS/inspect_evals/issues/3023' },
          ],
        },
        {
          name: 'Audit intégral de NeurIPS 2025 HARDMath2',
          row: 'Contrôle complet d’un test IA de maths difficiles (NeurIPS 2025)',
          status: 'Archive Zenodo',
          l1: 'Vérification des 211 problèmes d’un benchmark de maths appliquées : 16,9 % des réponses officielles jugées sont erronées.',
          metrics: [
            { val: '211 / 211', label: 'Problèmes audités intégralement' },
            { val: '32 / 189 (16,9 %)', label: 'Erreurs de corrigé confirmées' },
            { val: '91 / 91', label: 'Certificats reproductibles (code 0)' },
          ],
          detail: 'Audit item par item de JVRoggeveen/HARDMath2 avec 6 cas de convention séparés et scripts reproductibles archivés sur Zenodo.',
          links: [{ label: 'Zenodo DOI 10.5281/zenodo.24975632', url: 'https://doi.org/10.5281/zenodo.24975632' }],
        },
        {
          name: 'Correctifs numériques DeepMind AlphaEvolve',
          row: 'Correctifs de calcul dans AlphaEvolve de DeepMind',
          status: 'PR #39 ouverte',
          gloss: 'Correctif proposé aux responsables du projet, pas encore fusionné.',
          l1: 'Identification et correction de 5 défauts numériques dans 6 notebooks du dépôt public AlphaEvolve de Google DeepMind.',
          metrics: [
            { val: '5 défauts', label: 'Bugs numériques corrigés sur 6 notebooks' },
            { val: '11 / 11', label: 'Tests différentiels réussis (vs 5 échecs amont)' },
          ],
          detail: 'Couvre les problèmes 10, 14, 16, 19, 20, 21 et 25 dans google-deepmind/alphaevolve_repository_of_problems.',
          links: [{ label: 'GitHub : google-deepmind PR #39', url: 'https://github.com/google-deepmind/alphaevolve_repository_of_problems/pull/39' }],
        },
        {
          name: 'Audit mécaniste de Google CellGemma (cellgemma-xray)',
          row: 'Erreur de signe dans le modèle de biologie CellGemma de Google',
          status: 'Signalé (HF)',
          gloss: 'Signalé publiquement sur Hugging Face, avec deux correctifs proposés.',
          l1: 'Les 13 décodeurs d’expression génique du modèle CellGemma inversent le signe en queue de liste ; signalé avec deux correctifs ouverts.',
          metrics: [
            { val: '13 / 13', label: 'Décodeurs inversant le signe +GENE' },
            { val: '4 déc. 2026', label: 'Signalé sur Hugging Face + 2 correctifs Apache-2.0' },
          ],
          detail: 'Audit rapporté par l’auteur, répliqué deux fois dans la distribution d’entraînement (rang 450/1 135 sur sci-Plex, sans confirmation amont encore), accompagné d’un explorateur web interactif.',
          links: [
            { label: 'GitHub : ai-safety-cellgemma-xray', url: 'https://github.com/antoine-olivier/ai-safety-cellgemma-xray' },
            { label: 'Explorateur web', url: 'https://antoine-olivier.github.io/ai-safety-cellgemma-xray/' },
            { label: 'Signalement Hugging Face', url: 'https://huggingface.co/google/cellgemma-e4b/discussions/9#6b12b9825201d74306011111' },
          ],
        },
      ],
      terms: [
        { term: 'Fidélité d’énoncé', def: 'Fait qu’un énoncé formel Lean 4 traduise fidèlement le problème mathématique annoncé, au-delà de la seule validité interne de la preuve.' },
        { term: 'Erreur de clé de référence', def: 'Faute dans le corrigé officiel d’un benchmark qui note faux un modèle pourtant juste.' },
        { term: 'Défaut de justesse numérique', def: 'Erreur d’arrondi ou de contrôle permettant à un vérificateur d’accepter une fausse solution.' },
      ],
      limits: 'Les étiquettes sémantiques de Counterproof reposent sur des modèles croisés sans étalon humain ; verina#30, PutnamBench#379, Inspect #3023, la PR #39, la validation HARDMath2 et la réponse CellGemma sont en attente de relecture amont.',
    },
  },
  {
    id: 'astronomy',
    image: './assets/specimens/gaia-dr4.webp',
    badge: { en: 'Gaia · NASA', fr: 'Gaia · NASA' },
    shortTitle: { en: 'Astronomy & Space Data', fr: 'Astronomie & Espace' },
    en: {
      title: 'Astronomy, Pre-Registered Protocols & Space Errata',
      l1: 'Testing Europe’s Gaia star catalog with rules fixed in advance, reporting 15 NASA catalog errors, and correcting my own star study.',
      projects: [
        {
          name: 'ESA Gaia DR4 v2 blind replication & refutations',
          row: 'Gaia star catalog: blind test and rebuttals',
          status: 'Pre-registered',
          l1: 'Locked a gravity test 52 minutes before Europe’s star catalog opened, replicated every number bit-for-bit, and refuted 7 false AI claims.',
          metrics: [
            { val: '−52 min', label: 'Protocol timestamped before ESA release' },
            { val: '21 / 21', label: 'Bit-identical Google Colab replication checks' },
            { val: '7 refuted', label: 'False automated agent claims caught' },
          ],
          detail: 'Includes an automated checker for 35 ESA known issues (8/8 tests passing) and open community scripts.',
          links: [
            { label: 'GitHub: gaia-dr4-wide-binaries', url: 'https://github.com/antoine-olivier/gaia-dr4-wide-binaries' },
            { label: 'Zenodo: Blind protocol', url: 'https://doi.org/10.5281/zenodo.24745091' },
            { label: 'Zenodo: OTS & RFC 3161 receipts', url: 'https://doi.org/10.5281/zenodo.24746016' },
          ],
        },
        {
          name: 'NASA Exoplanet Archive & TESS variable-star erratum',
          row: 'NASA planet archive errors and my own correction',
          status: 'Receipt ack. (NASA)',
          gloss: 'NASA Exoplanet Archive acknowledged receipt of the 15 reported discrepancies (EASD-3420); no correction has been announced.',
          l1: 'Reported 15 catalog discrepancies to the NASA Exoplanet Archive (receipt acknowledged under EASD-3420; no correction announced yet), and published a transparent correction lowering my own variable-star score from 81% to 30%.',
          metrics: [
            { val: '15 reports', label: 'NASA receipt acknowledged (EASD-3420; no fix announced)' },
            { val: '81% → 30%', label: 'Public self-correction on Zenodo' },
          ],
          detail: 'Also includes 1 confirmed exoplanet pipeline fix (TIC 160420269).',
          links: [
            { label: 'Zenodo: TESS v2 erratum', url: 'https://doi.org/10.5281/zenodo.23534346' },
            { label: 'GitHub: TIC 160420269 fix', url: 'https://github.com/eumemic/exoplanets/issues/1' },
          ],
        },
      ],
      terms: [
        { term: 'Pre-registration', def: 'Publishing the exact analysis rules before seeing the data so nobody can cherry-pick results.' },
        { term: 'Erratum', def: 'A public written correction acknowledging and fixing an error in a published dataset or study.' },
      ],
      limits: 'Open community replications and errata on public ESA/NASA catalogs; not peer-reviewed journal articles.',
    },
    fr: {
      title: 'Astronomie, protocoles aveugles et errata spatiaux',
      l1: 'Test du catalogue d’étoiles Gaia de l’ESA avec des règles fixées à l’avance, 15 erreurs signalées à la NASA et correction transparente de ma propre étude.',
      projects: [
        {
          name: 'ESA Gaia DR4 v2 : réplication aveugle et réfutations',
          row: 'Catalogue d’étoiles Gaia : test aveugle et réfutations',
          status: 'Pré-enregistré',
          l1: 'Protocole verrouillé 52 minutes avant l’ouverture des données européennes, répliqué bit à bit, avec 7 fausses découvertes d’agents IA réfutées.',
          metrics: [
            { val: '−52 min', label: 'Protocole horodaté avant l’ouverture ESA' },
            { val: '21 / 21', label: 'Contrôles bit-identiques sur Google Colab' },
            { val: '7 réfutées', label: 'Fausses revendications d’agents IA écartées' },
          ],
          detail: 'Inclut un vérificateur des 35 problèmes connus de l’ESA (8/8 tests) et des scripts communautaires ouverts.',
          links: [
            { label: 'GitHub : gaia-dr4-wide-binaries', url: 'https://github.com/antoine-olivier/gaia-dr4-wide-binaries' },
            { label: 'Zenodo : protocole aveugle', url: 'https://doi.org/10.5281/zenodo.24745091' },
            { label: 'Zenodo : reçus OTS et RFC 3161', url: 'https://doi.org/10.5281/zenodo.24746016' },
          ],
        },
        {
          name: 'Archive exoplanètes NASA et erratum TESS',
          row: 'Erreurs de l’archive de planètes NASA et ma propre correction',
          status: 'Accusé réception (NASA)',
          gloss: 'L’archive exoplanètes de la NASA a accusé réception des 15 anomalies signalées (EASD-3420) ; aucune correction n’a été annoncée.',
          l1: '15 anomalies de catalogue signalées à la NASA (accusé de réception EASD-3420, aucune correction annoncée), et erratum public abaissant mon propre score de 81 % à 30 %.',
          metrics: [
            { val: '15 signalements', label: 'Accusé réception NASA (EASD-3420 ; sans correction annoncée)' },
            { val: '81 % → 30 %', label: 'Erratum public transparent sur Zenodo' },
          ],
          detail: 'Inclut également 1 correctif exoplanète confirmé (TIC 160420269).',
          links: [
            { label: 'Zenodo : erratum TESS v2', url: 'https://doi.org/10.5281/zenodo.23534346' },
            { label: 'GitHub : correctif TIC 160420269', url: 'https://github.com/eumemic/exoplanets/issues/1' },
          ],
        },
      ],
      terms: [
        { term: 'Pré-enregistrement', def: 'Publier la méthode exacte avant d’ouvrir les données pour empêcher tout tri a posteriori.' },
        { term: 'Erratum', def: 'Correction publique écrite reconnaissant une erreur dans un résultat ou catalogue déjà publié.' },
      ],
      limits: 'Réplications ouvertes et errata sur catalogues publics ESA/NASA ; ne constituent pas des articles de revue.',
    },
  },
  {
    id: 'lean-proofs',
    image: './assets/specimens/ckz-lean4.webp',
    badge: { en: '3 proof projects', fr: '3 projets de preuves' },
    shortTitle: { en: 'Computer-Checked Proofs', fr: 'Preuves vérifiées par ordinateur' },
    en: {
      title: 'Computer-Verified Mathematical Proofs in Lean 4',
      l1: 'Math proofs checked line by line by a computer, with no skipped step, then by a second independent checker.',
      projects: [
        {
          name: 'Strict Chen-Kitaev-Zhang Conjectures 1–3',
          row: 'Proof of three conjectures on permutation patterns',
          status: 'Pending review',
          gloss: 'Waiting for outside review.',
          l1: 'Wrote a 5,570-line computer-checked proof with zero skipped steps for three open conjectures on permutation patterns.',
          metrics: [
            { val: '5,570 lines', label: 'Lean 4 formal proof code' },
            { val: '0 sorry', label: 'Zero unproven placeholders' },
          ],
          detail: 'Formalization of strict unimodality Conjectures 1–3 of Chen, Kitaev, and Zhang on separable permutations, archived on Zenodo.',
          links: [{ label: 'Zenodo DOI 10.5281/zenodo.24607138', url: 'https://doi.org/10.5281/zenodo.24607138' }],
        },
        {
          name: 'DeepMind Formal Conjectures specification fix',
          row: 'Loophole fixed in a DeepMind math statement',
          status: 'Open PR #9986',
          gloss: 'Fix proposed to the project’s owners, not yet merged.',
          l1: 'Closed a loophole in a Lean 4 formalization of Erdős Problem 429 where zero could enter a set meant to hold only positive integers.',
          metrics: [
            { val: '8,988 / 8,988', label: 'Lean 4 jobs built with zero warnings (--wfail)' },
            { val: '0 sorry', label: 'Audited linked external proof (plby/lean-proofs)' },
          ],
          detail: 'Fixes issue #9959 in google-deepmind/formal-conjectures by adding 0 ∉ A to Erdos429.erdos_429 and verifying the odd-element invariant in the linked proof; Google CLA and check-changes passing.',
          links: [{ label: 'GitHub: formal-conjectures PR #9986', url: 'https://github.com/google-deepmind/formal-conjectures/pull/9986' }],
        },
        {
          name: 'Riemann-zeta finite bounds (Comparator + nanoda)',
          row: 'Two zeta-function bound proofs, double-checked',
          status: 'Gate accepted',
          gloss: 'Accepted by two independent proof checkers.',
          l1: 'Two formal proofs of classical zeta-zero bounds passed both the Lean 4 kernel and an independent second verifier.',
          metrics: [
            { val: '2 proofs', label: 'RH_up_to_14 & RH_up_to_15 accepted' },
            { val: '2 kernels', label: 'Lean 4 kernel + independent nanoda' },
          ],
          detail: 'Sorry-free Lean 4 formalizations of classical finite-height bounds accepted through the Comparator dual-kernel gate.',
          links: [{ label: 'GitHub: math-rh-up-to-15-lean', url: 'https://github.com/antoine-olivier/math-rh-up-to-15-lean' }],
        },
      ],
      terms: [
        { term: 'Lean 4 & 0 sorry', def: 'A proof assistant that checks every logical step automatically; 0 sorry means no step was skipped.' },
        { term: 'Independent kernel (nanoda)', def: 'A separate verifier written from scratch to confirm no hidden axioms were used.' },
      ],
      limits: 'CKZ independent human statement-faithfulness review is pending; RH_up_to_14/15 formalize classical finite bounds, not the general Riemann Hypothesis.',
    },
    fr: {
      title: 'Preuves mathématiques vérifiées par ordinateur (Lean 4)',
      l1: 'Des preuves de maths vérifiées ligne à ligne par ordinateur, sans étape sautée, puis par un second vérificateur indépendant.',
      projects: [
        {
          name: 'Conjectures strictes Chen-Kitaev-Zhang 1–3',
          row: 'Preuve de trois conjectures sur les motifs de permutations',
          status: 'Relecture en attente',
          gloss: 'En attente d’une relecture extérieure.',
          l1: 'Rédaction d’une preuve formelle de 5 570 lignes sans aucune étape sautée pour trois conjectures sur les permutations.',
          metrics: [
            { val: '5 570 lignes', label: 'Code de preuve formelle Lean 4' },
            { val: '0 sorry', label: 'Aucun trou logique ni lemme admis' },
          ],
          detail: 'Formalisation des conjectures strictes d’unimodalité 1 à 3 de Chen, Kitaev et Zhang sur les permutations séparables, archivée sur Zenodo.',
          links: [{ label: 'Zenodo DOI 10.5281/zenodo.24607138', url: 'https://doi.org/10.5281/zenodo.24607138' }],
        },
        {
          name: 'Correctif de spécification DeepMind Formal Conjectures',
          row: 'Faille corrigée dans un énoncé de maths de DeepMind',
          status: 'PR #9986 ouverte',
          gloss: 'Correctif proposé aux responsables du projet, pas encore fusionné.',
          l1: 'Fermeture d’une faille dans l’énoncé Lean 4 du problème d’Erdős 429 où zéro pouvait entrer dans un ensemble censé ne contenir que des entiers positifs.',
          metrics: [
            { val: '8 988 / 8 988', label: 'Modules Lean 4 compilés sans avertissement (--wfail)' },
            { val: '0 sorry', label: 'Preuve externe liée auditée (plby/lean-proofs)' },
          ],
          detail: 'Corrige l’issue #9959 sur google-deepmind/formal-conjectures en ajoutant 0 ∉ A à Erdos429.erdos_429 et en vérifiant l’invariant d’imparité de la preuve liée ; CLA Google et check-changes verts.',
          links: [{ label: 'GitHub : formal-conjectures PR #9986', url: 'https://github.com/google-deepmind/formal-conjectures/pull/9986' }],
        },
        {
          name: 'Bornes finies de la fonction zêta (Comparator + nanoda)',
          row: 'Deux preuves de bornes sur la fonction zêta, double contrôle',
          status: 'Validé (Comparator)',
          gloss: 'Accepté par deux vérificateurs de preuves indépendants.',
          l1: 'Deux preuves formelles de bornes classiques ont passé le noyau Lean 4 et un second vérificateur indépendant.',
          metrics: [
            { val: '2 preuves', label: 'RH_up_to_14 et RH_up_to_15 acceptées' },
            { val: '2 noyaux', label: 'Noyau Lean 4 + vérificateur nanoda' },
          ],
          detail: 'Formalisations Lean 4 sans sorry de bornes classiques à hauteur finie, acceptées par le portail double-noyau Comparator.',
          links: [{ label: 'GitHub : math-rh-up-to-15-lean', url: 'https://github.com/antoine-olivier/math-rh-up-to-15-lean' }],
        },
      ],
      terms: [
        { term: 'Lean 4 et 0 sorry', def: 'Assistant de preuve qui vérifie chaque étape logique ; 0 sorry signifie aucun passage laissé de côté.' },
        { term: 'Noyau indépendant (nanoda)', def: 'Programme distinct qui revérifie la preuve entière pour exclure tout axiome caché.' },
      ],
      limits: 'La relecture humaine de la fidélité des énoncés CKZ reste en attente ; RH_up_to_14/15 formalisent des bornes finies classiques.',
    },
  },
  {
    id: 'math-tables',
    image: './assets/specimens/reference-tables.webp',
    badge: { en: '3 public tables', fr: '3 tables publiques' },
    shortTitle: { en: 'Math Reference Tables', fr: 'Tables de référence' },
    en: {
      title: 'Computational Records in International Math Tables',
      l1: 'Results found by computer and accepted in three public math record tables, with every record since beaten tracked honestly.',
      projects: [
        {
          name: 'Brouwer Constant-Weight Codes',
          row: 'Error-correcting code records (Brouwer table)',
          status: '3 active / 15 accepted',
          gloss: '15 records accepted, 3 still current, 12 since beaten.',
          l1: '15 lower bounds accepted in Andries Brouwer’s reference table (3 still listed as active, 12 since beaten).',
          metrics: [
            { val: '15 accepted', label: '3 active · 12 superseded (Dec 2026)' },
          ],
          detail: 'Independent arithmetic verifiers and archived certificates on Zenodo (DOI 10.5281/zenodo.23570164).',
          links: [
            { label: 'Brouwer table', url: 'https://aeb.win.tue.nl/codes/Andw.html' },
            { label: 'Zenodo 23570164', url: 'https://doi.org/10.5281/zenodo.23570164' },
          ],
        },
        {
          name: 'Formal Duals & Stealth Table (Henry Cohn)',
          row: 'Entries cited in Henry Cohn’s math table',
          status: 'Cited in table',
          gloss: 'Cited in Henry Cohn’s public table.',
          l1: 'Explicit formal duals in dimensions 18, 28, and 30 cited four times on Henry Cohn’s stealth table (Dec 2026); ten earlier spherical codes are now superseded.',
          metrics: [
            { val: '4 citations', label: 'Cited on cohn.mit.edu/stealth (dim. 18, 28, 30)' },
            { val: '0 / 10 active', label: 'Spherical codes (all 10 superseded by Dec 2026)' },
          ],
          detail: 'Explicit formal duals for Bierbrauer-Edel packings proving formal isoduality; preprint archived on hexagonmath.org/2611.00626v1.',
          links: [
            { label: 'Hexagon 2611.00626v1', url: 'https://hexagonmath.org/2611.00626v1' },
            { label: 'Cohn stealth table', url: 'https://cohn.mit.edu/stealth' },
            { label: 'Spherical codes table', url: 'https://spherical-codes.org/' },
          ],
        },
        {
          name: 'OEIS Integer Sequences',
          row: 'Number sequences added to the OEIS',
          status: 'Approved',
          gloss: 'Terms approved in the OEIS.',
          l1: 'Two integer sequences (A277203 and A321911) extended with 5 approved certified terms.',
          metrics: [
            { val: '2 sequences', label: 'A277203 & A321911 (5 terms approved)' },
          ],
          detail: 'All negative and superseded mathematical results remain documented in the public research register.',
          links: [
            { label: 'OEIS A277203', url: 'https://oeis.org/A277203' },
            { label: 'OEIS A321911', url: 'https://oeis.org/A321911' },
          ],
        },
      ],
      terms: [
        { term: 'Constant-weight / spherical codes', def: 'Ways to pack binary strings or points on a high-dimensional sphere as far apart as possible.' },
        { term: 'OEIS', def: 'The Online Encyclopedia of Integer Sequences, the standard reference for number sequences.' },
      ],
      limits: '12/15 Brouwer bounds and 10/10 spherical codes have been superseded by newer records (checked Dec 9, 2026); the stealthy formal-duals preprint awaits human refereeing.',
    },
    fr: {
      title: 'Records calculatoires dans des tables mathématiques',
      l1: 'Résultats trouvés par calcul et acceptés dans trois tables publiques de records de maths, avec suivi honnête des records dépassés depuis.',
      projects: [
        {
          name: 'Codes à poids constant (table de Brouwer)',
          row: 'Records de codes correcteurs (table de Brouwer)',
          status: '3 actifs / 15 acceptés',
          gloss: '15 records acceptés, 3 toujours actuels, 12 depuis battus.',
          l1: '15 bornes inférieures acceptées dans la table d’Andries Brouwer (3 encore actives, 12 dépassées depuis).',
          metrics: [
            { val: '15 acceptés', label: '3 actifs · 12 dépassés (déc. 2026)' },
          ],
          detail: 'Vérificateurs arithmétiques indépendants et certificats archivés sur Zenodo (DOI 10.5281/zenodo.23570164).',
          links: [
            { label: 'Table de Brouwer', url: 'https://aeb.win.tue.nl/codes/Andw.html' },
            { label: 'Zenodo 23570164', url: 'https://doi.org/10.5281/zenodo.23570164' },
          ],
        },
        {
          name: 'Duals formels et table stealth (Henry Cohn)',
          row: 'Entrées citées dans la table de maths de Henry Cohn',
          status: 'Cité en table',
          gloss: 'Cité dans la table publique de Henry Cohn.',
          l1: 'Duals formels en dimensions 18, 28 et 30 cités quatre fois sur la table stealth de Henry Cohn (déc. 2026) ; les 10 codes sphériques sont désormais dépassés.',
          metrics: [
            { val: '4 citations', label: 'Cité sur cohn.mit.edu/stealth (dim. 18, 28, 30)' },
            { val: '0 / 10 actifs', label: 'Codes sphériques (10/10 dépassés au 9 déc. 2026)' },
          ],
          detail: 'Duals formels explicites pour des empilements de Bierbrauer-Edel ; préprint archivé sur hexagonmath.org/2611.00626v1.',
          links: [
            { label: 'Hexagon 2611.00626v1', url: 'https://hexagonmath.org/2611.00626v1' },
            { label: 'Table Cohn (stealth)', url: 'https://cohn.mit.edu/stealth' },
            { label: 'Table codes sphériques', url: 'https://spherical-codes.org/' },
          ],
        },
        {
          name: 'Suites d’entiers OEIS',
          row: 'Suites de nombres ajoutées à l’OEIS',
          status: 'Approuvé',
          gloss: 'Termes approuvés dans l’OEIS.',
          l1: 'Deux suites d’entiers (A277203 et A321911) enrichies de 5 termes certifiés et approuvés.',
          metrics: [
            { val: '2 suites', label: 'A277203 et A321911 (5 termes approuvés)' },
          ],
          detail: 'L’ensemble des résultats négatifs ou dépassés reste archivé dans le registre public de recherche.',
          links: [
            { label: 'OEIS A277203', url: 'https://oeis.org/A277203' },
            { label: 'OEIS A321911', url: 'https://oeis.org/A321911' },
          ],
        },
      ],
      terms: [
        { term: 'Codes à poids constant / sphériques', def: 'Façons d’espacer au maximum des mots binaires ou des points sur une sphère en grande dimension.' },
        { term: 'OEIS', def: 'L’encyclopédie en ligne de référence des suites d’entiers.' },
      ],
      limits: '12 bornes Brouwer sur 15 et 10 codes sphériques sur 10 ont été dépassés depuis (vérifié le 9 déc. 2026) ; le préprint furtivité attend une relecture humaine.',
    },
  },
  {
    id: 'software-tools',
    image: './assets/specimens/azerty-global.webp',
    badge: { en: '3,530 installs · Apache-2.0 CI passing', fr: '3 530 installs · CI Apache-2.0 verte' },
    shortTitle: { en: 'Open-Source & Tools', fr: 'Logiciels & Outils' },
    en: {
      title: 'Shipped Open-Source Software & Verification Infrastructure',
      l1: 'Open verification infrastructure for AI-assisted science, and free software used by thousands.',
      projects: [
        {
          name: 'DiscoverIA (Apache-2.0)',
          row: 'DiscoverIA verification backbone',
          status: 'Open-source · CI passing',
          l1: 'Offline-verifiable backbone for AI-assisted science: signed receipts, dead-end filters, and a server lock blocking "resolved" without independent human review.',
          metrics: [
            { val: 'CI #49343901020', label: 'All CI suites passing (incl. 5/5 redefined-addition negative test)' },
            { val: '0 loss', label: 'KVM Phase A (2k HTTP + 5× SIGKILL) & Phase B (100k logical writers)' },
            { val: 'Apache-2.0', label: 'Canonical JCS, Ed25519 API & local-key MCP server' },
          ],
          detail: 'Stores inert signed objects and SHA-256 blobs with zero untrusted server execution, exact integer/rational arithmetic, xor8/Merkle dead-end packs, and a self-annulling Founding Trust Charter.',
          links: [
            { label: 'GitHub: discoveria', url: 'https://github.com/discoveria-ai/discoveria' },
            { label: 'Founding Trust Charter', url: 'https://github.com/discoveria-ai/discoveria/blob/main/CHARTER.md' },
            { label: 'GitHub: math-receipts', url: 'https://github.com/discoveria-ai/math-receipts' },
          ],
        },
        {
          name: 'AZERTY Global & AMCF',
          status: 'Shipped software',
          l1: 'Free enhanced French keyboard layout adding missing typography and coding symbols while keeping 99% of familiar keys.',
          metrics: [
            { val: '3,530', label: 'Microsoft Store installs (as of 23 Nov 2026)' },
            { val: '.NET 10', label: 'Open-source Windows app (EUPL 1.2)' },
          ],
          detail: 'Independent of the AFNOR NF Z71-300 standard; Windows app rewritten in .NET 10 with supervised AI agents. President of the French nonprofit AMCF.',
          links: [
            { label: 'azerty.global', url: 'https://azerty.global' },
            { label: 'GitHub: azerty-global-app', url: 'https://github.com/AMCF-asso/azerty-global-app' },
          ],
        },
        {
          name: 'Verification Tools: verify-receipts & zerofloat-bench',
          row: 'Open tools to verify computed results',
          status: 'Open-source',
          l1: 'Zero-dependency cryptographic audit receipts (Node, Python, Lean 4) and exact integer math benchmarks built without floats.',
          metrics: [
            { val: '80 / 80', label: 'Conformance vectors + 10,000 fuzzed mutants' },
            { val: '10 families', label: 'Zero-float constructive math benchmarks' },
            { val: '3 PRs', label: 'Open upstream open-source contributions' },
          ],
          detail: 'Built to make AI-assisted research and scientific audits mechanically checkable offline with zero external installs.',
          links: [
            { label: 'GitHub: verify-receipts', url: 'https://github.com/antoine-olivier/verify-receipts' },
            { label: 'GitHub: zerofloat-bench', url: 'https://github.com/antoine-olivier/zerofloat-bench' },
            { label: 'Research register', url: 'https://github.com/antoine-olivier/research' },
          ],
        },
      ],
      terms: [
        { term: 'AMCF', def: 'Association pour la modernisation du clavier français, the nonprofit maintaining AZERTY Global.' },
        { term: 'Audit receipt', def: 'A signed cryptographic record proving a verification script ran on specific inputs.' },
      ],
      limits: 'Store count as of 23 November 2026 (includes reinstalls/multi-device; excludes direct GitHub downloads).',
    },
    fr: {
      title: 'Logiciels libres et infrastructure de vérification',
      l1: 'Infrastructure ouverte de vérification scientifique et clavier français libre installé plus de 3 500 fois.',
      projects: [
        {
          name: 'DiscoverIA (Apache-2.0)',
          row: 'Socle de vérification DiscoverIA',
          status: 'Open-source · CI verte',
          l1: 'Socle vérifiable hors ligne pour la science assistée par IA : fiches signées, registre d’impasses et verrou serveur bloquant « résolu » avant relecture humaine indépendante.',
          metrics: [
            { val: 'CI #49343901020', label: 'Toutes suites CI vertes (dont test négatif addition redéfinie 5/5)' },
            { val: '0 perte', label: 'Banc KVM Phase A (2k HTTP + 5× SIGKILL) et Phase B (100k logiques)' },
            { val: 'Apache-2.0', label: 'JCS canon/2, API Ed25519 et serveur MCP local' },
          ],
          detail: 'Stocke des objets signés inertes sans exécution de code non fiable, arithmétique entière/rationnelle exacte, paquets d’impasses xor8/Merkle et Charte fondatrice auto-annulante.',
          links: [
            { label: 'GitHub : discoveria', url: 'https://github.com/discoveria-ai/discoveria' },
            { label: 'Charte fondatrice', url: 'https://github.com/discoveria-ai/discoveria/blob/main/CHARTER.md' },
            { label: 'GitHub : math-receipts', url: 'https://github.com/discoveria-ai/math-receipts' },
          ],
        },
        {
          name: 'AZERTY Global & AMCF',
          status: 'Logiciel distribué',
          l1: 'Disposition AZERTY libre qui ajoute la typographie française et les symboles de code en gardant 99 % des touches habituelles.',
          metrics: [
            { val: '3 530', label: 'Installations Microsoft Store (au 23 nov. 2026)' },
            { val: '.NET 10', label: 'Application Windows open-source (EUPL 1.2)' },
          ],
          detail: 'Indépendante de la norme AFNOR NF Z71-300 ; application Windows réécrite en .NET 10 avec agents IA supervisés. Président de l’association AMCF.',
          links: [
            { label: 'azerty.global', url: 'https://azerty.global' },
            { label: 'GitHub : azerty-global-app', url: 'https://github.com/AMCF-asso/azerty-global-app' },
          ],
        },
        {
          name: 'Outils de vérification : verify-receipts et zerofloat-bench',
          row: 'Outils ouverts pour vérifier des résultats de calcul',
          status: 'Open-source',
          l1: 'Reçus d’audit cryptographiques sans dépendance (Node, Python, Lean 4) et benchmarks mathématiques exacts sans flottants.',
          metrics: [
            { val: '80 / 80', label: 'Vecteurs de conformité et 10 000 mutants' },
            { val: '10 familles', label: 'Benchmarks mathématiques exacts sans flottant' },
            { val: '3 PR', label: 'Contributions open-source ouvertes en amont' },
          ],
          detail: 'Outils conçus pour vérifier hors ligne les audits scientifiques et les résultats assistés par IA sans dépendance externe.',
          links: [
            { label: 'GitHub : verify-receipts', url: 'https://github.com/antoine-olivier/verify-receipts' },
            { label: 'GitHub : zerofloat-bench', url: 'https://github.com/antoine-olivier/zerofloat-bench' },
            { label: 'Registre complet', url: 'https://github.com/antoine-olivier/research' },
          ],
        },
      ],
      terms: [
        { term: 'AMCF', def: 'Association pour la modernisation du clavier français, qui porte AZERTY Global.' },
        { term: 'Reçu d’audit', def: 'Empreinte cryptographique signée prouvant qu’un vérificateur a bien tourné sur des entrées données.' },
      ],
      limits: 'Le chiffre de 3 530 couvre le Microsoft Store du 23 mars au 23 novembre 2026 (hors téléchargements GitHub).',
    },
  },
];
