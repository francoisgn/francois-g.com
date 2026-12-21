# francois-g.com

![Astro 7](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Node 26 LTS](https://img.shields.io/badge/Node-26_LTS-5FA04E?logo=nodedotjs&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-custom_domain-222222?logo=githubpages&logoColor=white)
![Docker compose](https://img.shields.io/badge/dev-Docker_compose-2496ED?logo=docker&logoColor=white)
[![CI](https://github.com/francoisgn/francois-g.com/actions/workflows/ci.yml/badge.svg)](https://github.com/francoisgn/francois-g.com/actions/workflows/ci.yml)
![pre-commit](https://img.shields.io/badge/pre--commit-gitleaks_·_actionlint_·_hadolint-FAB040?logo=precommit&logoColor=white)
![Belayline](https://img.shields.io/badge/harness-Belayline-111111)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-francoisgn-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/francoisgn)

> The personal showcase site of François G.: profile (role, bio, "Get in touch" via LinkedIn, GitHub) and his
> projects by category: agentic engineering (the Belayline harness every project is built with, the claude-skills
> registry and the gcp-inbox-butler Gmail toolkit), the GCP Backstage Plugins
> suite (Apigee X, Gemini Code Assist, Looker, APIs, spend), iOS apps (the SwiftHFR rewrite he leads, Crédit Immo, Kadbix), a
> self-hosted personal wealth suite, Wealth Manager SH (Powens aggregator backend and its iPhone app, both open source), his
> ArtCraft Crafting Apps contributions, and homelab-grade tools (SoHo Monitor, seed-box, SoHo-agent-relay), then the deprecated GCA License Portal. Static,
> fast, served by GitHub Pages on [www.francois-g.com](https://www.francois-g.com).

**TL;DR**: an Astro static site, designed in the Liquid Glass spirit (Apple system fonts, glass cards, subtle
gradients), built and deployed by CI from `main`. Nothing runs on a home server. Status: **v1** (one page: profile,
agentic engineering, enterprise grade, iOS apps, personal wealth suite, ArtCraft, homelab grade); see the [issues](https://github.com/francoisgn/francois-g.com/issues).

![The site in light mode, desktop width](docs/screenshots/desktop-light.jpg)

## Architecture

```text
 src/ (Astro pages, components, project data)
   │  npm run build (CI, every push and PR)
   ▼
 dist/ ── main only ──▶ GitHub Pages ──▶ https://www.francois-g.com  (DNS at Gandi: apex + www → Pages, apex redirects to www)

 nas.francois-g.com / ui.francois-g.com: local names on the home network (UniFi local DNS, VPN),
 and HTTPS redirects from the Internet (QuickConnect, unifi.ui.com). No port is opened at home.
```

| Path | Role |
|---|---|
| `src/pages/cv/index.astro` | Unlisted CV page (`noindex`, out of the sitemap, not linked unless `cv.linkedFromHome`), with print styles for the PDF |
| `src/pages/index.astro`, `src/pages/fr/index.astro` | The home page in English (`/`) and French (`/fr/`), both rendered by `src/components/Home.astro`: header with the flag switch (UK / FR), then the projects by category: agentic engineering (Belayline featured, then claude-skills and gcp-inbox-butler), enterprise grade (the GCP Backstage Plugins suite), iOS apps (SwiftHFR with HFR β, Crédit Immo, Kadbix), Wealth Manager SH (Powens backend, iPhone app), ArtCraft Crafting Apps, homelab grade (SoHo Monitor, then the other tools), deprecated (GCA License Portal); footer |
| `src/i18n/` | `ui.ts`: interface text in both languages; `fr.ts`: French text of the data, by item name, laid over the English (images and alt texts are not translated) |
| `src/pages/credit-immo/` | The Crédit Immo app's public pages, in French: presentation, `assistance/`, `confidentialite/`; App Store Connect links to them (keep the paths) |
| `src/pages/hfr/` | The HFR β app's public pages, in French, same layout: presentation, `assistance/`, `confidentialite/` (written from the app's code, sources in the page's comments); App Store Connect links to them (keep the paths) |
| `src/layouts/Layout.astro` | Page shell: meta (Open Graph, Twitter), language, favicon, skip link |
| `src/layouts/AppPage.astro` | Shell of an app's pages: page bar (`AppPageNav`), the app's colours, prose styles |
| `src/components/` | `GlassCard`, `Chip`, `Header`, `FeaturedCard` (harness), `LeadCard` (project led, stat tiles), `CraftCard` (one Crafting App), `AppCard` (optional maturity chip, App Store renders and/or a mosaic of the app's tiles; `wide`: text left, visuals right), `AppStoreBadge`, `AppPageNav`, `ProjectCard` (maturity chip, private project without a link whose chip and bottom line come from `private`, e.g. "Open source soon", "coming next" line, "Join the TestFlight" button when `testflight` is set), `Shot` (sized, lazy image), `Stars`, `Footer`, `Icon` (inline SVG) |
| `src/styles/global.css` | Liquid Glass tokens (colours, glass, shadows), light and dark |
| `src/data/` | Typed content: `profile.ts`, `apps.ts`, `creditImmo.ts` and `hfr.ts` (each app's pages), `projects.ts` (`belayline`, `agentic`, `swiftHfr`, `craft`, `enterprise`, `wealth`, `homelab`, `deprecated`); `apps.ts` sorts each app into `ios` or `homelab`; the sources of every figure are noted next to it |
| `scripts/cv-pdf.sh` | Renders `/cv/` to `public/cv/francois-guillon-cv.pdf` (A4, headless Chrome); `--check` (pre-commit, CI) fails when the PDF is older than its inputs |
| `src/lib/stars.ts` | GitHub stars fetched at build time; any API error keeps the static fallback |
| `public/` | Static files: `CNAME` (custom domain), favicon, touch icon, `og.png`, app icons, App Store renders and app tiles (`apps/`), project images (`projects/`, WebP) |
| `docs/screenshots/` | Desktop and mobile, light and dark; the CV page (`cv-*.jpg`); the Crédit Immo pages (`credit-immo-*.jpg`); the HFR β pages and home card (`hfr-*.jpg`); the apps section (`apps-*.jpg`) |
| `Dockerfile`, `compose.yaml` | Dev and test container (`docker compose up dev`) |
| `.github/workflows/ci.yml` | pre-commit, `astro check`, build, gitleaks; deploy to Pages from `main` |
| `.github/workflows/credit-immo-relay.yml`, `scripts/credit-immo-relay.sh` | Copies each Crédit Immo support issue to the app's private repository ([below](#crédit-immo-support-issues)); tests: `scripts/tests/credit-immo-relay.test.sh` (stubbed `gh`, pre-commit) |

## Crédit Immo support issues

The support page (`/credit-immo/assistance/`) opens this repository's two Crédit Immo forms (bug, question), which
set the label `app: credit-immo`. The `credit-immo-relay` workflow then copies the issue once to the app's private
repository (`[Site #n] title`, a link back, labels `feedback` + `bug` or `question`), labels the public issue
`status: relayed` and answers it in French. Replies to the user are written on the public issue; the private copy is
the maintainer's tracking. Only the opening is copied: later edits and comments on the public issue are not mirrored.
Safeguards: `@mentions` are neutralised in the copy, title and body are cut to GitHub's limits, an issue already
copied (found among the app repository's latest `[Site #n]` issues) is only labelled, and above 10 copies in an hour
the job refuses and fails (spam brake, `RELAY_MAX_PER_HOUR`).

Setup, done once by the maintainer (an agent never creates or handles the token):

1. GitHub › Settings › Developer settings › Fine-grained tokens: repository access **only**
   `francoisgn/ios-app_credit-immo`, permission **Issues: read and write**, nothing else; note its expiry date.
2. Store it as the secret `CREDIT_IMMO_ISSUES_TOKEN` of this repository:
   `gh secret set CREDIT_IMMO_ISSUES_TOKEN -R francoisgn/francois-g.com` (paste when prompted).

When the token is missing or expired, the job fails visibly in Actions and the public issue keeps
`status: needs-triage`; after renewing it, remove and re-add the `app: credit-immo` label to relay the issue.

## CodeRabbit reviews

Under 10 stars, CodeRabbit gives no automatic review to a public repository. The `coderabbit-trigger` workflow posts
`@coderabbitai review` once when a PR to `main` becomes ready (opened ready, marked ready, reopened), never on later
pushes: ask again by hand with the same comment. Drafts, forks and Dependabot PRs are skipped. The free tier allows
about 1 review per hour (CodeRabbit's review footer): the allowance, like the chat-message limit, is shared by all the
owner's repositories, and a request over it is dropped, not queued; ask again with `@coderabbitai review` after the
time CodeRabbit gives.

CodeRabbit ignores a comment from `github-actions[bot]`, so the workflow posts with a token of the maintainer. Setup,
done once by the maintainer (an agent never creates or handles the token):

1. GitHub › Settings › Developer settings › Fine-grained tokens: **one** token shared by the maintainer's public
   repositories that use the trigger (this one included), permission **Pull requests: read and write**, nothing
   else; note its expiry date. It is kept in the maintainer's keychain (service `github-coderabbit-trigger`) and
   KeePass.
2. Store it as the secret `CODERABBIT_TRIGGER_TOKEN` of this repository (and of each other repository using it):
   `gh secret set CODERABBIT_TRIGGER_TOKEN -R francoisgn/francois-g.com` (paste when prompted).

The job never fails: without the secret it prints a notice; with an expired or revoked token it prints a warning
(renew the token, then re-run the job or comment `@coderabbitai review` by hand). Either way no review is requested.

## Quick start

With Node 26 (`.nvmrc`; 24 or later works):

```sh
npm ci
npm run dev        # http://localhost:4321
npm run check && npm run build && npm run preview
```

Or in a container (OrbStack or Docker Desktop):

```sh
docker compose up dev              # hot reload on http://localhost:4321
docker compose run --rm check      # astro check + build, as CI
```

## Editing the content

Everything shown comes from `src/data/`; an unset link is not rendered. Adding the next ArtCraft app is one entry
in `craft.apps` (`src/data/projects.ts`); images go to `public/projects/` as WebP with their `width` and `height`. Star counts are fetched from the GitHub REST API at build
time, without a token; when the API fails or is rate-limited, the `stars` value of `projects.ts` is used and the
build goes on. Set `GITHUB_API_URL` to an unreachable URL to try that path.

The CV lives in `src/data/cv.ts` (never an address, phone number or email: LinkedIn and GitHub only). After any change
to it or to its page, run `scripts/cv-pdf.sh` (needs Chrome and python3) and commit the regenerated PDF and
`scripts/cv-pdf.sha256`; the `cv-pdf` pre-commit hook, replayed in CI, fails otherwise. To list the CV on the home
page, set `linkedFromHome: true`.

## Development

```sh
pre-commit install            # once per clone (hooks pinned)
scripts/local-check.sh        # pre-commit + astro check + build, as CI
```

Coding agents follow [`CLAUDE.md`](CLAUDE.md) / [`AGENTS.md`](AGENTS.md) and the
[Belayline](https://github.com/francoisgn/belayline-agentic-harness) harness; see also
[CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) and [CHANGELOG.md](CHANGELOG.md).

## License

Code: [MIT](LICENSE). Personal content (texts, photo, logos and images of the projects) is not covered by the licence;
the LightCraft and PdfCraft screenshots come from the storytold repositories (MIT OR Apache-2.0), the SoHo Monitor
icon and tiles from francoisgn/soho-monitor (MIT); the claude-skills, gcp-inbox-butler, GCA License Portal, seed-box and SoHo-agent-relay social
previews from their repositories, the GCP Backstage Plugins' from github.com/gcp-backstage-plugins; the Kadbix icon and social preview from
francoisgn/ios-app_kadbix_oss; the Personal wealth suite social previews from francoisgn/ios-app_wealth-suite_backend
and francoisgn/ios-app_wealth-suite. The vendored
harness files in `.harness/` carry Belayline's own MIT licence.

## Support

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-francoisgn-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/francoisgn)
