// Interface strings of the home page, in English (/) and French (/fr/) (issue #54). The project data stays in
// English in src/data/; its French text is in src/i18n/fr.ts. Images are the same in both languages.

export type Lang = 'en' | 'fr';

/** Home page of each language; the flag switch links between them. */
export const homePath: Record<Lang, string> = { en: '/', fr: '/fr/' };

export const ui = {
  en: {
    title: 'François G.: cloud platforms, platform engineering and agentic engineering',
    description:
      'François G., Group Cloud Center of Excellence Lead and Head of Platform Engineering: multicloud platforms ' +
      '(Google Cloud, AWS, Alibaba Cloud) and internal developer platforms. Projects: the Belayline agentic harness, ' +
      'a Claude Code skills registry, a guarded Gmail MCP toolkit, GCP Backstage Plugins (Apigee X, Gemini Code ' +
      'Assist, Looker, APIs, spend), the SwiftHFR, Crédit Immo and Kadbix iOS apps, Wealth Manager SH, a self-hosted ' +
      'personal wealth suite (Powens aggregator backend and iPhone app), ArtCraft contributions and homelab tools.',
    newTab: '(opens in a new tab)',
    onGitHubNewTab: 'on GitHub (opens in a new tab)',
    language: 'Language',
    profiles: 'Profiles',
    sectionsNav: 'Sections',
    nav: { harness: 'Agentic', enterprise: 'Enterprise', ios: 'iOS apps', wealth: 'Wealth', artcraft: 'ArtCraft', homelab: 'Homelab', cv: 'CV' },
    sections: {
      harness: { eyebrow: 'Agentic engineering', title: 'How I build' },
      enterprise: {
        eyebrow: 'Enterprise grade',
        title: 'GCP Backstage Plugins',
        introBefore: 'An',
        introLink: 'open-source suite',
        introAfter:
          'of Backstage plugins for Google Cloud governance: self-service with guardrails inside the internal ' +
          'developer portal, shadow mode first, and ready for a coding agent to integrate.',
      },
      ios: { eyebrow: 'iOS apps', title: 'Native on iPhone' },
      wealth: {
        eyebrow: 'Self-hosted personal wealth suite',
        title: 'Wealth Manager SH',
        intro:
          'Your bank data on your own hardware: a backend you run at home aggregates your accounts through Powens, ' +
          'and an iPhone app reads it over mTLS. No third-party server keeps your finances.',
      },
      artcraft: {
        eyebrow: 'Contributing',
        title: 'ArtCraft Crafting Apps',
        intro:
          'builds the Crafting Apps: free, open-source creative tools, each written from scratch in pure Rust. The ' +
          'projects are theirs; I contribute to the suite, app after app.',
      },
      homelab: {
        eyebrow: 'Homelab grade',
        title: 'Small office, home lab',
        intro: 'Tools for the Mac, the NAS and the network at home, built with the same rigour.',
      },
      deprecated: {
        eyebrow: 'Deprecated',
        title: 'Superseded',
        intro: 'Kept for reference; the work goes on in the projects above.',
      },
    },
    featured: {
      statement: 'The harness behind my work: every project on this page is built with it.',
      brings: 'What it brings',
      view: (name: string) => `View ${name} on GitHub`,
    },
    technologies: 'Technologies',
    lead: { story: 'The story', figures: 'Key figures', link: 'Swift rewrite on GitHub' },
    app: {
      website: 'Website',
      source: 'Source',
      support: 'Support',
      privacy: 'Privacy',
      features: 'Features',
      inLanguage: (language: string) => ` (${language})`,
      note: (language: string) => `The app and its site are in ${language}.`,
      screenshots: (name: string) => `${name} on the App Store: screenshots`,
      tiles: (name: string) => `${name}: the app's cards`,
    },
    project: { testflight: 'Join the TestFlight' },
    craft: { contributor: 'Contributor', inProgress: 'In progress' },
    footerSource: 'Source on GitHub',
    stars: (n: number) => (n === 1 ? '1 star on GitHub' : `${n.toLocaleString('en-US')} stars on GitHub`),
    numberLocale: 'en-US',
  },
  fr: {
    title: 'François G. : plateformes cloud, platform engineering et ingénierie agentique',
    description:
      'François G., Group Cloud Center of Excellence Lead et Head of Platform Engineering : plateformes multicloud ' +
      '(Google Cloud, AWS, Alibaba Cloud) et plateformes développeurs internes. Projets : le harnais agentique ' +
      'Belayline, un registre de skills Claude Code, une boîte à outils Gmail MCP sous garde-fous, les GCP Backstage ' +
      'Plugins (Apigee X, Gemini Code Assist, Looker, API, dépenses), les apps iOS SwiftHFR, Crédit Immo et Kadbix, ' +
      'Wealth Manager SH, une suite patrimoniale auto-hébergée (backend agrégateur Powens et app iPhone), des ' +
      'contributions à ArtCraft et des outils homelab.',
    newTab: '(s’ouvre dans un nouvel onglet)',
    onGitHubNewTab: 'sur GitHub (s’ouvre dans un nouvel onglet)',
    language: 'Langue',
    profiles: 'Profils',
    sectionsNav: 'Rubriques',
    nav: { harness: 'Agentique', enterprise: 'Entreprise', ios: 'Apps iOS', wealth: 'Patrimoine', artcraft: 'ArtCraft', homelab: 'Homelab', cv: 'CV' },
    sections: {
      harness: { eyebrow: 'Ingénierie agentique', title: 'Ma façon de travailler' },
      enterprise: {
        eyebrow: 'Pour l’entreprise',
        title: 'GCP Backstage Plugins',
        introBefore: 'Une',
        introLink: 'suite open source',
        introAfter:
          'de plugins Backstage pour gouverner Google Cloud : du libre-service encadré, directement dans le portail ' +
          'développeurs interne, d’abord en mode observation, et qu’un agent de code peut intégrer chez vous.',
      },
      ios: { eyebrow: 'Apps iOS', title: 'Du natif sur iPhone' },
      wealth: {
        eyebrow: 'Suite patrimoniale auto-hébergée',
        title: 'Wealth Manager SH',
        intro:
          'Vos données bancaires restent chez vous : un backend hébergé à la maison agrège vos comptes via Powens, et ' +
          'une app iPhone les consulte en mTLS. Aucun serveur tiers ne détient vos finances.',
      },
      artcraft: {
        eyebrow: 'J’y contribue',
        title: 'ArtCraft Crafting Apps',
        intro:
          'développe les Crafting Apps : des outils de création gratuits et open source, tous écrits de zéro en pur ' +
          'Rust. Les projets sont les leurs ; j’apporte ma pierre, une app après l’autre.',
      },
      homelab: {
        eyebrow: 'Pour la maison',
        title: 'Bureau et labo à la maison',
        intro: 'Des outils pour le Mac, le NAS et le réseau de la maison, faits avec la même exigence.',
      },
      deprecated: {
        eyebrow: 'Archives',
        title: 'Remplacés',
        intro: 'Conservés pour mémoire : le travail se poursuit dans les projets plus haut.',
      },
    },
    featured: {
      statement: 'Le harnais qui encadre tout mon travail : chaque projet de cette page en est issu.',
      brings: 'Ce qu’il apporte',
      view: (name: string) => `Voir ${name} sur GitHub`,
    },
    technologies: 'Technologies',
    lead: { story: 'Les étapes', figures: 'En chiffres', link: 'La réécriture Swift sur GitHub' },
    app: {
      website: 'Site',
      source: 'Code source',
      support: 'Assistance',
      privacy: 'Confidentialité',
      features: 'Fonctionnalités',
      inLanguage: () => '',
      note: () => 'L’app et son site sont en français.',
      screenshots: (name: string) => `${name} sur l’App Store : captures d’écran`,
      tiles: (name: string) => `${name} : les cartes de l’app`,
    },
    project: { testflight: 'Rejoindre la bêta TestFlight' },
    craft: { contributor: 'Contributeur', inProgress: 'En cours' },
    footerSource: 'Code source sur GitHub',
    stars: (n: number) => (n === 1 ? '1 étoile sur GitHub' : `${n.toLocaleString('fr-FR')} étoiles sur GitHub`),
    numberLocale: 'fr-FR',
  },
} as const;

export type UI = (typeof ui)[Lang];
