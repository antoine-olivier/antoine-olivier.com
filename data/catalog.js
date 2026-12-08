// Verified public catalog for antoine-olivier.com (as of 2026-12-08).
// 6 curated bell jars grouping 14 verified public projects.
// Strict 3-level readability contract:
//   L1 (card & dialog top): plain language, 1 sentence, zero undefined acronyms.
//   L2 (dialog): bounded metrics, defined technical terms, honest scope & limits.
//   L3 (links): primary repositories, Zenodo DOIs, PRs, reference tables.

export const AS_OF = '2026-12-08';

export const UI = {
  en: {
    skip: 'Skip to bell-jar cabinet',
    name: 'Antoine Olivier',
    subtitle: 'Independent researcher · AI safety, independent audits, formal math & open-source tools. Click any bell jar.',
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
      projectsLabel: 'Verified work inside this jar',
      termsLabel: 'Key terms defined',
      limitsLabel: 'Scope & limits',
      copyLink: 'Copy direct link',
      copied: 'Copied',
    },
    footer: {
      roleLine: 'All 116 public entries (including negative and superseded results) in the',
      registerLink: 'public research register',
      asOf: 'Verified Dec 8, 2026',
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
    subtitle: 'Chercheur indépendant · Sûreté IA, audits indépendants, preuves formelles et logiciels libres. Clique sur une cloche.',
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
      projectsLabel: 'Travaux vérifiés dans cette cloche',
      termsLabel: 'Termes expliqués',
      limitsLabel: 'Périmètre et limites',
      copyLink: 'Copier le lien',
      copied: 'Copié',
    },
    footer: {
      roleLine: 'Les 116 entrées publiques (y compris les résultats négatifs ou dépassés) dans le',
      registerLink: 'registre public de recherche',
      asOf: 'Vérifié le 8 déc. 2026',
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
    badge: { en: '4 studies', fr: '4 études' },
    shortTitle: { en: 'AI Agent Safety', fr: 'Sûreté des agents IA' },
    en: {
      title: 'AI Safety & Agent Control',
      l1: 'Empirical tests showing where AI safety monitors fail on secret leaks, code review, and hidden agent refusals.',
      projects: [
        {
          name: 'Stopping covert data leaks (smuggle-graph v1.1.0)',
          status: 'Public study',
          l1: 'A fast rule-based firewall blocked 60 out of 60 covert data leaks where an AI reviewer missed every single one.',
          metrics: [
            { val: '60 / 60', label: 'Benign tasks passed & leaks blocked' },
            { val: '0.092 ms', label: 'Firewall p95 latency' },
            { val: '0 / 50', label: 'Haiku 4.5 trajectory judge at 0% FPR' },
          ],
          detail: 'Sealed 120-pair (240-case) benchmark and 894 live API calls across 4 model families. Stripping obvious keywords drops AI monitors to zero detections while causal provenance blocks every leak.',
          links: [{ label: 'GitHub: smuggle-graph', url: 'https://github.com/antoine-olivier/smuggle-graph' }],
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
      l1: 'Tests empiriques montrant où les garde-fous IA échouent face aux fuites de données, à la revue de code et aux refus cachés.',
      projects: [
        {
          name: 'Bloquer les fuites cachées (smuggle-graph v1.1.0)',
          status: 'Étude publique',
          l1: 'Un pare-feu fondé sur l’origine des données a bloqué 60 fuites sur 60 là où un juge IA n’en a détecté aucune.',
          metrics: [
            { val: '60 / 60', label: 'Tâches légitimes réussies et fuites bloquées' },
            { val: '0,092 ms', label: 'Latence p95 du pare-feu' },
            { val: '0 / 50', label: 'Juge trajectoire Haiku 4.5 à 0 % FPR' },
          ],
          detail: 'Banc scellé de 120 paires (240 cas) et 894 appels API sur 4 familles de modèles : le suivi d’origine bloque chaque fuite sans nuire à l’usage normal.',
          links: [{ label: 'GitHub : smuggle-graph', url: 'https://github.com/antoine-olivier/smuggle-graph' }],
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
    badge: { en: '3 audits', fr: '3 audits' },
    shortTitle: { en: 'AI & Benchmark Audits', fr: 'Audits IA & Benchmarks' },
    en: {
      title: 'Independent Audits of AI Models & Benchmarks',
      l1: 'Auditing major public AI benchmarks, DeepMind verifiers, and Google biology models to find and patch silent errors.',
      projects: [
        {
          name: 'NeurIPS 2025 HARDMath2 full audit',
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
          status: 'Open PR #39',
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
          status: 'Disclosed (HF)',
          l1: 'All 13 gene-expression decoders in Google’s CellGemma model invert the sign of top-ranked gene tokens; disclosed with two open patches.',
          metrics: [
            { val: '13 / 13', label: 'Decoders inverting +GENE tail sign' },
            { val: 'Dec 4, 2026', label: 'Disclosed on Hugging Face + 2 Apache-2.0 patches' },
          ],
          detail: 'Independently confirmed twice inside training distribution (rank 450/1,135 on sci-Plex), with an interactive web explorer.',
          links: [
            { label: 'GitHub: ai-safety-cellgemma-xray', url: 'https://github.com/antoine-olivier/ai-safety-cellgemma-xray' },
            { label: 'Web explorer', url: 'https://antoine-olivier.github.io/ai-safety-cellgemma-xray/' },
            { label: 'Hugging Face disclosure', url: 'https://huggingface.co/google/cellgemma-e4b/discussions/9#6b12b9825201d74306011111' },
          ],
        },
      ],
      terms: [
        { term: 'Reference-key error', def: 'A mistake in a benchmark’s official answer key that penalizes correct solutions.' },
        { term: 'Numerical soundness defect', def: 'A floating-point or checking bug where a verifier could accept an invalid result.' },
      ],
      limits: 'PR #39, HARDMath2 author adjudication, and CellGemma maintainer responses are currently pending upstream review.',
    },
    fr: {
      title: 'Audits indépendants de modèles et benchmarks IA',
      l1: 'Contrôle de grands benchmarks publics, des vérificateurs DeepMind et du modèle biologique CellGemma pour corriger les erreurs silencieuses.',
      projects: [
        {
          name: 'Audit intégral de NeurIPS 2025 HARDMath2',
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
          status: 'PR #39 ouverte',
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
          status: 'Signalé (HF)',
          l1: 'Les 13 décodeurs d’expression génique du modèle CellGemma inversent le signe en queue de liste ; signalé avec deux correctifs ouverts.',
          metrics: [
            { val: '13 / 13', label: 'Décodeurs inversant le signe +GENE' },
            { val: '4 déc. 2026', label: 'Signalé sur Hugging Face + 2 correctifs Apache-2.0' },
          ],
          detail: 'Confirmé deux fois dans la distribution d’entraînement (rang 450/1 135 sur sci-Plex), accompagné d’un explorateur web interactif.',
          links: [
            { label: 'GitHub : ai-safety-cellgemma-xray', url: 'https://github.com/antoine-olivier/ai-safety-cellgemma-xray' },
            { label: 'Explorateur web', url: 'https://antoine-olivier.github.io/ai-safety-cellgemma-xray/' },
            { label: 'Signalement Hugging Face', url: 'https://huggingface.co/google/cellgemma-e4b/discussions/9#6b12b9825201d74306011111' },
          ],
        },
      ],
      terms: [
        { term: 'Erreur de clé de référence', def: 'Faute dans le corrigé officiel d’un benchmark qui note faux un modèle pourtant juste.' },
        { term: 'Défaut de justesse numérique', def: 'Erreur d’arrondi ou de contrôle permettant à un vérificateur d’accepter une fausse solution.' },
      ],
      limits: 'La PR #39, la validation par les auteurs de HARDMath2 et la réponse amont sur CellGemma sont en attente de relecture.',
    },
  },
  {
    id: 'astronomy',
    image: './assets/specimens/gaia-dr4.webp',
    badge: { en: 'Gaia · NASA', fr: 'Gaia · NASA' },
    shortTitle: { en: 'Astronomy & Space Data', fr: 'Astronomie & Espace' },
    en: {
      title: 'Astronomy, Pre-Registered Protocols & Space Errata',
      l1: 'Testing Europe’s Gaia star catalog under a blind protocol, reporting 15 NASA catalog errors, and correcting my own star study.',
      projects: [
        {
          name: 'ESA Gaia DR4 v2 blind replication & refutations',
          status: 'Pre-registered',
          l1: 'Locked a gravity test 52 minutes before Europe’s star catalog opened, replicated every number bit-for-bit, and refuted 7 false AI claims.',
          metrics: [
            { val: '−52 min', label: 'Protocol timestamped before ESA release' },
            { val: '21 / 21', label: 'Bit-identical Google Colab replication checks' },
            { val: '7 refuted', label: 'False automated agent claims caught' },
          ],
          detail: 'Includes an automated checker for 35 ESA known issues (8/8 tests passing) and open community scripts.',
          links: [
            { label: 'Zenodo: Gaia DR4 note', url: 'https://doi.org/10.5281/zenodo.24832333' },
            { label: 'Zenodo: Blind protocol', url: 'https://doi.org/10.5281/zenodo.24745092' },
            { label: 'GitHub: gaia-dr4-community', url: 'https://github.com/discoveria-ai/gaia-dr4-community' },
          ],
        },
        {
          name: 'NASA Exoplanet Archive & TESS variable-star erratum',
          status: 'Acknowledged',
          l1: 'NASA acknowledged 15 catalog errors I reported, and I published a transparent correction lowering my own variable-star score from 81% to 30%.',
          metrics: [
            { val: '15 errata', label: 'Acknowledged by NASA (ticket EASD-3420)' },
            { val: '81% → 30%', label: 'Public self-correction on Zenodo' },
          ],
          detail: 'Also includes 1 confirmed exoplanet pipeline fix (TIC 160420269).',
          links: [
            { label: 'Zenodo: TESS v2 erratum', url: 'https://doi.org/10.5281/zenodo.24745865' },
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
      l1: 'Test du catalogue Gaia de l’ESA sous protocole aveugle, 15 erreurs signalées à la NASA et correction transparente de ma propre étude.',
      projects: [
        {
          name: 'ESA Gaia DR4 v2 : réplication aveugle et réfutations',
          status: 'Pré-enregistré',
          l1: 'Protocole verrouillé 52 minutes avant l’ouverture des données européennes, répliqué bit à bit, avec 7 fausses découvertes d’agents IA réfutées.',
          metrics: [
            { val: '−52 min', label: 'Protocole horodaté avant l’ouverture ESA' },
            { val: '21 / 21', label: 'Contrôles bit-identiques sur Google Colab' },
            { val: '7 réfutées', label: 'Fausses revendications d’agents IA écartées' },
          ],
          detail: 'Inclut un vérificateur des 35 problèmes connus de l’ESA (8/8 tests) et des scripts communautaires ouverts.',
          links: [
            { label: 'Zenodo : note Gaia DR4', url: 'https://doi.org/10.5281/zenodo.24832333' },
            { label: 'Zenodo : protocole aveugle', url: 'https://doi.org/10.5281/zenodo.24745092' },
            { label: 'GitHub : gaia-dr4-community', url: 'https://github.com/discoveria-ai/gaia-dr4-community' },
          ],
        },
        {
          name: 'Archive exoplanètes NASA et erratum TESS',
          status: 'Reconnu (NASA)',
          l1: 'La NASA a accusé réception de 15 erreurs de catalogue signalées, et j’ai publié un erratum abaissant mon propre score de 81 % à 30 %.',
          metrics: [
            { val: '15 errata', label: 'Accusés réception NASA (ticket EASD-3420)' },
            { val: '81 % → 30 %', label: 'Erratum public transparent sur Zenodo' },
          ],
          detail: 'Inclut également 1 correctif exoplanète confirmé (TIC 160420269).',
          links: [
            { label: 'Zenodo : erratum TESS v2', url: 'https://doi.org/10.5281/zenodo.24745865' },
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
    badge: { en: '5,570 lines', fr: '5 570 lignes' },
    shortTitle: { en: 'Formal Proofs (Lean 4)', fr: 'Preuves formelles (Lean 4)' },
    en: {
      title: 'Computer-Verified Mathematical Proofs in Lean 4',
      l1: 'Machine-checked proofs with zero skipped steps verified by the Lean 4 kernel and independent checkers.',
      projects: [
        {
          name: 'Strict Chen-Kitaev-Zhang Conjectures 1–3',
          status: 'Pending review',
          l1: 'Wrote a 5,570-line computer-checked proof with zero skipped steps for three open conjectures on permutation patterns.',
          metrics: [
            { val: '5,570 lines', label: 'Lean 4 formal proof code' },
            { val: '0 sorry', label: 'Zero unproven placeholders' },
          ],
          detail: 'Formalization of strict unimodality Conjectures 1–3 of Chen, Kitaev, and Zhang on separable permutations, archived on Zenodo.',
          links: [{ label: 'Zenodo DOI 10.5281/zenodo.24607138', url: 'https://doi.org/10.5281/zenodo.24607138' }],
        },
        {
          name: 'Riemann-zeta finite bounds (Comparator + nanoda)',
          status: 'Gate accepted',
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
      l1: 'Démonstrations formelles sans aucune étape sautée, contrôlées par le noyau Lean 4 et un second vérificateur indépendant.',
      projects: [
        {
          name: 'Conjectures strictes Chen-Kitaev-Zhang 1–3',
          status: 'Relecture en attente',
          l1: 'Rédaction d’une preuve formelle de 5 570 lignes sans aucune étape sautée pour trois conjectures sur les permutations.',
          metrics: [
            { val: '5 570 lignes', label: 'Code de preuve formelle Lean 4' },
            { val: '0 sorry', label: 'Aucun trou logique ni lemme admis' },
          ],
          detail: 'Formalisation des conjectures strictes d’unimodalité 1 à 3 de Chen, Kitaev et Zhang sur les permutations séparables, archivée sur Zenodo.',
          links: [{ label: 'Zenodo DOI 10.5281/zenodo.24607138', url: 'https://doi.org/10.5281/zenodo.24607138' }],
        },
        {
          name: 'Bornes finies de la fonction zêta (Comparator + nanoda)',
          status: 'Validé (Comparator)',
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
    badge: { en: '15 + 10 + 3', fr: '15 + 10 + 3' },
    shortTitle: { en: 'Math Reference Tables', fr: 'Tables de référence' },
    en: {
      title: 'Computational Records in International Math Tables',
      l1: 'Computational constructions accepted in Brouwer, Cohn, and OEIS tables, with every beaten record honestly tracked.',
      projects: [
        {
          name: 'Brouwer Constant-Weight Codes',
          status: '3 active / 15 accepted',
          l1: '15 lower bounds accepted in Andries Brouwer’s reference table (3 still listed as active, 12 since beaten).',
          metrics: [
            { val: '15 accepted', label: '3 active · 12 superseded (Dec 2026)' },
          ],
          detail: 'Independent arithmetic verifiers and archived certificates on Zenodo (DOI 10.5281/zenodo.23776838).',
          links: [
            { label: 'Brouwer table', url: 'https://aeb.win.tue.nl/codes/Andw.html' },
            { label: 'Zenodo 23776838', url: 'https://doi.org/10.5281/zenodo.23776838' },
          ],
        },
        {
          name: 'Henry Cohn Spherical Codes & Stealth Radius',
          status: 'Accepted in tables',
          l1: '10 spherical codes accepted (1 still active) plus 3 formal-dual stealthy configurations in dimensions 18, 28, and 30.',
          metrics: [
            { val: '3 stealthy', label: 'Listed on cohn.mit.edu/stealth (dim. 18, 28, 30)' },
            { val: '10 spherical', label: '1 active (14,76) · 9 superseded' },
          ],
          detail: 'Explicit formal duals for existing Bierbrauer–Edel and Vardy packings; preprint archived on hexagonmath.org/2611.00626v1.',
          links: [
            { label: 'Cohn stealth table', url: 'https://cohn.mit.edu/stealth' },
            { label: 'Spherical codes table', url: 'https://spherical-codes.org/' },
          ],
        },
        {
          name: 'OEIS Integer Sequences',
          status: 'Approved',
          l1: 'Two integer sequences (A277203 and A321911) extended with 5 approved certified terms.',
          metrics: [
            { val: '2 sequences', label: 'A277203 & A321911 (5 terms approved)' },
          ],
          detail: 'All negative and superseded mathematical results remain documented in the 116-entry public research register.',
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
      limits: '12/15 Brouwer bounds and 9/10 spherical codes have been superseded by newer records; the stealthy formal-duals preprint awaits human refereeing.',
    },
    fr: {
      title: 'Records calculatoires dans des tables mathématiques',
      l1: 'Constructions acceptées dans les tables de Brouwer, Cohn et l’OEIS, avec suivi transparent des records dépassés depuis.',
      projects: [
        {
          name: 'Codes à poids constant (table de Brouwer)',
          status: '3 actifs / 15 acceptés',
          l1: '15 bornes inférieures acceptées dans la table d’Andries Brouwer (3 encore actives, 12 dépassées depuis).',
          metrics: [
            { val: '15 acceptés', label: '3 actifs · 12 dépassés (déc. 2026)' },
          ],
          detail: 'Vérificateurs arithmétiques indépendants et certificats archivés sur Zenodo (DOI 10.5281/zenodo.23776838).',
          links: [
            { label: 'Table de Brouwer', url: 'https://aeb.win.tue.nl/codes/Andw.html' },
            { label: 'Zenodo 23776838', url: 'https://doi.org/10.5281/zenodo.23776838' },
          ],
        },
        {
          name: 'Codes sphériques et configurations furtives (Henry Cohn)',
          status: 'Accepté en tables',
          l1: '10 codes sphériques acceptés (1 encore actif) et 3 configurations furtives duales en dimensions 18, 28 et 30.',
          metrics: [
            { val: '3 furtives', label: 'Listées sur cohn.mit.edu/stealth (dim. 18, 28, 30)' },
            { val: '10 sphériques', label: '1 actif (14,76) · 9 dépassés' },
          ],
          detail: 'Duals formels explicites pour des empilements de Bierbrauer–Edel et Vardy ; préprint sur hexagonmath.org/2611.00626v1.',
          links: [
            { label: 'Table Cohn (stealth)', url: 'https://cohn.mit.edu/stealth' },
            { label: 'Table codes sphériques', url: 'https://spherical-codes.org/' },
          ],
        },
        {
          name: 'Suites d’entiers OEIS',
          status: 'Approuvé',
          l1: 'Deux suites d’entiers (A277203 et A321911) enrichies de 5 termes certifiés et approuvés.',
          metrics: [
            { val: '2 suites', label: 'A277203 et A321911 (5 termes approuvés)' },
          ],
          detail: 'L’ensemble des résultats négatifs ou dépassés reste archivé dans le registre public de 116 entrées.',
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
      limits: '12 bornes Brouwer sur 15 et 9 codes sphériques sur 10 ont été dépassés depuis ; le préprint furtivité attend une relecture humaine.',
    },
  },
  {
    id: 'software-tools',
    image: './assets/specimens/azerty-global.webp',
    badge: { en: '3,530 users', fr: '3 530 installs' },
    shortTitle: { en: 'Open-Source & Tools', fr: 'Logiciels & Outils' },
    en: {
      title: 'Shipped Open-Source Software & Agent Infrastructure',
      l1: 'Practical free software used by thousands, reusable coding-agent skills, and open verification infrastructure.',
      projects: [
        {
          name: 'AZERTY Global & AMCF',
          status: 'Shipped software',
          l1: 'Free enhanced French keyboard layout adding missing typography and coding symbols while keeping 99% of familiar keys.',
          metrics: [
            { val: '3,530', label: 'Microsoft Store installs (Mar–Nov 2026)' },
            { val: '.NET 10', label: 'Open-source Windows app (EUPL 1.2)' },
          ],
          detail: 'Independent of the AFNOR NF Z71-300 standard; Windows app rewritten in .NET 10 with supervised AI agents. President of the French nonprofit AMCF.',
          links: [
            { label: 'azerty.global', url: 'https://azerty.global' },
            { label: 'GitHub: azerty-global-app', url: 'https://github.com/AMCF-asso/azerty-global-app' },
          ],
        },
        {
          name: 'agent-skills, MedGemma 2 harness & DiscoverIA',
          status: 'Open-source',
          l1: '14 open-source skills for reliable coding agents, a 57-test medical AI safety harness, and an open verification registry.',
          metrics: [
            { val: '14 skills', label: 'Operational coding-agent skills' },
            { val: '57 tests', label: 'Passing checks on MedGemma 2 harness' },
            { val: '4 PRs', label: 'Open upstream open-source contributions' },
          ],
          detail: 'Built to make AI-assisted research resumable, verifiable, and protected by deterministic guard hooks. DiscoverIA registry is under construction.',
          links: [
            { label: 'GitHub: agent-skills', url: 'https://github.com/antoine-olivier/agent-skills' },
            { label: 'discoveria.ai', url: 'https://discoveria.ai' },
            { label: 'Research register (116)', url: 'https://github.com/antoine-olivier/research' },
          ],
        },
      ],
      terms: [
        { term: 'AMCF', def: 'Association pour la modernisation du clavier français, the nonprofit maintaining AZERTY Global.' },
        { term: 'Safety harness', def: 'Automated tests and guardrails wrapped around an AI model to verify its behavior.' },
      ],
      limits: 'Store count covers March 23 to November 23, 2026 (excludes direct GitHub downloads); DiscoverIA is under construction.',
    },
    fr: {
      title: 'Logiciels libres et outillage pour agents IA',
      l1: 'Un clavier français enrichi gratuit installé plus de 3 500 fois, 14 compétences pour agents de code et une infrastructure de vérification.',
      projects: [
        {
          name: 'AZERTY Global & AMCF',
          status: 'Logiciel distribué',
          l1: 'Disposition AZERTY libre qui ajoute la typographie française et les symboles de code en gardant 99 % des touches habituelles.',
          metrics: [
            { val: '3 530', label: 'Installations Microsoft Store (mars–nov. 2026)' },
            { val: '.NET 10', label: 'Application Windows open-source (EUPL 1.2)' },
          ],
          detail: 'Indépendante de la norme AFNOR NF Z71-300 ; application Windows réécrite en .NET 10 avec agents IA supervisés. Président de l’association AMCF.',
          links: [
            { label: 'azerty.global', url: 'https://azerty.global' },
            { label: 'GitHub : azerty-global-app', url: 'https://github.com/AMCF-asso/azerty-global-app' },
          ],
        },
        {
          name: 'agent-skills, harnais MedGemma 2 et DiscoverIA',
          status: 'Open-source',
          l1: '14 compétences open-source pour fiabiliser les agents de code, un harnais MedGemma 2 et un registre de vérification ouvert.',
          metrics: [
            { val: '14 skills', label: 'Compétences opérationnelles pour agents' },
            { val: '57 tests', label: 'Tests validés sur le harnais MedGemma 2' },
            { val: '4 PR', label: 'Contributions open-source ouvertes' },
          ],
          detail: 'Outillage conçu pour garder la recherche assistée par IA reprenable et contrôlée par des garde-fous déterministes. DiscoverIA est en construction.',
          links: [
            { label: 'GitHub : agent-skills', url: 'https://github.com/antoine-olivier/agent-skills' },
            { label: 'discoveria.ai', url: 'https://discoveria.ai' },
            { label: 'Registre complet (116)', url: 'https://github.com/antoine-olivier/research' },
          ],
        },
      ],
      terms: [
        { term: 'AMCF', def: 'Association pour la modernisation du clavier français, qui porte AZERTY Global.' },
        { term: 'Harnais de sûreté', def: 'Suite de tests automatisés et de garde-fous placés autour d’une IA pour vérifier son comportement.' },
      ],
      limits: 'Le chiffre de 3 530 couvre le Microsoft Store du 23 mars au 23 novembre 2026 (hors téléchargements GitHub) ; DiscoverIA est en construction.',
    },
  },
];
