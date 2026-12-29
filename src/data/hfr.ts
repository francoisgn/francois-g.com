// HFR β pages (src/pages/hfr/), in French like the app and the forum (issue #40). Texts taken from the app's validated
// App Store listing (fr-FR, francoisgn/ios-app_swift_HFR#622), except where the app's code at b356322e says otherwise
// (maintainer, 2026-12-18: the site says what the code does; each such line is marked). « HFR β » is the app's name, on
// TestFlight and on the App Store alike (maintainer, 2026-12-21): never present the app as a « version bêta ».
// App Store Connect links to these pages (marketing, support and privacy URLs): changing a URL means changing it there
// too.

import { apps } from './apps';

const app = apps.find((a) => a.name === 'HFR β');
if (!app) throw new Error('HFR β is missing from src/data/apps.ts');

export const hfr = {
  app,
  pages: [
    { href: '/hfr/', label: 'Présentation' },
    { href: '/hfr/assistance/', label: 'Assistance' },
    { href: '/hfr/confidentialite/', label: 'Confidentialité' },
  ],
  title: 'HFR β : le forum HardWare.fr sur iOS',
  description:
    'HFR β est une app iOS pour lire et participer au forum HardWare.fr (HFR), réécrite de zéro en Swift et ' +
    'SwiftUI. Pas de publicité, pas de traceur, pas d’analyse d’usage.',
  hero: {
    // Listing: first line of the description, then the subtitle, then the description's second paragraph.
    title: 'Un forum de 1997. Une app prête pour 2027.',
    lead: 'Le forum HardWare.fr sur iOS.',
    text:
      'HFR β est une app iOS pour lire et participer au forum HardWare.fr (HFR), réécrite de zéro en Swift et ' +
      'SwiftUI.',
    facts: ['iPhone et iPad', 'Sans publicité, sans traceur'],
  },
  // Gradient of the app icon (ios-app_swift_HFR, App/SwiftHFR/Icon-GLASS-H.icon/icon.json: #FFCD00 → #F29E00) run
  // into the HFR orange of the App Store visuals (#F2691C, docs/assets/appstore/README.md), for decoration. Text in the
  // gradient uses darker (light mode) or lighter (dark mode) shades of the same hues: contrast ≥ 5:1 on the page
  // background (#8F5A00 5.2:1 and #A8400C 5.5:1 on #f2f2f7; #FFCD00 14:1 and #FF9A5C 10:1 on #000).
  gradient: {
    from: '#FFCD00',
    to: '#F2691C',
    text: { light: ['#8F5A00', '#A8400C'], dark: ['#FFCD00', '#FF9A5C'] },
  },
  // The four sections of the listing's description, bullets unchanged.
  features: [
    {
      title: 'Lire',
      items: [
        'Catégories, sous-forums, sujets, favoris et drapeaux, avec une pagination fiable.',
        'Lecteur de sujet rapide, qui reprend où vous en étiez et ouvre un lien vers un message directement à la bonne page.',
        // Listing differs: third-party images always load by default; Wi-Fi / on-tap loading is an experimental
        // option (ios-app_swift_HFR, App/SwiftHFR/Experimental/ImageLoadingChoice/ImageLoadingChoice.swift:13-16,35-37 at
        // b356322e). Videos load on tap only (App/SwiftHFR/Reader/VideoPlayerSheet.swift:6-8).
        'Vidéos chargées seulement à la demande ; en option (Réglages › Expérimental), images chargées seulement en Wi-Fi ou seulement au toucher.',
        'Mode compact pour les listes et taille du texte réglable de 70 % à 130 %.',
      ],
    },
    {
      title: 'Personnaliser',
      items: [
        'Plusieurs thèmes — clair, sombre ou automatique.',
        'Icônes d’app au choix, dont une collection Liquid Glass.',
        'Super-favoris et smileys favoris par compte HFR.',
      ],
    },
    {
      title: 'Sécurité et vie privée',
      items: [
        'Le lecteur n’exécute aucun script du contenu des messages.',
        'Pas de publicité, pas de traceur, pas d’analyse d’usage.',
        // Listing says « identifiants »: the password is never stored, only the session cookies, in the Keychain
        // (Packages/HFRKit/Sources/HFRStorage/Accounts/CredentialStore.swift:4, KeychainCredentialStore.swift:83,111).
        'Mot de passe jamais enregistré : seule la session reste dans le trousseau de l’appareil.',
      ],
    },
    {
      title: 'Participer',
      items: [
        'Réponses avec brouillon enregistré pendant la frappe : un message n’est jamais perdu, même si l’app est fermée.',
        'Un envoi n’est annoncé comme réussi que si le forum le confirme.',
        'Messages privés : liste complète, nouveau MP, brouillon par destinataire.',
        'Smileys favoris, recherche de smileys, envoi d’images.',
      ],
    },
  ],
  // App Store creative assets, option C2 (ios-app_swift_HFR, docs/assets/appstore/creative/ at b356322e, #1073 there):
  // the product page header (3840 × 1646), resized to 1600 px WebP; the search results asset is on the home page card
  // (src/data/apps.ts). No screenshot exists yet (the captures of #1381 there are still to be taken).
  visuals: [
    {
      src: '/apps/hfr/product-page-header.webp',
      alt: 'HFR β : l’icône H dorée et le nom de l’app sur fond orange, « Un forum de 1997. Une app prête pour 2027. », ' +
        'à côté du smiley redface du forum et d’une page imprimée de ses catégories.',
      width: 1600,
      height: 686,
    },
  ],
  support: {
    // Issue forms of this repository; the HFR β forms and their relay to the app repository come with #41 (maintainer's
    // choice, 2026-12-18: relay, as Crédit Immo #19).
    newIssue: 'https://github.com/francoisgn/francois-g.com/issues/new/choose',
    // A contact without a GitHub account (maintainer, 2026-12-29): the one address the site shows in clear (CLAUDE.md).
    email: 'hfr@francois-g.com',
    // Each answer checked against francoisgn/ios-app_swift_HFR at b356322e (sources next to each item).
    faq: [
      {
        // LoginView.swift:38-47; HFREndpoint+Account.swift:12-20 (password only in the login POST to the forum);
        // CredentialStore.swift:4 (never stored); KeychainCredentialStore.swift:83,111; AccountsModel.swift:317-341.
        q: 'Comment me connecter à mon compte HFR ?',
        a: 'Avec votre pseudo et votre mot de passe du forum, comme sur le site. Le mot de passe n’est envoyé qu’à ' +
          'forum.hardware.fr, en HTTPS, et n’est jamais enregistré : seule la session (cookies du forum) est gardée ' +
          'dans le trousseau de l’appareil et n’est envoyée qu’aux sites de hardware.fr. Plusieurs comptes sont possibles ; « Déconnexion » efface la session de ' +
          'l’appareil.',
      },
      {
        // MPBackgroundScheduler.swift:12-28, MPCheckForum.swift:5-20 (background fetch, local notifications, no APNs);
        // MPNotificationPrompt.swift:6-27 (permission after login); SettingKey.swift:86-89 (interval, « Jamais »).
        q: 'Comment fonctionnent les notifications ?',
        a: 'Ce sont des notifications locales : quand iOS lui laisse la main en arrière-plan, l’app demande au forum ' +
          's’il y a de nouveaux messages privés et vous prévient. Aucun serveur de notifications n’est utilisé, et iOS ' +
          'décide du moment exact. L’autorisation est demandée une fois un compte connecté ; la fréquence (ou ' +
          '« Jamais ») se règle dans l’app, et les notifications se coupent aussi dans Réglages › Notifications d’iOS.',
      },
      {
        // No entitlements file, NSUbiquitousKeyValueStore never created by the app (HFRStorage/Sync/
        // UbiquitousKeyValueStore.swift:7-12 is unused); AccountsModel+Sync.swift:100-110 (account sync); AccountSyncState.swift:9 (off by default);
        // SettingKey.swift:189, BlocklistSyncModel.swift:18 (MPStorage, opt-in, lists in a forum private message).
        q: 'Mes réglages sont-ils synchronisés par iCloud ?',
        a: 'Pas encore : dans la version actuelle, les réglages, brouillons et listes restent sur l’appareil (l’option ' +
          'MPStorage garde certaines listes dans un message privé de votre compte, sur le forum). Seule ' +
          'l’option « Synchro des comptes dans iCloud », désactivée par défaut, copie la session de vos comptes (jamais ' +
          'le mot de passe) dans votre trousseau iCloud, pour ne pas vous reconnecter sur vos autres appareils.',
      },
      {
        // ADR 0017 (docs/adr/0017-app-identity-and-direction.md:13-26): HFR β, com.francois-g.hfrbeta, TestFlight;
        // App/Config/Beta.xcconfig:1 (internal TestFlight); no public TestFlight link in the repository.
        q: 'Comment essayer les nouvelles versions avant leur sortie ?',
        a: 'HFR β évolue vite : les nouvelles versions sont d’abord distribuées par TestFlight, l’app de test d’Apple, ' +
          'et certaines fonctions restent en essai dans Réglages › Expérimental. Il n’y a pas de lien TestFlight ' +
          'public pour l’instant.',
      },
      {
        q: 'Comment signaler un bug ?',
        a: 'Ouvrez une demande (bouton ci-dessus) en décrivant ce que vous faisiez, ce que vous attendiez et ce qui ' +
          's’est passé. Indiquez le modèle d’iPhone ou d’iPad, la version d’iOS et la version de l’app. Une capture ' +
          'd’écran aide beaucoup : masquez-y les pseudos et messages privés que vous ne voulez pas rendre publics.',
      },
      {
        // ImagePolicy.swift:141-145 (third-party images by default), QualityAlertsModel.swift:117-128 (AQ feed at launch).
        q: 'Mes données sont-elles envoyées quelque part ?',
        a: 'Jamais à nous : l’app n’a ni serveur ni outil d’analyse. Elle parle au forum, charge les images et ' +
          'miniatures des messages depuis leurs sites, lit au lancement la liste publique des Alertes Qualitay, et ' +
          'contacte l’hébergeur d’images, Giphy ou les Alertes Qualitay quand vous utilisez ces fonctions. Aucune ' +
          'publicité, aucun traceur, aucune analyse d’usage.',
        link: { href: '/hfr/confidentialite/', label: 'Politique de confidentialité' },
      },
    ],
  },
  // The last words link to the support page.
  feedback: {
    text: 'HFR β évolue encore : vos retours sont les bienvenus depuis la ',
    link: 'page d’assistance',
  },
  disclaimer:
    'HFR β est une app indépendante, développée par un membre du forum. Elle n’est pas éditée par HardWare.fr.',
} as const;
