# Marcelo Matias — Portfolio

An executive portfolio for a full-stack and infrastructure engineer. The site positions production work as measurable business outcomes: lower hosting costs, faster releases, resilient platforms, and revenue-critical integrations.

Built with Nuxt 3 and deployed as a fully static site to GitHub Pages. No backend is required.

## Stack

- Nuxt 3 / Vue 3 with `<script setup lang="ts">`
- TypeScript with strict content contracts
- Tailwind CSS with a custom dark design system
- `lucide-vue-next` icons and custom inline SVG solution icons
- Plus Jakarta Sans + JetBrains Mono
- Nitro static generation
- Docker / Nginx for container hosting
- GitHub Actions / GitHub Pages for deployment

## Project structure

```text
app.vue                      Page shell, SEO metadata, Person JSON-LD
components/
  AppNavbar.vue              Sticky glass header, active section, mobile drawer
  HeroSection.vue            Outcome headline, dual CTAs, metrics strip
  SolutionsGrid.vue          Four engagement offers
  ProjectsShowcase.vue       Filterable case-study grid
  ProjectCard.vue            Browser-frame preview and outcome summary
  ProjectDetailDrawer.vue    Accessible case-study slide-over
  TrackRecordTimeline.vue    Role context and production milestones
  TechStackMatrix.vue        Grouped capability matrix
  ContactFooter.vue          Availability, direct email, inquiry form
  ui/                        Shared heading, icon, and copy-button primitives
composables/
  useActiveSection.ts        Scroll-spy for navigation
  useDialog.ts               Focus trap, scroll lock, inert background
data/portfolio.ts            All site copy, projects, metrics, and links
types/portfolio.ts           Strict interfaces for every content shape
assets/css/main.css          Tailwind layers and design-system primitives
public/                      Favicon, manifest, robots, sitemap
```

Content is fully decoupled from presentation. Components read from `data/portfolio.ts`; edit that file rather than hard-coding copy into templates.

## Local development

Node.js 22 or later is recommended.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Nuxt development server with hot reload |
| `npm run typecheck` | Vue and TypeScript checking |
| `npm run generate` | Static build in `.output/public` |
| `npm run preview` | Preview the generated site |
| `npm run build` | Nitro server build, if you later add a backend |

## Editing content

Open `data/portfolio.ts`. The main exports are:

- `site` — page title, description, canonical URL, social image
- `profile` — name, role, location, email, availability, social links
- `hero` — headline, value proposition, CTAs, partner snapshot
- `metrics` — the four proof points below the hero
- `solutions` — the four engagement offers
- `projectCategories` / `projects` — filters and full case studies
- `currentRole` / `achievements` — track-record content
- `techCategories` / `stackNote` — stack matrix content
- `contactScopes` — inquiry form scope options
- `sectionCopy` — headings and descriptions for every section

### Adding a case study

Add a `Project` object to `projects` with:

- a unique `id`
- a `category` matching one of `projectCategories`
- `challenge`, `solution`, and a quantified `impact`
- four `architecture` layers
- `deliverables`, `integrations`, `stack`, and `links`
- a `preview` object with `monogram`, `tone`, and `motif`

The card preview is rendered in CSS, so no screenshot asset is required. `tone` controls the accent palette (`blue`, `emerald`, `violet`, `amber`) and `motif` selects the mock interface (`dashboard`, `commerce`, `editorial`).

If you change the shape of the content, update `types/portfolio.ts` at the same time. The build runs with strict TypeScript.

## Contact form

The inquiry form validates on the client (name ≥ 2 chars, valid email, message ≥ 20 chars, scope whitelist) and POSTs JSON to `/api/contact` with an `Authorization: Bearer <CONTACT_API_TOKEN>` header. On success it shows a confirmation panel; validation and server errors are surfaced on the form.

## Contact endpoint

A standalone Express endpoint validates the payload, requires a Bearer token, rate limits every request, and sends the inquiry to the portfolio owner's Gmail via SMTP (nodemailer).

- Endpoint: `POST /api/contact`
- Auth: `Authorization: Bearer <CONTACT_API_TOKEN>`
- Rate limit: `RATE_LIMIT_MAX` (default 5) requests per `RATE_LIMIT_WINDOW_MS` (default 60000 ms); exceeded requests get `429` with a `Retry-After` header
- Payload fields (only these are allowed): `name` (string, min 2 chars), `email` (valid email), `company` (optional, string), `scope` (optional, one of `web-app`, `ecommerce`, `devops`, `wordpress`; default `web-app`), `message` (string, min 20 chars)
- Gmail SMTP: set `GMAIL_USER`, `GMAIL_APP_PASSWORD`, and optionally `CONTACT_TO` (defaults to `GMAIL_USER`)

Run it locally with `npm run server` (listens on port 3000 by default), or via Docker Compose (service `api`, host port `API_PORT`, default 3001).

## Quality checks

```bash
npm run typecheck
npm run generate
npm run preview
```

The layout is designed and checked from 320px through 1440px and wider. It includes a skip link, visible focus states, labeled form fields, an accessible focus-trapped drawer, and reduced-motion support.

## Deployment

### GitHub Pages

The workflow at `.github/workflows/deploy.yml` runs on pushes to `main` and can be triggered manually. It installs dependencies, runs `npm run generate`, and publishes `.output/public`.

In the repository settings:

1. Open **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Add repository variables if your URL differs from the defaults.

| Variable | Default | Use |
| --- | --- | --- |
| `NUXT_APP_BASE_URL` | auto (`/<repo>/` for project sites) | Set to `/` for a user site or custom domain, or `/<repo>/` for a project Pages site |
| `NUXT_PUBLIC_SITE_URL` | auto (`https://<user>.github.io/<repo>/`) | Canonical URL, Open Graph, JSON-LD |

For a user site such as `https://matiaslance.github.io`, keep the base URL as `/`. For `https://<user>.github.io/<repo>/`, set `NUXT_APP_BASE_URL` to `/<repo>/`.

The generated output includes `.nojekyll` from `public/`, so GitHub Pages serves Nuxt's `_nuxt/` assets correctly.

### Docker

Build the static site and serve it with Nginx:

```bash
docker compose up --build -d
```

Open [http://localhost:8080](http://localhost:8080).

```bash
docker compose logs -f
docker compose down
```

Copy `.env.example` to `.env` to change the host port, base URL, or canonical site URL. Nginx caches `_nuxt/` assets immutably and falls back to `index.html` for anchor-based navigation.

The compose file also defines an `api` service (built from the `api` stage) that runs the contact endpoint on host port `API_PORT` (default 3001). Configure `CONTACT_API_TOKEN`, `GMAIL_USER`, and `GMAIL_APP_PASSWORD` in `.env`.

For hot reload inside Docker:

```bash
docker compose -f docker-compose.dev.yml up
```

Open [http://localhost:3000](http://localhost:3000).

If a previous dependency install was interrupted and the dev container fails with `ENOTEMPTY` on `node_modules`, reset the dependency volume:

```bash
docker compose -f docker-compose.dev.yml down -v
docker compose -f docker-compose.dev.yml up -d
```

## SEO assets

- `public/favicon.svg` — MM monogram favicon
- `public/site.webmanifest` — install metadata and theme color
- `public/robots.txt` — crawl policy and sitemap location
- `public/sitemap.xml` — canonical page entry
- `app.vue` — `useSeoMeta`, canonical link, and Person structured data

If the production domain changes, update `NUXT_PUBLIC_SITE_URL`, `public/robots.txt`, and `public/sitemap.xml` together.
