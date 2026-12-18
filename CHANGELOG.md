# Changelog

Notable changes, newest first. Entries accumulate under "Unreleased" until the first tag (`vX.Y.Z`,
[semver](https://semver.org)).

## Unreleased

### Changed

- Personal wealth suite tiles (2026-12-07): both projects are public and link to their new repositories,
  francoisgn/ios-app_wealth-suite_backend ("Self-hosted backend") and francoisgn/ios-app_wealth-suite ("iPhone app",
  new description), with their stars and each repository's social preview; the former private backend repository is no longer referenced.
- Enterprise grade becomes the GCP Backstage Plugins suite (2026-12-06): six open-source plugins from
  github.com/gcp-backstage-plugins (Apigee X Explorer, GCA License Manager, Looker Core Admin, API Allowlist, Spend
  Protection, GCP Core), each with its social preview and maturity. The GCA License Portal is deprecated in favour of
  the GCA License Manager plugin and moves to a "Deprecated" section at the bottom of the page.
- Home page by category (2026-11-28): agentic harness (Belayline), enterprise grade (GCA License Portal with a
  Backstage plugin to come, Apigee X Explorer for Backstage), iOS apps (SwiftHFR, Crédit Immo), ArtCraft, homelab
  grade (SoHo Monitor, seed-box, SoHo-agent-relay, activity-cheatmap). New header: role, rewritten bio without employer
  names, "Get in touch" call to action (LinkedIn). Project cards gain a maturity chip and a "coming next" line; a wide
  app card puts its visuals on the right.
- SwiftHFR visual: the new README hero of HFRnow's `dev-swift` ("Same forum. Now native on iOS.", ezzz/HFRnow#1380); figures
  remeasured at `dca2318b` (4,800+ tests, 550+ merged PRs) and the status note (M1 to M3 complete, M4 at 81 %).

### Added

- HFR β pages (2026-12-18, #40): `/hfr/` (presentation from the validated App Store listing, the C2 header visual,
  the « not published by HardWare.fr » notice), `/hfr/assistance/` (support link and FAQ: login, notifications, iCloud,
  beta builds, bug reports) and `/hfr/confidentialite/` (privacy policy written from the app's code at `b356322e`),
  for the app's App Store Connect URLs; an HFR β card (« Bêta ») in the iOS apps section.

- Personal wealth suite section (2026-12-07), between iOS apps and ArtCraft, "Wealth" in the section nav: the
  Powens self-hosted aggregator backend (moved from Homelab grade, chip "Open source soon", no link until the
  repository is public: removing its `private` line brings the link and stars back) and its iPhone app (private,
  no link; a "Join the TestFlight" button appears once `testflight` is set). `ProjectCard` takes its private chip and
  bottom line from the data. No hostname or network detail of the home setup.
- powens-webhook in Homelab grade (2026-12-06): a private project, shown without a link or stars (a "Private" chip,
  "Private repository" at the bottom); no hostname or network detail of the home setup.
- Kadbix in the iOS apps section (2026-12-02): the open-source KeePass app in early development, a wide app card
  with its icon (light and dark), an "Early development" chip and its social preview; app cards gain an optional
  status chip.
- Apigee X Explorer for Backstage card visual (2026-11-29, new preview 2026-11-30): the repository's social preview.
- SoHo-agent-relay card visual (2026-11-29): the repository's social preview.
- SoHo Monitor in the apps section (#13), side by side with Crédit Immo: its Liquid Glass icon, light and dark, and
  a mosaic of the app's own tiles (disk, Claude, CPU, memory); it leaves "Other projects". The section becomes "Apps"
  and app links are optional (new `source` link) for an app that is not on the App Store.
- Crédit Immo public pages (#11), in French: `/credit-immo/` (presentation, App Store renders), `/credit-immo/assistance/`
  (support, FAQ) and `/credit-immo/confidentialite/` (privacy policy), moved from the app's former GitHub Pages site;
  the app's Liquid Glass icon, light and dark, on the home page card too.

### Changed

- Site content and structure (#3): bio (platform manager by day, side projects by night), LinkedIn link; sections
  reordered: Belayline featured first (every project is built with it), SwiftHFR as the Swift rewrite he leads (key
  figures), the ArtCraft Crafting Apps (LightCraft, PdfCraft), Crédit Immo with its App Store link and renders, then
  the other projects. Project images in WebP with intrinsic sizes, lazy-loaded; new Open Graph image.

### Added

- Unlisted CV page `/cv/` (`noindex`, out of the sitemap, not linked from the home page) built from `src/data/cv.ts`,
  with a print stylesheet and a downloadable A4 PDF rendered from the page by `scripts/cv-pdf.sh` (freshness checked
  by a pre-commit hook, replayed in CI). Contact: LinkedIn and GitHub only.
- Memoji avatar in the header, the CV page and the Open Graph image.
- Site v1 (#3): one page with the profile, the App Store apps and the open-source projects, in a Liquid Glass
  design (light and dark, from 360 px); content typed in `src/data/`; GitHub stars at build time with a static
  fallback; Open Graph and Twitter meta, SVG favicon, touch icon.
- Bootstrap: Astro 7 static site, GitHub Pages deployment from `main` (custom domain), dev container (OrbStack /
  Docker compose), Belayline harness subset, pre-commit (gitleaks, actionlint, zizmor, markdownlint, hadolint), CI,
  Dependabot, security policy, MIT licence.
