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
      'Je construis des plateformes multicloud sur Google Cloud, AWS et Alibaba Cloud, et la plateforme interne ' +
        'qui permet aux ingénieurs, et désormais à leurs agents IA, de livrer en sécurité à grande échelle.',
      'Dix ans de SRE à maintenir des systèmes critiques en service, puis à diriger les équipes qui les maintiennent : ' +
        'une décennie d’équipes internationales en Europe, au Moyen-Orient et en Inde.',
      'Je mène des transformations qui aboutissent : une cible claire, des résultats mesurables, et des plateformes ' +
        'que les équipes choisissent vraiment d’utiliser.',
    ],
    links: [{ label: 'Me contacter' }],
  },

  // Agentic engineering (src/data/projects.ts)
  Belayline: {
    description:
      'Un harnais versionné et ouvert pour développer avec des agents de code : la même méthode, les mêmes ' +
      'garde-fous, leçons et contrôles dans chaque dépôt, pour tout agent (Claude Code, Codex, Cursor, Gemini CLI, ' +
      'Copilot, Aider). Le contexte vit dans le dépôt, pas dans l’agent.',
    highlights: [
      'Intention et TDD',
      'Issues → lots → PR',
      'Revues adverses',
      'Conformité modulaire',
      'FinOps et budget CI',
      'Tableau de bord du flux',
    ],
  },
  'claude-skills': {
    description:
      'Des skills Claude Code réutilisables dans une seule marketplace de plugins, un plugin par famille : ' +
      'publication App Store de bout en bout, amorçage de dépôt et SEO, un style maison pour les README, ' +
      'transmission de secrets et nettoyage de dépôts anciens. Chaque skill vérifié contre la spécification Agent ' +
      'Skills, avec des évaluations de déclenchement en CI.',
  },
  'gcp-inbox-butler': {
    description:
      'Une boîte à outils Gmail sécurisée pour les agents IA et les humains, sur votre propre client OAuth Google ' +
      'Cloud : recherche et lecture, pièces jointes, brouillons, libellés et filtres en code, via une bibliothèque, ' +
      'une CLI ou un serveur MCP. Elle n’envoie et ne supprime jamais rien, garanti par une liste blanche d’endpoints.',
  },

  // iOS apps
  'Swift rewrite': {
    name: 'Réécriture Swift',
    subtitle: 'L’app du forum hardware.fr, d’une réécriture Swift à HFR β',
    role: 'Lead, réécriture Swift',
    description:
      'Je pilote la réécriture de l’app communautaire du forum HFR (Super HFR+ sur l’App Store) d’Objective-C vers ' +
      'Swift et SwiftUI natifs, puis je la poursuis avec HFR β, une app à part. Une chaîne CI et sécurité sur chaque ' +
      'changement (CodeQL, revue des dépendances, détection de secrets, CodeRabbit).',
    steps: [
      {
        title: 'Réécriture du moteur, d’Objective-C à Swift',
        text: 'HFRKit, un moteur sans interface en cinq modules aux frontières imposées, vérifié par des tests ' +
          'différentiels contre les parseurs historiques.',
      },
      {
        title: 'Portage 1:1 de l’UI et de l’UX',
        text: 'Une interface SwiftUI à parité avec l’app historique, proposée à Super HFR+ pour sa prochaine version ' +
          'native.',
      },
      {
        title: 'Politique de back-port et de forward-port',
        text: 'Les deux apps partagent le moteur jusqu’à un point de fork commun. Pas de synchro automatique : chaque ' +
          'changement du moteur passe d’une app à l’autre volontairement, porté en arrière ou en avant un par un.',
        link: { label: 'Politique en cours de rédaction' },
      },
      {
        title: 'HFR β, une app à part',
        text: 'Sa propre fiche App Store, pour essayer de nouvelles directions d’UI et d’UX sans toucher à Super HFR+.',
      },
    ],
    facts: [
      { value: '~155k', label: 'lignes de Swift, dont plus de la moitié de tests' },
      { value: '5 000+', label: 'tests Swift Testing' },
      { value: '830+', label: 'de mes pull requests mergées' },
      { value: '96 %', label: 'des pull requests mergées du dépôt' },
    ],
    notes: [
      'Gratuite, non commerciale (PolyForm Noncommercial) et construite par des bénévoles.',
      'Les jalons M1 (MVP), M2 (lecture et réponse) et M3 (moteur) sont terminés, M4 (version finale, App Store) est ' +
        'à 95 %.',
    ],
  },
  'Crédit Immo': {
    tagline: 'Un simulateur de crédit immobilier français qui refait le calcul comme votre banque, avant le rendez-vous.',
    features: [
      'Capacité d’emprunt',
      'Mensualités',
      'Règle HCSF des 35 %',
      'Taux d’usure',
      'VEFA (sur plan)',
      'Salaire brut → net',
      'Rachat de crédit',
    ],
  },
  'HFR β': {
    tagline:
      'Une app iOS pour le forum HardWare.fr (HFR), réécrite de zéro en Swift et SwiftUI : lire, répondre, messages ' +
      'privés. Sans publicité, sans pistage, sans statistiques d’usage.',
    features: ['Swift · SwiftUI', 'Lecteur de sujets', 'Brouillons jamais perdus', 'Messages privés', 'Thèmes et icônes', 'Sans pistage'],
  },
  Kadbix: {
    status: 'Début du développement',
    tagline:
      'Un gestionnaire de mots de passe KeePass gratuit et open source pour iPhone et iPad, Mac ensuite : Swift ' +
      'natif, KDBX 4.x d’après la spécification officielle, des sauvegardes qui fusionnent au lieu d’écraser. Sans ' +
      'paywall, sans pistage.',
    features: ['KDBX 4.1', 'Clean room', 'Sauvegardes sûres', 'Sans pistage', 'MPL-2.0'],
  },

  // Enterprise grade
  'Apigee X Explorer': {
    status: 'Pré-alpha',
    description:
      'Explorer, auditer et nettoyer une plateforme Apigee X à grande échelle : une matrice de chaque proxy à travers ' +
      'les environnements, l’écart avec votre infrastructure as code, et les endpoints que plus personne n’appelle. ' +
      'En lecture seule sur Apigee.',
  },
  'GCA License Manager': {
    status: 'Pré-alpha',
    description:
      'Les licences nominatives Gemini Code Assist à grande échelle : demandes en libre-service vérifiées contre ' +
      'votre annuaire, une liste d’attente équitable, renouvellements de commande rapprochés avec Google, ' +
      'récupération des sièges inactifs, vues d’audit et FinOps. Mode fantôme d’abord.',
  },
  'Looker Core Admin': {
    status: 'Pré-alpha',
    description:
      'Gouverner les accès et les sièges Looker (Google Cloud core) : libre-service via le Scaffolder, les Google ' +
      'Groups comme seul plan d’accès, plafonds de sièges avec liste d’attente FIFO, sièges inactifs récupérés avec ' +
      'préavis, dérive et coût par équipe.',
  },
  'API Allowlist': {
    status: 'Prévu',
    description:
      'Libre-service GitOps gouverné des API Google Cloud : un catalogue de liste blanche (autorisée, restreinte, ' +
      'interdite, verrouillée), un tableau de bord par projet, les changements en merge request revue vers ' +
      'Terraform, exceptions, détection de dérive et audit.',
  },
  'Spend Protection': {
    status: 'Prévu',
    description:
      'Le FinOps Google Cloud depuis Backstage : budgets de projet en libre-service, alertes de rythme et de ' +
      'croissance rapide depuis l’export de facturation BigQuery, et plafonds de dépense réversibles avec ' +
      'garde-fous, audit et mode fantôme.',
  },
  'GCP Core': {
    status: 'Prévu',
    description:
      'La fondation commune de la suite : authentification ADC et Workload Identity, qui peut lire ou configurer ' +
      'quel projet Google Cloud, intégrations ITSM et GitOps, annuaire, notifications, écritures fantômes, audit et ' +
      'un kit React.',
  },

  // Wealth Manager SH
  'Self-hosted backend': {
    name: 'Backend auto-hébergé',
    description:
      'L’agrégation bancaire sur votre propre matériel : un conteneur Docker que vous faites tourner chez vous avec ' +
      'votre propre clé Powens. Il reçoit les webhooks Powens signés HMAC, garde comptes, transactions et ' +
      'placements dans SQLite, et les sert en mTLS à l’app iPhone. Les secrets ne quittent jamais votre machine.',
  },
  'iPhone app': {
    name: 'App iPhone',
    description:
      'Client léger SwiftUI du backend auto-hébergé : certificat client mTLS, aucun secret bancaire sur le ' +
      'téléphone.',
  },

  // ArtCraft
  LightCraft: {
    contribution: '18 PR mergées, plus de 100 commits',
    description:
      'Photothèque et développeur raw : une chambre noire complète dans une app native, chaque réglage non ' +
      'destructif. macOS, Windows, Linux et web.',
  },
  PdfCraft: {
    contribution: 'J’y travaille en ce moment',
    description:
      'Lecteur et éditeur PDF : rendu fidèle des écritures du monde et de la transparence, des enregistrements qui ' +
      'ne perdent jamais les octets d’origine, sans compte et sans télémétrie.',
  },

  // Homelab grade
  'SoHo Monitor': {
    tagline:
      'Un moniteur natif dans la barre des menus pour un petit bureau : occupation disque selon vos propres ' +
      'catégories, CPU et mémoire en direct, et l’usage de votre forfait Claude, sur un panneau Liquid Glass.',
    features: ['Disque par catégorie', 'CPU et mémoire', 'Usage Claude', 'Config YAML', 'macOS 26'],
  },
  'seed-box': {
    description:
      'Plan de contrôle de seedbox pour qBittorrent, cross-seed et Prowlarr : vérifier que votre bibliothèque est ' +
      'partagée sur chaque tracker, puis corriger doublons, correspondances ratées et torrents arrêtés en un clic. ' +
      'Un seul conteneur.',
  },
  'SoHo-agent-relay': {
    description:
      'Un agent Claude Code toujours actif sur un vieux NAS, piloté depuis votre téléphone : un conteneur durci avec ' +
      'garde-fous (hooks de politique, GitHub en PR uniquement, API réseau surtout en lecture) qui demande avant ' +
      'toute action risquée.',
  },
  'activity-cheatmap': {
    description:
      'Dessiner du pixel art, des dégradés et du texte sur votre graphe de contributions GitHub avec des commits ' +
      'antidatés, depuis une CLI interactive avec aperçu en direct.',
  },

  // Deprecated
  'GCA License Portal': {
    status: 'Obsolète',
    description:
      'Licences Gemini Code Assist en libre-service pour une organisation Google Cloud : les employés éligibles ' +
      'obtiennent un siège en quelques secondes, les sièges inutilisés retournent au pool, les administrateurs ' +
      'gardent le contrôle, Google reste la source de vérité.',
    next: 'Remplacé par GCA License Manager, le même parcours sous forme de plugin Backstage.',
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
