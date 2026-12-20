// French text of the home page data (issue #54): one entry per item of src/data/ (key = its `name`), holding only
// the visible text that changes. Images, links, technologies and alt texts are not translated (maintainer,
// 2026-12-20: "just the texts"). An item or field missing here keeps its English text.

import type { Lang } from './ui';

type Text = Record<string, unknown>;

export const fr: Record<string, Text> = {
  // Profile (src/data/profile.ts)
  'François G.': {
    role: 'Group Cloud Center of Excellence Lead & Head of Platform Engineering',
    bio: [
      'Je conçois des plateformes multicloud sur Google Cloud, AWS et Alibaba Cloud, ainsi que la plateforme ' +
        'développeurs interne qui permet aux ingénieurs, et désormais à leurs agents IA, de livrer sereinement, à ' +
        'grande échelle.',
      'Dix ans de SRE à tenir des systèmes critiques debout, puis à diriger les équipes qui s’en chargent : une ' +
        'décennie d’équipes internationales, entre l’Europe, le Moyen-Orient et l’Inde.',
      'Je mène des transformations qui vont au bout : une cible claire, des résultats mesurables, et des plateformes ' +
        'que les équipes adoptent d’elles-mêmes.',
    ],
    links: [{ label: 'Me contacter' }],
  },

  // Agentic engineering (src/data/projects.ts)
  Belayline: {
    description:
      'Un harnais ouvert et versionné pour développer avec des agents de code : la même méthode, les mêmes ' +
      'garde-fous, les mêmes leçons et les mêmes contrôles dans chaque dépôt, quel que soit l’agent (Claude Code, ' +
      'Codex, Cursor, Gemini CLI, Copilot, Aider). Le contexte vit dans le dépôt, pas dans la tête de l’agent.',
    highlights: [
      'Intention et TDD',
      'Issues → lots → PR',
      'Revues contradictoires',
      'Conformité à la carte',
      'FinOps et budget CI',
      'Tableau de bord du flux',
    ],
  },
  'claude-skills': {
    description:
      'Mes skills Claude Code réutilisables, réunis dans une marketplace de plugins, un plugin par famille : ' +
      'publier une app sur l’App Store de A à Z, lancer un dépôt et soigner son référencement, appliquer un même ' +
      'style à tous les README, transmettre des secrets, faire le ménage dans un vieux dépôt. Chaque skill est ' +
      'contrôlé selon la spécification Agent Skills, et son déclenchement testé en CI.',
  },
  'gcp-inbox-butler': {
    description:
      'Une boîte à outils Gmail sous garde-fous, pour les agents IA comme pour les humains, sur votre propre client ' +
      'OAuth Google Cloud : rechercher et lire, récupérer les pièces jointes, rédiger des brouillons, classer par ' +
      'libellés, gérer les filtres comme du code. Bibliothèque, CLI ou serveur MCP. Elle n’envoie rien et ne ' +
      'supprime rien : une liste blanche d’appels l’en empêche.',
  },

  // iOS apps
  'Swift rewrite': {
    name: 'Réécriture Swift',
    subtitle: 'L’app du forum hardware.fr, de la réécriture en Swift jusqu’à HFR β',
    role: 'Lead de la réécriture',
    description:
      'Je pilote la réécriture de l’app communautaire du forum HFR (Super HFR+ sur l’App Store), de l’Objective-C ' +
      'vers du Swift et du SwiftUI natifs, et je la prolonge avec HFR β, une app à part entière. Chaque changement ' +
      'passe par une chaîne CI et sécurité : CodeQL, revue des dépendances, détection de secrets, CodeRabbit.',
    steps: [
      {
        title: 'Un moteur réécrit d’Objective-C en Swift',
        text: 'HFRKit : un moteur sans interface, en cinq modules aux frontières strictes, validé par des tests ' +
          'différentiels face aux parseurs de l’ancienne app.',
      },
      {
        title: 'L’UI et l’UX portées à l’identique',
        text: 'Une interface SwiftUI qui reprend l’ancienne app trait pour trait, proposée à Super HFR+ pour sa ' +
          'prochaine version native.',
      },
      {
        title: 'Des allers-retours maîtrisés entre les deux apps',
        text: 'Les deux apps partagent le moteur jusqu’à un point de fork commun. Aucune synchro automatique : une ' +
          'évolution du moteur ne passe de l’une à l’autre que par choix, portée dans un sens ou dans l’autre, une ' +
          'à une.',
        link: { label: 'Règles en cours de rédaction' },
      },
      {
        title: 'HFR β, une app à part entière',
        text: 'Sa propre fiche sur l’App Store, pour explorer de nouvelles pistes d’UI et d’UX sans toucher à ' +
          'Super HFR+.',
      },
    ],
    facts: [
      { value: '~155k', label: 'lignes de Swift, dont plus de la moitié de tests' },
      { value: '5 000+', label: 'tests Swift Testing' },
      { value: '830+', label: 'pull requests à mon nom, mergées' },
      { value: '96 %', label: 'des pull requests mergées du dépôt' },
    ],
    notes: [
      'Gratuite, non commerciale (PolyForm Noncommercial) et faite par des bénévoles.',
      'Les jalons M1 (MVP), M2 (lire et répondre) et M3 (moteur) sont bouclés ; M4 (version finale, App Store) en ' +
        'est à 95 %.',
    ],
  },
  'Crédit Immo': {
    tagline: 'Le simulateur de crédit immobilier qui fait le calcul de votre banque, avant votre rendez-vous.',
    features: [
      'Capacité d’emprunt',
      'Mensualités',
      'Règle des 35 % (HCSF)',
      'Taux d’usure',
      'Achat sur plan (VEFA)',
      'Salaire brut → net',
      'Rachat de crédit',
    ],
  },
  'HFR β': {
    tagline:
      'L’app iOS du forum HardWare.fr (HFR), réécrite de zéro en Swift et SwiftUI : lire, répondre, échanger en ' +
      'messages privés. Ni publicité, ni pistage, ni statistiques d’usage.',
    features: ['Swift · SwiftUI', 'Lecture des sujets', 'Brouillons jamais perdus', 'Messages privés', 'Thèmes et icônes', 'Aucun pistage'],
  },
  Kadbix: {
    status: 'Développement en cours',
    tagline:
      'Un gestionnaire de mots de passe KeePass gratuit et open source pour iPhone et iPad, puis Mac : du Swift ' +
      'natif, le format KDBX 4.x implémenté d’après sa spécification officielle, et des enregistrements qui ' +
      'fusionnent au lieu d’écraser. Pas d’abonnement, pas de pistage.',
    features: ['KDBX 4.1', 'Clean room', 'Enregistrements sûrs', 'Aucun pistage', 'MPL-2.0'],
  },

  // Enterprise grade
  'Apigee X Explorer': {
    status: 'Pré-alpha',
    description:
      'Explorer, auditer et assainir une plateforme Apigee X à grande échelle : tous les proxies dans une seule ' +
      'matrice, environnement par environnement, les écarts avec votre infrastructure as code, et les endpoints que ' +
      'plus personne n’appelle. En lecture seule sur Apigee.',
  },
  'GCA License Manager': {
    status: 'Pré-alpha',
    description:
      'Gérer à grande échelle les licences nominatives Gemini Code Assist : demandes en libre-service contrôlées ' +
      'dans votre annuaire, liste d’attente équitable, renouvellements de commande rapprochés de Google, sièges ' +
      'inactifs récupérés, vues d’audit et FinOps. Démarrage en mode observation.',
  },
  'Looker Core Admin': {
    status: 'Pré-alpha',
    description:
      'Gouverner les accès et les sièges Looker (Google Cloud core) : libre-service via le Scaffolder, accès gérés ' +
      'uniquement par Google Groups, plafonds de sièges avec file d’attente, sièges inactifs récupérés après ' +
      'préavis, écarts et coûts par équipe.',
  },
  'API Allowlist': {
    status: 'Prévu',
    description:
      'Activer les API Google Cloud en libre-service, mais dans les règles, via GitOps : un catalogue d’API ' +
      'autorisées, restreintes, interdites ou verrouillées, un tableau de bord par projet, chaque changement en ' +
      'merge request relue vers Terraform, avec dérogations, détection des écarts et audit.',
  },
  'Spend Protection': {
    status: 'Prévu',
    description:
      'Le FinOps Google Cloud depuis Backstage : budgets de projet en libre-service, alertes de dérapage et de ' +
      'croissance brutale tirées de l’export de facturation BigQuery, et plafonds de dépense réversibles, avec ' +
      'garde-fous, audit et mode observation.',
  },
  'GCP Core': {
    status: 'Prévu',
    description:
      'Le socle commun de la suite : authentification ADC et Workload Identity, qui a le droit de lire ou de ' +
      'configurer quel projet Google Cloud, intégrations ITSM et GitOps, annuaire, notifications, écritures en mode ' +
      'observation, audit et kit React.',
  },

  // Wealth Manager SH
  'Self-hosted backend': {
    name: 'Backend auto-hébergé',
    description:
      'L’agrégation bancaire chez vous, sur votre matériel : un seul conteneur Docker, avec votre propre clé ' +
      'Powens. Il reçoit les webhooks Powens signés HMAC, conserve comptes, opérations et placements dans SQLite, ' +
      'et les sert en mTLS à l’app iPhone. Vos secrets ne quittent jamais votre machine.',
  },
  'iPhone app': {
    name: 'App iPhone',
    description:
      'Le client SwiftUI, léger, du backend auto-hébergé : un certificat client mTLS, et aucun secret bancaire sur ' +
      'le téléphone.',
  },

  // ArtCraft
  LightCraft: {
    contribution: '18 PR mergées, plus de 100 commits',
    description:
      'Photothèque et développement raw : une chambre noire complète dans une app native, où chaque réglage reste ' +
      'non destructif. macOS, Windows, Linux et web.',
  },
  PdfCraft: {
    contribution: 'Mon chantier du moment',
    description:
      'Lire et modifier des PDF : un rendu fidèle de toutes les écritures et des transparences, des enregistrements ' +
      'qui préservent toujours le fichier d’origine, sans compte ni télémétrie.',
  },

  // Homelab grade
  'SoHo Monitor': {
    tagline:
      'Un moniteur natif dans la barre des menus, pensé pour un petit bureau : l’espace disque selon vos propres ' +
      'catégories, le CPU et la mémoire en direct, et la consommation de votre forfait Claude, sur un panneau ' +
      'Liquid Glass.',
    features: ['Disque par catégorie', 'CPU et mémoire', 'Conso Claude', 'Config en YAML', 'macOS 26'],
  },
  'seed-box': {
    description:
      'Le poste de pilotage d’une seedbox qBittorrent, cross-seed et Prowlarr : vérifier que toute votre ' +
      'bibliothèque est bien partagée sur chaque tracker, puis régler en un clic doublons, correspondances ratées ' +
      'et torrents à l’arrêt. Un seul conteneur.',
  },
  'SoHo-agent-relay': {
    description:
      'Un agent Claude Code qui veille en permanence sur un vieux NAS, piloté depuis votre téléphone : un conteneur ' +
      'durci et encadré (hooks de contrôle, GitHub uniquement par PR, API réseau surtout en lecture), qui demande ' +
      'votre accord avant toute action risquée.',
  },
  'activity-cheatmap': {
    description:
      'Dessiner du pixel art, des dégradés ou du texte sur votre graphe de contributions GitHub à coups de commits ' +
      'antidatés, depuis une CLI interactive avec aperçu en direct.',
  },

  // Deprecated
  'GCA License Portal': {
    status: 'Abandonné',
    description:
      'Des licences Gemini Code Assist en libre-service pour une organisation Google Cloud : un employé éligible ' +
      'obtient son siège en quelques secondes, les sièges inutilisés retournent dans le pot commun, les ' +
      'administrateurs gardent la main et Google reste la référence.',
    next: 'Remplacé par GCA License Manager : le même parcours, sous forme de plugin Backstage.',
  },
};

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** Overlays `over` on `base`: objects field by field, arrays of objects item by item, anything else replaced. */
function overlay<T>(base: T, over: unknown): T {
  if (over === undefined) return base;
  if (Array.isArray(base) && Array.isArray(over)) {
    if (base.length && isObject(base[0])) return base.map((b, i) => overlay(b, over[i])) as T;
    return over as T;
  }
  if (isObject(base) && isObject(over)) {
    const out: Record<string, unknown> = { ...base };
    for (const [k, v] of Object.entries(over)) out[k] = overlay(base[k], v);
    return out as T;
  }
  return over as T;
}

/** The item with its text in `lang`; English items are returned as they are. */
export function localize<T extends { name: string }>(item: T, lang: Lang): T {
  if (lang === 'en') return item;
  return overlay(item, fr[item.name]);
}
