// Projects, by category of the page: the agentic harness (featured) and the agentic tooling beside it, the iOS app led (SwiftHFR), the ArtCraft
// Crafting Apps contributed to, the enterprise-grade projects, the personal wealth suite, the homelab-grade projects.
// Facts and their sources are noted next to each entry.

export type Repo = `${string}/${string}`;

/** An image under `public/`, with its intrinsic size (avoids layout shift). */
export interface Visual {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Fields shared by every project shown with a GitHub repository. */
export interface Project {
  name: string;
  /** `owner/name` of the repository the card links to. */
  repo: Repo;
  description: string;
  tech: string[];
  visual?: Visual;
  /** Fallback star count, used when the GitHub API cannot be reached; unset = stars not shown. */
  stars?: number;
  /** Maturity shown as a chip next to the name (e.g. "Alpha"); unset = released or not worth saying. */
  status?: string;
  /** One line at the bottom of the card: what comes next. */
  next?: string;
  /** Private repository: the card shows no link and no stars, its chip and bottom line come from here. Removing
   * this one field brings the GitHub link and the stars back (the repository went public). */
  private?: PrivateRepo;
  /** Public TestFlight invitation (https://testflight.apple.com/join/…); the button is not rendered while unset. */
  testflight?: string;
}

/** How a private project is labelled: an optional chip next to the name, and the line at the bottom of the card. */
export interface PrivateRepo {
  chip?: string;
  note: string;
}

/** Code not public, nothing announced. */
export const privateRepository: PrivateRepo = { note: 'Private repository' };

/** Code to be published: the chip says so, the bottom line too. */
export const openSourceSoon: PrivateRepo = { chip: 'Open source soon', note: 'Source code to be published' };

/** A private project whose repository is not named on the site (no link either way). */
export type PrivateProject = Omit<Project, 'repo'> & { repo?: Repo; private: PrivateRepo };

/** The harness every other project is built with (featured, first section). */
export interface Harness extends Project {
  /** Release shown as a chip next to the name; set by hand at each major release, so it may trail the latest tag. */
  version?: string;
  highlights: string[];
}

/** A key figure of a project ("~150k" / "lines of Swift"). */
export interface Fact {
  value: string;
  label: string;
}

/** A project the maintainer leads in someone else's repository. */
export interface Lead extends Project {
  /** Subtitle under the name (what the project is). */
  subtitle: string;
  role: string;
  /** Page the card links to (e.g. a branch), instead of the repository root. */
  href: string;
  facts: Fact[];
  /** Short notes under the figures (licence, status). */
  notes: string[];
  /** The story in numbered steps, shown before the figures; a step may link to its source. */
  steps?: Step[];
}

/** One step of a lead's story. */
export interface Step {
  title: string;
  text: string;
  link?: { href: string; label: string };
}

/** One app of the ArtCraft Crafting Apps suite; adding the next one is one entry in `craft.apps`. */
export interface CraftApp extends Project {
  /** What the maintainer does on it, e.g. "18 merged PRs, 100+ commits" or "Now working on it". */
  contribution: string;
  status: 'contributor' | 'in-progress';
}

export interface CraftSuite {
  name: string;
  site: string;
  /** Repository of ArtCraft itself; its stars are shown in the intro. */
  repo: Repo;
  stars: number;
  apps: CraftApp[];
}

// README and description of francoisgn/belayline-agentic-harness, read 2026-11-25. Social preview downloaded from
// the repository settings (repository-images.githubusercontent.com/1449173316/…), converted to WebP.
// Version: release v1.0.0, tag at 9bc8ff1, published 2026-12-21.
export const belayline: Harness = {
  name: 'Belayline',
  repo: 'francoisgn/belayline-agentic-harness',
  version: 'v1.0.0',
  description:
    'A versioned, open harness for building software with coding agents: the same method, guardrails, lessons and ' +
    'checks in every repository, for any agent (Claude Code, Codex, Cursor, Gemini CLI, Copilot, Aider). ' +
    'The context lives in the repository, not in the agent.',
  highlights: [
    'Intent and TDD',
    'Issues → lots → PRs',
    'Adversarial reviews',
    'Pluggable compliance',
    'FinOps and CI budget',
    'Flow dashboard',
  ],
  tech: ['Python', 'Shell', 'GitHub Actions', 'Claude Code'],
  visual: {
    src: '/projects/belayline.webp',
    alt: 'Belayline, "Keep coding agents on track": a compass whose needle holds its heading while a dashed agent ' +
      'trajectory crosses its rings; intent, TDD, review, merge.',
    width: 1600,
    height: 500,
  },
  stars: 5,
};

// Agentic engineering, under the harness: the Claude Code skills registry and the guarded Gmail toolkit (issue #47,
// maintainer 2026-12-19). claude-skills: README and description at 146cb06 (2026-12-19), MIT, five plugins.
// gcp-inbox-butler: README at 5ab503c (2026-12-19), Apache-2.0, "Status: v0.1 complete, not yet used on a real
// mailbox" (hence "Alpha"), MCP server with 14 tools. Visuals: claude-skills' docs/assets/social-preview.png at
// 146cb06; gcp-inbox-butler's GitHub social preview (repository settings, repository-images.githubusercontent.com/
// 1502122072/…), downloaded 2026-12-20, newer than its docs/assets/social-preview.png. WebP.
export const agentic: Project[] = [
  {
    name: 'claude-skills',
    repo: 'francoisgn/claude-skills',
    description:
      'Reusable Claude Code skills in one plugin marketplace, one plugin per family: iOS App Store publishing end ' +
      'to end, repository bootstrap and SEO, a README house style, secrets hand-off and legacy repository cleanup. ' +
      'Every skill linted against the Agent Skills spec, with trigger evals in CI.',
    tech: ['Claude Code', 'Agent Skills', 'Python'],
    visual: {
      src: '/projects/claude-skills.webp',
      alt: 'claude-skills: a pixel mascot holding two books in front of a library. "Reusable Claude Code skills, one ' +
        'plugin per family": add the marketplace, install only the plugins you need, call /plugin:skill.',
      width: 1280,
      height: 640,
    },
    stars: 0,
  },
  {
    name: 'gcp-inbox-butler',
    repo: 'francoisgn/gcp-inbox-butler',
    description:
      'A guarded Gmail toolkit for AI agents and humans, on your own Google Cloud OAuth client: search and read, ' +
      'attachments, drafts, labels and filters as code, from a library, a CLI or an MCP server. It never sends and ' +
      'never deletes, enforced by an endpoint allowlist.',
    tech: ['Python', 'MCP', 'Gmail API'],
    status: 'Alpha',
    visual: {
      src: '/projects/gcp-inbox-butler.webp',
      alt: 'gcp-inbox-butler in a terminal window: a pixel butler sweeping envelopes answers "delete? never" next to ' +
        'a shelf of labelled trays (bills, travel, work, family, receipts, later); guard-check refuses POST ' +
        'messages/send.',
      width: 1280,
      height: 640,
    },
    stars: 0,
  },
];

// HFR story in four steps (issue #49, maintainer 2026-12-19). Figures measured on ezzz/HFRnow, branch dev-swift at
// 0c304ae2 (2026-12-17): 154,954 lines in .swift files, 88,914 of them in test paths; 5,091 `@Test` functions; `gh
// search` merged PRs on ezzz/HFRnow → 869, 832 of them by francoisgn (2026-12-20). HFRKit products: HFRModels,
// HFRParsing, HFRNetwork, HFRStorage, HFRClient. LICENSE: PolyForm Noncommercial 1.0.0. Progress from the README of
// francoisgn/ios-app_swift_HFR at b356322e ("Progress on 2026-12-15": M1, M2, M3 100 %, M4 95 %, 35 of 37 lots).
// Steps: README « Why » and ADR 0016/0017 of francoisgn/ios-app_swift_HFR (fork from dev-swift at tag `fork-base`,
// 2026-12-11; « its own app, not a 1:1 port »). Step 3: no automatic sync, ports one by one (maintainer,
// 2026-12-19); the ADR that writes the policy down is francoisgn/ios-app_swift_HFR#1097, not merged yet.
// Visual: a collage (design/hfr-collage/index.html, rendered with Playwright at 2x, 1600 px WebP) of the SwiftHFR
// hero (ezzz/HFRnow docs/assets/hero.jpg at 3f0d65cb, #1380) and the HFR β GitHub social preview of
// francoisgn/ios-app_swift_HFR (repository-images.githubusercontent.com/1491461120/…, downloaded 2026-12-20).
export const swiftHfr: Lead = {
  // Card title (maintainer, 2026-12-20); SwiftHFR stays the name of the code and of the visual.
  name: 'Swift rewrite',
  subtitle: 'The hardware.fr forum app, from a Swift rewrite to HFR β',
  role: 'Lead, Swift rewrite',
  repo: 'ezzz/HFRnow',
  href: 'https://github.com/ezzz/HFRnow/tree/dev-swift',
  description:
    'I drive the rewrite of the community HFR forum app (Super HFR+ on the App Store) from Objective-C to native ' +
    'Swift and SwiftUI, then carry it on as HFR β, a separate app. A CI and security pipeline on every change ' +
    '(CodeQL, dependency review, secret scanning, CodeRabbit).',
  steps: [
    {
      title: 'Engine rewrite, Objective-C to Swift',
      text: 'HFRKit, a UI-free engine in five modules with enforced boundaries, checked by differential tests against ' +
        'the legacy parsers.',
    },
    {
      title: '1:1 port of the UI and UX',
      text: 'A SwiftUI interface at parity with the legacy app, offered to Super HFR+ for its next, native version.',
    },
    {
      title: 'Back-port and forward-port policy',
      text: 'Both apps share the engine up to a common fork point. No automatic sync: each engine change crosses ' +
        'from one app to the other on purpose, back-ported or forward-ported one by one.',
      link: { href: 'https://github.com/francoisgn/ios-app_swift_HFR/issues/1097', label: 'Policy being written' },
    },
    {
      title: 'HFR β, a separate app',
      text: 'Its own App Store record, to try new UI and UX directions without touching Super HFR+.',
      link: { href: '/hfr/', label: 'HFR β' },
    },
  ],
  facts: [
    { value: '~155k', label: 'lines of Swift, over half of them tests' },
    { value: '5,000+', label: 'Swift Testing tests' },
    { value: '830+', label: 'of my pull requests merged' },
    { value: '96 %', label: "of the repository's merged pull requests" },
  ],
  notes: [
    'Free, non-commercial (PolyForm Noncommercial) and built by volunteers.',
    'Milestones M1 (MVP), M2 (read and reply) and M3 (engine) are complete, M4 (final version, App Store) is at ' +
      '95 %.',
  ],
  tech: ['Swift', 'SwiftUI', 'Swift Testing', 'iOS'],
  visual: {
    src: '/projects/hfr-collage.webp',
    alt: 'Two tilted cards on HFR orange. 1, The Swift rewrite, Super HFR+ (ezzz/HFRnow): "SwiftHFR, Same forum. ' +
      'Now native on iOS.", an iPhone on a printed forum page. 2, HFR β, my app, where I maintain the engine: the ' +
      'golden H icon, "Un forum de 1997. Une app prête pour 2027." (A forum from 1997. An app ready for 2027.)',
    width: 1600,
    height: 800,
  },
};

// storytold READMEs read 2026-11-25: "Crafting Apps: free, open-source creative tools from the ArtCraft team, each
// written from scratch in Rust"; LightCraft "Clean-room" rule. Contributions: `gh search prs --author francoisgn
// --repo storytold/lightcraft --merged` → 18; commits API (author=francoisgn) → 109; none yet on storytold/pdfcraft.
// Visuals: docs/images/hero-tetons.jpg (LightCraft) and docs/images/pdfcraft-viewer.png (PdfCraft), MIT OR
// Apache-2.0, converted to WebP. ArtCraft stars: 42,204 on 2026-11-25 (fallback).
export const craft: CraftSuite = {
  name: 'ArtCraft',
  site: 'https://getartcraft.com',
  repo: 'storytold/artcraft',
  stars: 42204,
  apps: [
    {
      name: 'LightCraft',
      repo: 'storytold/lightcraft',
      description:
        'Photo library and raw developer: a complete darkroom in one native app, every adjustment non-destructive. ' +
        'macOS, Windows, Linux and web.',
      contribution: '18 merged PRs, 100+ commits',
      status: 'contributor',
      tech: ['Rust'],
      visual: {
        src: '/projects/lightcraft.webp',
        alt: 'LightCraft\'s Edit view with Ansel Adams\' "The Tetons and the Snake River" in the loupe and the Light ' +
          'and Effects panels open.',
        width: 1200,
        height: 750,
      },
    },
    {
      name: 'PdfCraft',
      repo: 'storytold/pdfcraft',
      description:
        'PDF reader and editor: faithful rendering of world scripts and transparency, saves that never lose the ' +
        'original bytes, no account and no telemetry.',
      contribution: 'Now working on it',
      status: 'in-progress',
      tech: ['Rust'],
      visual: {
        src: '/projects/pdfcraft.webp',
        alt: 'PdfCraft with a specimen PDF open, the All tools panel on the left and threaded comments on the right.',
        width: 1200,
        height: 750,
      },
    },
  ],
};

// Enterprise grade: GCP Backstage Plugins, an open-source suite of Backstage plugins for Google Cloud governance
// (github.com/gcp-backstage-plugins), read 2026-12-06. Descriptions from each repository's GitHub description and
// README; status from the READMEs ("pre-alpha, scaffold only" for Apigee X Explorer, GCA License Manager and Looker
// Core Admin; the other three have a description and no code yet: "Planned"). Visuals: each repository's GitHub
// social preview, downloaded 2026-12-06 (WebP).
export const enterprise: Project[] = [
  {
    name: 'Apigee X Explorer',
    repo: 'gcp-backstage-plugins/backstage-apigeeX-explorer',
    description:
      'Explore, audit and clean up an Apigee X platform at scale: one matrix of every proxy across environments, ' +
      'drift against your infrastructure as code, and the endpoints nobody calls any more. Read-only on Apigee.',
    tech: ['TypeScript', 'Apigee X'],
    status: 'Pre-alpha',
    visual: {
      src: '/projects/backstage-apigeex-explorer.webp',
      alt:
        'Apigee X Explorer, a read-only Backstage plugin: "What runs where, does it match the code, and is it still ' +
        'used?" A matrix of API proxies across dev, test and prod, one deviating in prod, one dormant.',
      width: 1280,
      height: 640,
    },
    stars: 0,
  },
  {
    name: 'GCA License Manager',
    repo: 'gcp-backstage-plugins/backstage-gca-license-manager',
    description:
      'Gemini Code Assist named-user licenses at scale: self-service requests checked against your directory, a fair ' +
      'waiting list, order rollovers reconciled with Google, idle-seat reclaim, audit and FinOps views. Shadow mode ' +
      'first.',
    tech: ['Gemini Code Assist', 'PostgreSQL'],
    status: 'Pre-alpha',
    visual: {
      src: '/projects/backstage-gca-license-manager.webp',
      alt:
        'GCA License Manager: "Request, approve and reclaim seats, with no ticket to file." A Code Assist Enterprise ' +
        'pool at 412 of 500 seats and a 9-step request.',
      width: 1280,
      height: 640,
    },
    stars: 0,
  },
  {
    name: 'Looker Core Admin',
    repo: 'gcp-backstage-plugins/backstage-looker-core-admin',
    description:
      'Govern Looker (Google Cloud core) access and seats: Scaffolder self-service, Google Groups as the only access ' +
      'plane, seat caps with a FIFO waitlist, idle seats reclaimed with notice, drift and cost per team.',
    tech: ['Looker', 'Google Groups'],
    status: 'Pre-alpha',
    visual: {
      src: '/projects/backstage-looker-core-admin.webp',
      alt:
        'Looker Core Admin: "Who holds which seat, what it costs, and who went idle." Seats by tier against their caps, ' +
        'idle users and direct IAM bindings flagged.',
      width: 1280,
      height: 640,
    },
    stars: 0,
  },
  {
    name: 'API Allowlist',
    repo: 'gcp-backstage-plugins/backstage-gcp-api-allowlist',
    description:
      'Governed GitOps self-service of Google Cloud APIs: an allowlist catalog (allowed, restricted, forbidden, ' +
      'locked), a per-project switchboard, changes as a reviewed merge request to Terraform, exceptions, drift ' +
      'detection and audit.',
    tech: ['Terraform', 'GitOps'],
    status: 'Planned',
    visual: {
      src: '/projects/backstage-gcp-api-allowlist.webp',
      alt:
        'API Allowlist: "Switch on the APIs you need, through a reviewed merge request." A project\'s APIs, allowed, ' +
        'restricted or forbidden, applied via GitOps.',
      width: 1280,
      height: 640,
    },
    stars: 0,
  },
  {
    name: 'Spend Protection',
    repo: 'gcp-backstage-plugins/backstage-gcp-spend-protection',
    description:
      'Google Cloud FinOps from Backstage: self-service project budgets, pacing and fast-growth alerts from the ' +
      'BigQuery billing export, and reversible spend caps with guardrails, audit and shadow mode.',
    tech: ['BigQuery', 'Pub/Sub'],
    status: 'Planned',
    visual: {
      src: '/projects/backstage-gcp-spend-protection.webp',
      alt:
        'Spend Protection: "Catch a runaway project in hours, not at the end of the month." A project at 78 % of its ' +
        'budget with 41 % of the month elapsed, and a pacing warning.',
      width: 1280,
      height: 640,
    },
    stars: 0,
  },
  {
    name: 'GCP Core',
    repo: 'gcp-backstage-plugins/backstage-gcp-core',
    description:
      'The shared foundation of the suite: ADC and Workload Identity auth, who can read or configure which Google ' +
      'Cloud project, ITSM and GitOps hooks, directory, notifications, shadow writes, audit and a React kit.',
    tech: ['TypeScript', 'IAM'],
    status: 'Planned',
    visual: {
      src: '/projects/backstage-gcp-core.webp',
      alt:
        'GCP Core: "Who may read or configure which project, answered once for every plug-in." A list of projects with ' +
        'read and configure rights and where they come from.',
      width: 1280,
      height: 640,
    },
    stars: 0,
  },
];

// Deprecated, at the bottom of the page: the GCA License Portal, superseded by the GCA License Manager plugin
// (maintainer, 2026-12-06).
export const deprecated: Project[] = [
  {
    name: 'GCA License Portal',
    repo: 'francoisgn/gcp-gca-lic-mgmt',
    description:
      'Self-service Gemini Code Assist licenses for a Google Cloud organization: eligible employees get a seat in ' +
      'seconds, unused seats go back to the pool, administrators keep control, Google stays the source of truth.',
    tech: ['Go', 'Cloud Run', 'PostgreSQL', 'Terraform'],
    status: 'Deprecated',
    next: 'Superseded by GCA License Manager, the same flow as a Backstage plugin.',
    visual: {
      src: '/projects/gca-license-portal.webp',
      alt: 'GCA License Portal: self-service Gemini Code Assist licenses, approved in seconds, reclaimed when unused; ' +
        'employee, IAP and Google SSO, the portal on Cloud Run, the license pool, the enterprise directory and ' +
        'Cloud SQL.',
      width: 1280,
      height: 640,
    },
    stars: 0,
  },
];

// Personal wealth suite, « Wealth Manager SH » (ios-app_wealth-suite, docs/design/IDENTITY.md at 3dd200c): a
// self-hosted backend and the iPhone app that reads it (maintainer brief, 2026-12-07).
// Both repositories are public (maintainer, 2026-12-07): link and stars shown. Nothing of the maintainer's own
// deployment (public hostname, network path, NAS) appears on the site. Visuals: each repository's GitHub social
// preview, downloaded 2026-12-07 (WebP).
export const wealth: (Project | PrivateProject)[] = [
  // README read 2026-12-07 (moved from the former private backend repository). Starlette app behind Caddy (mTLS on
  // /api), HMAC-verified Powens webhooks (BI-Signature), SQLite state, Docker.
  {
    name: 'Self-hosted backend',
    repo: 'francoisgn/ios-app_wealth-suite_backend',
    description:
      'Bank aggregation on your own hardware: one Docker container you run at home with your own Powens key. It ' +
      'receives the HMAC-signed Powens webhooks, keeps accounts, transactions and investments in SQLite, and serves ' +
      'them over mTLS to the iPhone app. Secrets never leave your machine.',
    tech: ['Python', 'Starlette', 'Caddy mTLS', 'SQLite', 'Docker'],
    visual: {
      src: '/projects/wealth-suite-backend.webp',
      alt: 'Wealth Manager SH backend: Powens webhooks, mTLS API, self-hosted. "What grows slowly lasts long."',
      width: 1280,
      height: 640,
    },
  },
  // The iPhone client (maintainer brief, 2026-12-07). Licence PolyForm Noncommercial 1.0.0 (not shown: the card has no
  // licence field). No TestFlight link yet: add `testflight:` with the public join URL to show the "Join the
  // TestFlight" button.
  {
    name: 'iPhone app',
    repo: 'francoisgn/ios-app_wealth-suite',
    description:
      'SwiftUI thin client of the self-hosted backend: mTLS client certificate, no bank secret on the phone.',
    tech: ['iOS', 'mTLS'],
    visual: {
      src: '/projects/wealth-suite-app.webp',
      alt: 'Wealth Manager SH iPhone app: iOS 27, iPhone Duo optimized, SwiftUI. "What grows slowly lasts long."',
      width: 1280,
      height: 640,
    },
  },
];

// Homelab grade: tools for a small office / home office. Descriptions from each repository's GitHub description
// and README, read 2026-11-28. SoHo Monitor is an app card (src/data/apps.ts). seed-box visual: its
// docs/assets/social-preview.png (WebP); SoHo-agent-relay visual: its GitHub social preview, downloaded 2026-11-29 (WebP).
export const homelab: Project[] = [
  {
    name: 'seed-box',
    repo: 'francoisgn/seed-box',
    description:
      'Seedbox control plane for qBittorrent, cross-seed and Prowlarr: check that your library is seeded on every ' +
      'tracker, then fix duplicates, failed matches and stopped torrents in one click. One container.',
    tech: ['Python', 'Docker', 'qBittorrent'],
    visual: {
      src: '/projects/seed-box.webp',
      alt: 'seed-box in a terminal window: "is my library actually seeded on every tracker?", a library heatmap, ' +
        'coverage per tracker and the five fixes it applies in one click.',
      width: 1280,
      height: 640,
    },
    stars: 0,
  },
  {
    name: 'SoHo-agent-relay',
    repo: 'francoisgn/SoHo-agent-relay',
    description:
      'An always-on Claude Code agent on an old home NAS, driven from your phone: a hardened container with ' +
      'guardrails (policy hooks, PR-only GitHub, read-mostly network APIs) that asks before anything risky.',
    tech: ['Claude Code', 'Docker', 'Bash'],
    visual: {
      src: '/projects/soho-agent-relay.webp',
      alt: 'SoHo-agent-relay in a terminal window: a relay agent on duty dispatching five helpers (nas, network, ' +
        'git, cert, audit); routine work gets done, risky moves ask first.',
      width: 1280,
      height: 640,
    },
    stars: 0,
  },
  {
    name: 'activity-cheatmap',
    repo: 'francoisgn/activity-cheatmap',
    description:
      'Draw pixel art, gradients and text on your GitHub contribution graph with backdated commits, from an interactive CLI with a live preview.',
    tech: ['Python', 'CLI'],
    visual: {
      src: '/projects/activity-cheatmap.webp',
      alt: 'activity-cheatmap in a terminal: the main menu next to contribution graphs drawn with a diagonal ' +
        'gradient, a row of sprites and the word COVID.',
      width: 960,
      height: 480,
    },
    stars: 0,
  },
];
