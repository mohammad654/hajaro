# Hajaro Coaching

Website and coaching platform for Hajaro Coaching, built with **Angular 22** (standalone components, signals,
zoneless change detection, prerendering).

It has the public website, an interactive muscle chart, an exercise library, training programs, a workout planner,
nutrition calculators and a blog, plus a client dashboard and a coach admin that run as a demo until a backend is
connected.

Live: https://mohammad654.github.io/hajaro/

---

## Commands

```bash
npm install
npm start                  # dev server → http://localhost:4200/
npm run verify             # types, formatting, Dutch texts and images; run it before every commit
npm run build:pages        # production build for GitHub Pages (static files in dist/hajaro/browser)
npm run build              # production build for a Node host
npm run serve:ssr:hajaro   # serve that Node build → http://localhost:4000
bash deploy-hajaro.sh      # publish the committed main branch to GitHub Pages
```

`deploy-hajaro.sh` publishes exactly what is committed on `main`. It stops when there are uncommitted changes or
when a check fails, and it never commits for you.

---

## Before launch

| What                                                                                                 | Where                                                                      |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Email address (now empty, so the site shows phone and WhatsApp only)                                 | `src/app/core/config/site.config.ts`                                       |
| Reply time promise, service area, social links, business address                                     | `src/app/core/config/site.config.ts`                                       |
| Trainer photo and biography. **A stock photo stands in for the trainer** on the home and About pages | `core/data/site-content.data.ts` (`trainerPhotoUrl`, texts)                |
| Qualifications, competitions, awards. Only items marked verified are shown                           | `core/data/site-content.data.ts`                                           |
| Package prices (currently **examples**)                                                              | `core/data/packages.data.ts`                                               |
| Program prices                                                                                       | `core/data/programs.data.ts`                                               |
| Client results. Shown only when published **and** consent is confirmed; starts empty on purpose      | `core/data/portal-demo.data.ts`                                            |
| Photos without a confirmed licence                                                                   | see [IMAGE_CREDITS.md](IMAGE_CREDITS.md)                                   |
| Legal pages: have them reviewed for your jurisdiction                                                | `src/app/features/legal/legal-content.ts`                                  |
| Google Analytics and Search Console                                                                  | `environment.ts` → `analytics` (Analytics loads only after cookie consent) |

Text in square brackets, such as `[TODO-FACT: …]`, still has to be written by the trainer. It is never shown on
the website.

**Changes made in the coach admin are saved in that browser only** while there is no backend, and that browser keeps
showing them. To change the live website, edit the files above and deploy.

---

## Hosting

### GitHub Pages (now)

GitHub Pages serves files only, so `src/server.ts` does not run there:

- The contact form opens WhatsApp with the message filled in, instead of sending an email.
- Old and Dutch addresses do not redirect.
- `robots.txt` has no effect below `/hajaro/`. Submit `sitemap.xml` in Google Search Console instead.

### Own domain, still static

1. Set `siteUrl` in `src/environments/environment.ts` (canonical URLs, sitemap, share images).
2. Change `--base-href=/hajaro/` to `/` in the `build:pages` script, and the address in `deploy-hajaro.sh`.
3. For GitHub Pages, set the domain in the repository settings and add `--cname=<domain>` to the `ng deploy` line.

### Node host (contact form by email, redirects)

1. Set `siteUrl`, and set `contactEndpoint` to `/api/contact`.
2. Run `npm run build` and start `node dist/hajaro/server/server.mjs`.
3. Set the variables from [.env.example](.env.example): allowed hosts, proxy and SMTP.

---

## Languages

The site is in English only for now. The Dutch translation (`src/locale/messages.nl.xlf`) and the language setup are
still there; the comment in `src/app/core/i18n/locales.ts` lists what to restore. Until then, keep marking visible
text with `i18n` (templates) or `$localize` (TypeScript).

## Photos

Photos live in `images/` and are published at `images/home/`. To add one:

1. Save it as WebP, at most 1600 px wide, as `<name>-large.webp`, plus an 800 px copy as `<name>.webp`. Phones load
   the small one. A photo that is never shown wider than 800 px needs only `<name>.webp`.
2. Reference it in `src/app/core/data/photos.data.ts`, or in the page itself.
3. Add its source and licence to [IMAGE_CREDITS.md](IMAGE_CREDITS.md).
4. Run `npm run images:check`. It reports missing files and files nobody uses.

Each article also has a 1200 × 630 share image: `public/images/og/<article-slug>.jpg`.

## Demo mode

`environment.useMockApi` is `true`: there is no backend, and everything is stored in the visitor's own browser. Real
clients cannot sign in yet. `/login` offers **Explore as client** and **Explore as coach** to show both areas. The
page is not linked from the website.

---

## Architecture

```
src/
├─ environments/              environment config (siteUrl, API, mock mode, analytics)
├─ server.ts                  Express server for a Node host: security headers, redirects, contact route
├─ seo-files.ts               sitemap + robots generated from the same content data the app renders
├─ styles/                    design system: tokens, base, typography, layout, components, mixins
└─ app/
   ├─ core/
   │  ├─ api/                 repository boundary: EntityRepository + Local (demo) and HTTP adapters,
   │  │                       ApiError, interceptors (credentials, error normalisation)
   │  ├─ auth/                AuthService (cookie sessions / demo accounts), role guards
   │  ├─ config/              site, navigation and photo config
   │  ├─ contact/             enquiry options, sending by WhatsApp or by email
   │  ├─ data/                seed content: muscles, anatomy shapes, exercises, programs, services…
   │  ├─ data-access/         signal-based stores per domain (one file each → lean lazy chunks)
   │  ├─ i18n/                languages and translated URLs
   │  ├─ layout/              header, footer, portal shell for the dashboards
   │  ├─ models/              strongly typed domain models
   │  ├─ seo/                 SeoService (meta, canonical, OG, JSON-LD), schema builders, 404 status
   │  └─ services/            storage, toasts, global error handler, analytics, hydration readiness
   ├─ shared/                 anatomy figure, cards, UI primitives, form helpers, pipes
   └─ features/               lazy-loaded pages
      ├─ home, about, services, programs, exercises, nutrition, transformations, pricing, blog, contact, legal
      ├─ muscle-chart/        anatomy explorer · muscle detail panel · workout chart table · split programs
      ├─ planner/             routine builder (FormArray) · session tracker · session history
      ├─ dashboard/           client portal (ClientPortal facade scopes all data to the signed-in user)
      └─ admin/               resource registry + generic list/editor, workout chart builder,
                              client management, inquiries, site content & SEO
```

### Key decisions

- **API boundary.** Features depend only on `EntityRepository<T>`. `injectRepository()` returns the localStorage
  adapter in demo mode or the REST adapter otherwise — no feature code changes when the backend arrives.
- **Signals everywhere** for state; RxJS only for async I/O (HTTP, router events, form streams).
- **Admin resource registry** (`features/admin/resources/resource.registry.ts`): one declarative config per entity
  (columns, search, filter, form schema, mapping) drives generic list and edit pages. Adding a manageable entity
  is a config, not new pages. Richer workflows (clients, workout chart builder, site content) have custom pages.
- **Articles are structured blocks**, not HTML — rendering is XSS-safe and the table of contents is generated
  automatically. The admin uses a small, safe markup (`## heading`, `- list`, `> callout`, `[link](/path)`).
- **Hydration safety.** Prerendered pages never depend on query params, sessions or storage during the first
  render; `ClientReady` applies those immediately after hydration.

---

## Backend API contract (when `useMockApi: false`)

Base URL: `environment.apiBaseUrl` (default `/api`). JSON everywhere. Authentication uses an **httpOnly session
cookie**; the frontend never reads or stores tokens.

| Endpoint                                              | Purpose                           |
| ----------------------------------------------------- | --------------------------------- |
| `POST /auth/login` `{ email, password }` → `AuthUser` | Sign in (sets the session cookie) |
| `GET /auth/me` → `AuthUser`                           | Restore session                   |
| `POST /auth/logout`                                   | Sign out                          |
| `GET /{resource}` → `T[]`                             | List                              |
| `POST /{resource}` → `T`                              | Create                            |
| `PATCH /{resource}/{id}` → `T`                        | Update                            |
| `DELETE /{resource}/{id}`                             | Delete                            |

Resources: `exercises`, `programs`, `services`, `packages`, `articles`, `site-content`, `transformations`,
`testimonials`, `inquiries`, `bookings`, `clients`, `measurements`, `progress-photos`, `check-ins`,
`notifications`, `routines`, `workout-sessions`.

The backend **must** enforce authorisation: clients may only read/write their own records (`clientId` /
`ownerId` = session user); admin-only resources require the `admin` role. Frontend validation is a UX layer and
never replaces server-side validation. Validation errors may be returned as `{ message, errors: { field: msg } }`.

---

## SEO

- All 104 public pages are prerendered, each with its own title, description, canonical URL and share tags.
- JSON-LD: Organization (and LocalBusiness once an address is set), WebSite, Person, Service, Course (programs),
  Article, HowTo (exercise steps), OfferCatalog (pricing) and BreadcrumbList. No ratings or reviews.
- `sitemap.xml` and `robots.txt` are generated from the same data as the pages.
- Login, dashboard and admin are excluded from search engines.

## Accessibility and performance

- Landmarks, one h1 per page, a skip link, visible focus, labelled forms with linked errors, a keyboard-operable
  muscle chart, and `prefers-reduced-motion` respected.
- Sections below the first screen hydrate only when they come into view. Photos have a phone and a desktop size,
  fonts are self-hosted, and videos load on click.

## Testing

There are no automated tests, by choice. Before a release: run `npm run verify`, build, and check the running site.
