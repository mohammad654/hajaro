# Hajaro: project structure and working rules

Put this file in the project root. Tell the AI at the start of every session:
"Read PROJECT_STRUCTURE.md first. Do not scan the project. Do only the task I give you."

---

## 1. Current phase: LIVE, ENGLISH ONLY

Phases 1, 2, 4 and 5 are done (see section 8). The site is live in English on GitHub Pages.

**Do:**
- Keep the current colours, fonts and look. Do not change the palette.
- Write visible text in English, with `i18n` or `$localize` markers.
- Keep all pages and routes.
- Run `npm run verify` before every commit. Publish with `bash deploy-hajaro.sh`.

**Do not (yet):**
- No Dutch. Do not touch the NL translation file.
- No tests.
- No new dependencies without asking.

If a task needs something from a later phase, do the minimum and add one line to "Deferred list" (section 6).

---

## 2. Token-saving rules (the AI must follow these)

1. Read this file first. Use the map in section 3 instead of exploring the project.
2. Read only the files the task needs. Never open: `node_modules`, `dist`, `.angular`, `.git`, lock files, images, fonts, videos, source maps, generated files.
3. To find something, search with grep or file name first, then read only the relevant lines or file.
4. Do not read a file twice in one session. Do not re-read a file you just edited.
5. Edit in place with small changes. Never rewrite a whole file to change a few lines.
6. Do not paste code back to me. Do not explain what the code does.
7. Reply in 5 lines or fewer: what changed, which files. Then stop.
8. One task per message. Do not start extra work. Do not suggest ideas unless asked.
9. After each task, add one line to the "Change log" (section 7) and update the map in section 3 only if files were added, moved or deleted.
10. Do not create new documentation, reports or summaries. This file is the only notes file.

---

## 3. Project map (fill in once, keep it updated)

Generate the tree once and paste it here, instead of exploring every session:

```bash
tree -a -I 'node_modules|dist|.angular|.git|*.png|*.jpg|*.jpeg|*.webp|*.avif|*.svg|*.mp4|*.woff2' -L 4
```

(If `tree` is not installed: `find . -type f -not -path './node_modules/*' -not -path './dist/*' -not -path './.angular/*' -not -path './.git/*' | head -200`)

```text
src
├── app
│   ├── core
│   │   ├── api
│   │   ├── auth
│   │   ├── config
│   │   ├── contact
│   │   ├── data
│   │   ├── data-access
│   │   ├── i18n
│   │   ├── layout (public layout, header, footer, portal shell)
│   │   ├── models
│   │   ├── seo
│   │   └── services
│   ├── features
│   │   ├── about
│   │   ├── admin
│   │   ├── auth
│   │   ├── blog
│   │   ├── contact
│   │   ├── dashboard
│   │   ├── exercises
│   │   ├── home
│   │   ├── legal
│   │   ├── muscle-chart
│   │   ├── not-found
│   │   ├── nutrition
│   │   ├── planner
│   │   ├── pricing
│   │   ├── programs
│   │   ├── services
│   │   └── transformations
│   └── shared
│       ├── anatomy
│       ├── cards
│       ├── forms
│       ├── pipes
│       └── ui
├── environments
├── locale
├── server
└── styles
images/   site photos (WebP: <name>-large.webp for wide screens, <name>.webp for phones), published at images/home/
public/   fonts/, icons/, images/anatomy/, images/og/ (share images), manifest.webmanifest
scripts/  i18n.mjs, check-images.mjs, export-static.mjs (finishes the GitHub Pages build)
hajaro.svg   original logo artwork; the site draws it in src/app/shared/ui/logo.ts
```

### Key locations (fill in)
| What | Path |
|---|---|
| Routes | `src/app/app.routes.ts` |
| Global styles and tokens | `src/styles/` (`_tokens` with every token and the breakpoints, `_mixins`, `_components`, `_layout`, `_typography`) |
| EN translations | source text in templates (`i18n`) and `$localize`; extracted to `src/locale/messages.xlf` |
| NL translations (do not touch until Dutch returns) | `src/locale/messages.nl.xlf` |
| Header / nav | `src/app/core/layout/site-header/`, links in `src/app/core/config/navigation.config.ts` |
| Footer | `src/app/core/layout/site-footer/` |
| Home page | `src/app/features/home/` (`sections/`, `home.content.ts`) |
| Other pages | see the Pages table |
| Shared components | `src/app/shared/` (`ui/` incl. Section, SectionHeading, PageHero, Backdrop, ContactDetails; `cards/`; `forms/` incl. SelectFilters; `anatomy/`; `pipes/`) |
| Page content data | `src/app/core/data/` (incl. `photos.data.ts`, `coaching-steps.data.ts`) and per-feature `*.content.ts` |
| Images and assets | `images/` (published at `images/home/`), `public/`; stock credits in `IMAGE_CREDITS.md` |

### Pages
| Page | Route | Component path | Sections on the page |
|---|---|---|---|
| Home | `/` | `src/app/features/home/home-page.ts` | Hero, services, process, coach, muscles, CTA (`sections/`) |
| About | `/about` | `src/app/features/about/about-page.ts` | Bio and photo, method, credentials, reasons, CTA |
| Services | `/services` | `src/app/features/services/services-page.ts` | Service cards, fit table, FAQ, CTA |
| Service detail | `/services/:slug` | `src/app/features/services/service-detail-page.ts` | Details, summary sidebar, related programs, CTA |
| Programs | `/programs` | `src/app/features/programs/programs-page.ts` | Filters, program cards, CTA |
| Program detail | `/programs/:slug` | `src/app/features/programs/program-detail-page.ts` | Overview, schedule, sidebar, related, CTA |
| Exercises | `/exercises` | `src/app/features/exercises/exercise-library-page.ts` | Search, filters, exercise cards, linked index of all exercises |
| Exercise detail | `/exercises/:slug` | `src/app/features/exercises/exercise-detail-page.ts` | Technique, muscles sidebar, related |
| Muscle chart | `/muscle-chart` | `src/app/features/muscle-chart/muscle-chart-page.ts` | Explorer, workout chart, splits, overview, CTA |
| Workout planner | `/workout-planner` | `src/app/features/planner/workout-planner-page.ts` | Planner tool |
| Nutrition | `/nutrition` | `src/app/features/nutrition/nutrition-page.ts` | Topics, articles, CTA |
| Calculators | `/nutrition/calculators` | `src/app/features/nutrition/calculators-page.ts` | Calculator tool, CTA |
| Results | `/results` (`/transformations` in code) | `src/app/features/transformations/transformations-page.ts` | Client stories, quotes, consent, CTA |
| Pricing | `/pricing` | `src/app/features/pricing/pricing-page.ts` | Packages, comparison, FAQ, CTA |
| Blog | `/blog`, `/blog/category/:category` | `src/app/features/blog/blog-page.ts` | Categories, article cards, CTA |
| Article | `/blog/:slug` | `src/app/features/blog/article-page.ts` | Article, related, CTA |
| Contact | `/contact` | `src/app/features/contact/contact-page.ts` | Form, details sidebar |
| Login | `/login` | `src/app/features/auth/login-page.ts` | Sign-in card, illustration |
| Legal | `/privacy`, `/terms`, `/disclaimer` | `src/app/features/legal/legal-page.ts` | Legal text |
| 404 | `**` | `src/app/features/not-found/not-found-page.ts` | Message and links |

### Image tracker

Files are in `images/`, published at `images/home/`; display photos are listed in `src/app/core/data/photos.data.ts`.
The table gives the phone file; most photos also have a `-large.webp`. How to add a photo: see README.md.

| Page | Spot | File | Status |
|---|---|---|---|
| Home | Hero carousel | `hireink-fitness-3679464.webp`, `johan_benitez99co-ai-generated-9372728.webp`, `zuzyusa-dumbbell-3167417.webp` | taken |
| Home | Service cards | `useche360-ai-generated-8757611.webp`, `andrey_braynsk-man-5886567.webp`, `jandersnunes-slimming-8748460.webp`, `sit-ups-gym-floor.webp` (Online Coaching, 678 px wide) | taken |
| Home | Trainer teaser | `luissantos2020-fitness-5991125.webp` | taken (demo) |
| Home | Process background | `louisbauer-sports-1882719.webp` | taken |
| Home | Muscles preview | `iamfosna-man-7847247.webp`, `gomateyfitness-woman-9400023.webp`, `bdmh-man-9330135.webp` | taken |
| Programs | Top (background) | `arttower-man-4982014.webp` | placed |
| Exercises | Top (background) | `iamfosna-man-7847247.webp` (reused from the homepage muscles strip; darkened wide background here, square crop there) | placed (reuse) |
| Blog | Top (background) | `dumbbells-apples-clipboard-flat-lay.webp` (Pexels, see `IMAGE_CREDITS.md`) | stock |
| Blog + article | Progressive overload | `u_pcjeppoe5t-bodybuilder-8017875.webp` (top crop) | placed |
| Blog + article | Squat technique | `layers-sketch-4801606.webp` | placed |
| Blog + article | Fat loss | `waist-measuring-tape.webp` | placed, low resolution |
| Blog + article | Training consistency | `hansuan_fabregas-ai-generated-8706772.webp` | placed |
| Blog + article | Sleep and recovery | `man-sleeping-dark-bedroom.webp` (Pexels, see `IMAGE_CREDITS.md`) | stock |
| Blog + article | Creatine | `supplement-powder-scoop.webp` (Pexels, see `IMAGE_CREDITS.md`) | stock |
| Blog + article | Protein | `chicken-salad-soft-boiled-eggs.webp` (Pexels, see `IMAGE_CREDITS.md`) | stock |
| About | Top (background) | `empty-gym-rig-rings.webp` (Pexels, see `IMAGE_CREDITS.md`), empty gym, no people | stock |
| About | Trainer photo | `luissantos2020-fitness-5991125.webp` (reused from the homepage teaser, crop shifted left) | taken (demo) |
| Transformations | Top (background) | `barbell-dark-gym-floor.webp` (Pexels, see `IMAGE_CREDITS.md`), equipment only, no people | stock |
| Transformations | Before and after | none, real client photos only | placeholder, see Deferred list |
| Services | Top (background) | `louisbauer-sports-1882719.webp` (reused from the homepage process background) | placed (reuse) |
| Nutrition | Top (background) | `meal-prep-chicken-rice-broccoli.webp` (Pexels, see `IMAGE_CREDITS.md`), darkened | stock |
| Exercise detail | Dumbbell Curl sidebar | `dumbbell-curl.webp` | placed, small size only (662 px wide) |
| Exercise detail | Other exercises | none | missing, see Deferred list |
| Muscle chart | Intro card | `torso-black-and-white.webp` | placed, small size only (678 px wide) |
| Muscle chart | Overview | existing `images/anatomy/muscle-groups-overview.webp` | path fixed for sub-path hosting |
| Login | Beside the form, desktop only | `marijakes-athlete-8806355.webp` | placed |
| Workout planner | Top (background) | `markusspiske-fitness-594143.webp` (darkened) | placed |
| Calculators | Top (background) | `kitchen-scale-weighing-bowl.webp` (Pexels, see `IMAGE_CREDITS.md`) | stock |
| Pricing | Top (background) | `barbell-plate-rubber-floor.webp` (Pexels, see `IMAGE_CREDITS.md`) | stock |
| All pages with a closing CTA | CTA panel (background) | `dumbbells-overhead-dark-floor.webp` (Pexels, see `IMAGE_CREDITS.md`), darkened, equipment only | stock |
| Service detail, program detail, contact, legal, 404 | none | none | no image needed |

Unused source files (infographics, silhouettes, logos, PDFs, watermarked images) were deleted on 2026-12-07; they remain in git history.

---

## 4. Stack (fill in once)

- Angular version: 22 (zoneless, SSR and prerendering)
- Styling: SCSS; tokens in `src/styles/_tokens.scss`, breakpoints and mixins in `src/styles/_mixins.scss`
- i18n approach: `@angular/localize`
- Components: standalone, OnPush, signals
- Package manager: npm

---

## 5. Layout spec

**Look:** keep the current colours and fonts. Strong, clean, gym and bodybuilding feel. Clear hierarchy, generous spacing, large readable headings, real photos of the trainer and exercises.

**Breakpoints:** 360 (small phone), 768 (tablet), 1024 (laptop), 1440 (desktop). Mobile first.

**Page frame (all pages):**
1. Header: logo, navigation, language switcher, one call-to-action button. Sticky. Mobile menu slides in.
2. Page hero or title area.
3. Content sections, each with one purpose.
4. Footer: contact, links, socials.

**Home page order (shorter version):**
1. Hero with headline, one sentence, one primary button
2. Services overview (cards)
3. How it works (short steps)
4. Trainer teaser (photo and two or three sentences)
5. Muscles and exercises preview (muscle group selector or cards, links to the full page)
6. Final call to action

Everything else lives on its own page.

**Layout rules:**
- One container width, one spacing scale, one set of section paddings, reused everywhere.
- Grid and flexbox, no fixed pixel widths for content.
- Images keep their aspect ratio, with set width and height to avoid layout jumps.
- Light motion only: scroll reveal, hover and focus states, smooth menu. Animate only `transform` and `opacity`. Respect `prefers-reduced-motion`.
- Buttons use dark text on the accent colour if the current accent is bright.

---

## 6. Deferred list (the AI appends here, one line each)

Things that belong to a later phase. Do not do them now.

- Missing image: homepage trainer teaser shows a stock demo photo (`luissantos2020-fitness-5991125.webp`); replace it with a well-lit portrait or half-body photo of the real trainer (4:5) before launch.
- Review before launch: the homepage Online Coaching card uses a stand-in sit-up photo (`sit-ups-gym-floor.webp`, 678 px wide, licence unknown); a client checking in on a phone or laptop (4:3) would fit better.
- Review before launch: the Personal Bodybuilding Coaching card uses an AI-generated photo (`useche360-ai-generated-8757611.webp`).
- Review before launch: the muscles preview photo `gomateyfitness-woman-9400023.webp` looks AI-generated.
- Review before launch: hero slide 2 uses an AI-generated photo (`johan_benitez99co-ai-generated-9372728.webp`).
- Re-enable Dutch: add 'nl' to the language config, restore the switcher, sync NL file.
- Missing image: About, trainer photo shows the same stock demo photo as the homepage teaser; set `trainerPhotoUrl` to a real portrait of the trainer (4:5) before launch.
- Missing image: Services, top area shows a reused dumbbell photo; the coach working with a client (3:2) would fit better.
- Missing image: Transformations, cards need real client before and after photos, published with consent (3:4).
- Missing image: exercise detail pages need a demonstration photo per exercise (3:2); only Dumbbell Curl has one.
- Review before launch: blog photos `hansuan_fabregas-ai-generated-8706772.webp` (AI-generated) and `u_pcjeppoe5t-bodybuilder-8017875.webp` (looks AI-generated).
- Review before launch: confirm the licence of the fat-loss photo (`waist-measuring-tape.webp`, its original name looked like a Freepik file) and replace it with a larger version; it is 626 px wide.
- Review before launch: confirm the licence of `dumbbell-curl.webp` and `torso-black-and-white.webp` (no source in the file name) and replace them with larger versions.
- Phase 3: run `npm run i18n` and add Dutch targets for every new or changed English string, including the launch pass of 2026-12-19 (contact form, privacy text, planner, calculators, exercise index, Results page).
- Phase 3: check that the desktop nav still fits at 1024 px with the longer Dutch labels (link padding is tighter below 1440 px).
- Launch: own domain, real trainer photo and biography, real prices, legal review (see README "Before launch").
- Backend: clients cannot sign in yet. The packages mention a client dashboard, which exists only as a demo.
- Phase 3: Dutch URLs redirect only on a Node host, not on GitHub Pages.

---

## 7. Change log (the AI appends here, one line each)

Format: `YYYY-MM-DD | task | files`

- 2026-11-18 | Homepage images placed, anatomy figures moved to a new muscles preview | `angular.json`, `src/app/features/home/home-page.ts`, `src/app/features/home/sections/home-{hero,services,muscles}.ts`, `home-hero.scss`, `src/app/shared/ui/media-frame.ts`
- 2026-11-18 | English-only mode, Dutch disabled through `ENABLED_LANGUAGES` | `angular.json`, `src/server.ts`, `src/legacy-redirects.ts`, `src/app/core/i18n/{locales,paths}.ts`, `src/app/core/api/local-entity-repository.ts`, `src/app/layout/site-header/site-header.{ts,html}`
- 2026-11-18 | Homepage image review: new hero photo, photo strip in the muscles preview | `src/app/features/home/sections/home-{hero,muscles}.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-18 | Demo photo in the homepage trainer teaser | `src/app/features/home/sections/home-coach.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-18 | Homepage hero Bootstrap carousel, added `bootstrap` | `package.json`, `package-lock.json`, `src/bootstrap-carousel.d.ts`, `src/app/features/home/home.content.ts`, `src/app/features/home/sections/home-hero.{ts,scss}`, `PROJECT_STRUCTURE.md`
- 2026-11-18 | Hero carousel animation: image zoom, typed headline, staged sentence and button | `src/app/shared/ui/typewriter.ts`, `src/app/features/home/sections/home-hero.{ts,scss}`, `PROJECT_STRUCTURE.md`
- 2026-11-18 | Updated project guidance for the English-only phase | `CLAUDE.md`, `PROJECT_STRUCTURE.md`
- 2026-11-18 | Hero typing cursor disappears when typing ends | `src/app/shared/ui/typewriter.ts`, `src/app/features/home/sections/home-hero.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-18 | Larger text in the hero feature row | `src/app/features/home/sections/home-hero.scss`, `PROJECT_STRUCTURE.md`
- 2026-11-18 | Hero feature labels stay on one line | `src/app/features/home/sections/home-hero.scss`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Hero carousel keeps moving with the pointer on the hero; only the controls and button pause it | `src/app/features/home/sections/home-hero.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Background photo in the homepage "How coaching works" section | `src/app/features/home/sections/home-process.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Images on inner pages: optional page hero photo, Programs and Exercises heroes, four blog photos, image tracker | `src/app/shared/ui/page-hero.ts`, `src/app/shared/cards/article-card.ts`, `src/app/features/programs/programs-page.html`, `src/app/features/exercises/exercise-library-page.html`, `src/app/features/blog/article-page.{ts,html}`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Shared motion and page hero: scroll reveal for grids, hero text reveal, hero image placeholder, Pages table | `src/styles/_components.scss`, `src/app/shared/ui/page-hero.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Home: scroll reveal on the service cards | `src/app/features/home/sections/home-services.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | About: narrower photo column, capped photo size on phones and tablets, scroll reveal; trainer photo stays a placeholder | `src/app/features/about/about-page.{html,scss}`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Services: hero image placeholder, scroll reveal, icon hover | `src/app/features/services/services-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Service detail: audience and benefits side by side, scroll reveal on related programs | `src/app/features/services/service-detail-page.html`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Programs: filter columns can shrink, scroll reveal on cards | `src/app/features/programs/programs-page.{html,scss}`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Program detail: standard spacing and scroll reveal for related programs | `src/app/features/programs/program-detail-page.html`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Exercises: full-width search on tablets, safer card columns, scroll reveal | `src/app/features/exercises/exercise-library-page.{html,scss}`, `src/app/shared/cards/exercise-card.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Exercise detail: dumbbell curl photo in the sidebar, standard related section, scroll reveal | `src/app/features/exercises/exercise-detail-page.{html,scss,ts}`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Muscle chart: torso photo in the intro card, overview image path works under a sub-path | `src/app/features/muscle-chart/muscle-chart-page.{html,scss,ts}`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Nutrition: hero image placeholder, standard article heading, scroll reveal | `src/app/features/nutrition/nutrition-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Transformations: larger before and after photos on desktop, scroll reveal; no stock photos used | `src/app/features/transformations/transformations-page.{html,scss}`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Pricing: comparison labels stay visible while scrolling sideways, scroll reveal on packages | `src/app/features/pricing/pricing-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Blog: scroll reveal on cards, gentle image zoom on hover and focus | `src/app/features/blog/blog-page.ts`, `src/app/shared/cards/article-card.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Article: standard spacing and scroll reveal for related articles | `src/app/features/blog/article-page.html`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Login: athlete illustration beside the form on desktop | `src/app/features/auth/login-page.{html,scss,ts}`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Reviewed with no change needed: workout planner, calculators, contact, legal, 404 | `PROJECT_STRUCTURE.md`
- 2026-11-19 | Server no longer logs an error when a visitor cancels a page request | `src/server.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Home: photo on the Online Coaching card | `src/app/features/home/sections/home-services.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | About: demo trainer photo until a real one is set | `src/app/features/about/about-page.{ts,html}`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | About: icons on the four "How I work" steps, hover state | `src/app/features/about/about-page.{ts,html,scss}`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Fixed image `sizes` values in pixels, which made NgOptimizedImage throw (About, exercise detail, muscle chart, login, article) | `src/app/features/{about/about-page,exercises/exercise-detail-page,muscle-chart/muscle-chart-page,auth/login-page,blog/article-page}.html`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Services: hero photo (reused dumbbell photo) instead of the placeholder | `src/app/features/services/services-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Exercises: hero photo shows a lifter at the bench press instead of a dumbbell rack | `src/app/features/exercises/exercise-library-page.html`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Exercises: hero photo moved behind the text as a darkened background; page hero gained `imageBackground` | `src/app/shared/ui/page-hero.ts`, `src/app/features/exercises/exercise-library-page.html`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Workout planner: darkened dumbbell-rack photo as the hero background | `src/app/features/planner/workout-planner-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Nutrition hero: no food photo in `images/`, placeholder kept | `PROJECT_STRUCTURE.md`
- 2026-11-19 | Nutrition: downloaded Pexels meal-prep photo in the hero | `images/meal-prep-chicken-rice-broccoli.webp`, `IMAGE_CREDITS.md`, `src/app/features/nutrition/nutrition-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Calculators: downloaded Pexels kitchen-scale photo in the hero | `images/kitchen-scale-weighing-bowl.webp`, `IMAGE_CREDITS.md`, `src/app/features/nutrition/calculators-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Blog: downloaded Pexels photos for the sleep and creatine articles (cards and article pages) | `images/{man-sleeping-dark-bedroom,supplement-powder-scoop}.webp`, `IMAGE_CREDITS.md`, `src/app/shared/cards/article-card.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Calculators: hero photo moved behind the text as a darkened background | `src/app/features/nutrition/calculators-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Transformations: downloaded Pexels barbell photo as a darkened hero background (equipment only, no people) | `images/barbell-dark-gym-floor.webp`, `IMAGE_CREDITS.md`, `src/app/features/transformations/transformations-page.html`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Pricing: downloaded Pexels barbell photo as a darkened hero background | `images/barbell-plate-rubber-floor.webp`, `IMAGE_CREDITS.md`, `src/app/features/pricing/pricing-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Blog: downloaded Pexels flat lay (dumbbells, apples, clipboard) as a darkened hero background | `images/dumbbells-apples-clipboard-flat-lay.webp`, `IMAGE_CREDITS.md`, `src/app/features/blog/blog-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Blog and Exercises: category chips wrap onto new lines instead of scrolling sideways | `src/app/features/blog/blog-page.ts`, `src/app/features/exercises/exercise-library-page.scss`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Blog: choosing a category keeps the scroll position instead of jumping to the top | `src/app/features/blog/blog-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | About: method step icons in the corner opposite the number (styles were stale in the dev server); Services: hero photo moved behind the text as a darkened background | `src/app/features/services/services-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Programs: hero photo moved behind the text as a darkened background | `src/app/features/programs/programs-page.html`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | CLAUDE.md review: added the server's `$localize` passthrough import order and the admin article markup | `CLAUDE.md`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Senior pass step 1, design system: breakpoints 360/768/1024/1440, scrim, glow, chart, tracking, tap and icon-box tokens; literal colours, radii, font sizes and letter-spacing replaced; shared `.icon-tile`; 44 px touch targets; no `!important`, `::ng-deep` or inline styles left without reason | `src/styles/*`, header, footer, portal shell, about, services, nutrition, home sections, media frame, article card, planner, muscle chart, dashboard progress, admin list, `CLAUDE.md`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Senior pass step 2, layout: homepage order matches the spec (services, process, trainer, muscles), muscles intro line, step numbers from a CSS counter; fluid columns instead of fixed pixels (article, calculator, muscle chart, sidebar, footer, filters, cards); hover cue only on clickable cards; fixed CTA heading id (a counter broke SSR ids); pricing FAQ eyebrow | `src/app/features/{home,about,blog,nutrition,muscle-chart,exercises,pricing,transformations}`, `src/app/layout/site-footer`, `src/app/shared/{cards/program-card,ui/cta-section,ui/page-hero}.ts`, `src/styles/{_layout,_components}.scss`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Senior pass step 3, images: remaining local images reviewed (all infographics, none usable); downloaded Pexels chicken-and-egg bowl for the protein article; other images already fit their sections | `images/chicken-salad-soft-boiled-eggs.webp`, `IMAGE_CREDITS.md`, `src/app/shared/cards/article-card.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Senior pass step 4, icons: About "What you can expect" cards get icon tiles (target, book, message, shield); form field errors get an alert icon; method and reason icons typed as `IconName`; field error default label localised | `src/app/features/about/about-page.{ts,html,scss}`, `src/app/shared/forms/field-error.ts`, `src/styles/_components.scss`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Senior pass step 5, code quality: article page computes its image and internal link routes once (no parsing in the template); reviewed OnPush, signals, control flow, typing and subscriptions with no other change needed | `src/app/features/blog/article-page.{ts,html}`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Senior pass step 6, dead code: removed unused global classes (`.display`, `.text-accent`, `.grid--auto`), the unused Barlow 600 font file and `muscle-groups-overview-640.webp`; unused files in `images/` (PDFs, infographics, silhouettes, logos) are excluded from the build in `angular.json` but kept on disk; no unused components, services or packages found | `src/styles/{_typography,_layout,_fonts}.scss`, `public/fonts/barlow-condensed-latin-600.woff2` (deleted), `public/images/anatomy/muscle-groups-overview-640.webp` (deleted), `angular.json`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Senior pass step 7, performance: deferred hydration (`@defer (hydrate on viewport)`) for every closing CTA, both FAQ lists, the muscle-chart split table and the homepage coach teaser; routes already lazy, fonts self-hosted with two preloads, Barlow 600 dropped | `src/app/features/{home,about,blog,muscle-chart,nutrition,pricing,programs,services,transformations}/*`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Senior pass step 8, review by reading: TypeScript and template diffs, inline Sass `@use`, selector order and translation markers checked; pricing label widths in rem; project map and key locations filled in | `src/app/features/pricing/pricing-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | About: downloaded Pexels empty-gym photo as a darkened hero background (no people, so it does not pose as the trainer); bio photo no longer marked priority | `images/empty-gym-rig-rings.webp`, `IMAGE_CREDITS.md`, `src/app/features/about/about-page.html`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Nutrition: meal-prep hero photo moved behind the text as a darkened background (alt text dropped, the photo is now decorative) | `src/app/features/nutrition/nutrition-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Pricing: shows the first 4 active packages by order (one row on desktop); cards, comparison table and offer schema use the same list; Contest Prep (order 5) stays in the data, contact form and service page | `src/app/features/pricing/pricing-page.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Shared CTA panel: downloaded Pexels overhead dumbbell photo as a darkened background, darkest behind the centred text | `images/dumbbells-overhead-dark-floor.webp`, `IMAGE_CREDITS.md`, `src/app/shared/ui/cta-section.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Fixed CTA photo `sizes` in pixels, which made NgOptimizedImage throw (NG02952) | `src/app/shared/ui/cta-section.ts`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Floating back-to-top button: appears after 300 px of scrolling, stacked above the WhatsApp button, hidden while the mobile menu is open; removed the button from the footer; more footer bottom space on phones | `src/app/shared/ui/scroll-top-button.ts` (new), `src/app/layout/public-layout.ts`, `src/app/layout/site-footer/site-footer.{html,ts,scss}`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Logo: Hajaro wordmark (HAJAR plus a 21-ray gold sun for the final O) as an inline `Logo` component, rebuilt from `hajaro_wordmark_gold_sun_replacing_circle.svg` with site font and accent tokens; replaces the H tile and text in the header and the text logo in the footer | `src/app/shared/ui/logo.ts` (new), `src/app/layout/site-header/site-header.{html,ts,scss}`, `src/app/layout/site-footer/site-footer.{html,ts,scss}`, `PROJECT_STRUCTURE.md`
- 2026-11-19 | Logo: the sun centre is now a white ring forming the letter O, as in `hajaro.svg` | `src/app/shared/ui/logo.ts`, `PROJECT_STRUCTURE.md`

- 2026-12-07 | Branch `refine/english-layout-clean`, design system: one tokens file (weights, line heights, borders, z-layers, measures, breakpoints as `--bp-*`) emitted once; shared Section, SectionHeading, Backdrop, ContactDetails, SelectFilters; global content stack, chip row, results bar, empty state, price and list styles; 44 px touch targets and hover/active states | `src/styles/*`, `src/app/shared/{ui,forms}/*`, `src/app/core/config/breakpoints.ts` (new), `CLAUDE.md`, `PROJECT_STRUCTURE.md`
- 2026-12-07 | Layout, every page: shared sections; lone cards centred; pricing 1 → 2 → 4 columns without repeated package details; service detail drops its third CTA; About drops the repeated pricing link; results empty state drops its duplicate button; article title on the type scale; tap sizes in the muscle chart, planner and calculator | `src/app/features/*`, `src/styles/_layout.scss`
- 2026-12-07 | Code: content in typed data files (`core/data/photos.data.ts`, `coaching-steps.data.ts`, feature `*.content.ts`); no `$any()` or helper calls in public templates; analytics behind the `Analytics` token; `layout/` moved to `core/layout`; NotFoundContent and WorkoutDayTable moved to `shared/ui`; takeUntilDestroyed on public-page requests | `src/app/**`
- 2026-12-07 | Cleanup and performance: 47 unused images deleted and the angular.json ignore list removed; 20 photos converted to sized WebP (11 MB → 1.3 MB); more sections hydrate on viewport; transform-only progress bar, skeleton and anatomy pulse | `images/`, `angular.json`, `IMAGE_CREDITS.md`, `src/app/**`
- 2026-12-19 | Phone and WhatsApp number, Instagram, TikTok and Facebook links added; profile icons are one shared `SocialLinks` component in the footer and the contact page's Direct contact card; Facebook icon; `tel:` links drop the spaces | `src/app/core/config/site.config.ts`, `src/app/shared/ui/{social-links (new),contact-details,whatsapp-button,icon/icons}.ts`, `src/app/core/layout/site-footer/*`, `src/app/features/contact/contact-page.ts`
- 2026-12-19 | Launch pass over the whole app: GitHub Pages export (sitemap, robots, 404, direct page URLs), contact form through WhatsApp, correct canonical URLs and share images, two photo sizes, layout fixes on every page, accessibility, demo dates relative to today, new deploy script, outdated reports removed | `scripts/{export-static,check-images}.mjs`, `src/app/core/{contact,seo,config}/`, `src/app/shared/ui/step-cards.ts`, `src/app/features/exercises/exercise-index.ts`, `src/legacy-redirects.ts`, `src/server.ts`, `images/`, `deploy-hajaro.sh`, `README.md`
- 2026-12-19 | Contact email added to the footer, contact page, legal pages and structured data | `src/app/core/config/site.config.ts`, `README.md`, `PROJECT_STRUCTURE.md`

---

## 8. Roadmap

| Phase | Focus | Status |
|---|---|---|
| 1 | English layout and visual style | Done |
| 2 | Clean code, SOLID, remove duplication and dead code | Done 2026-12-19 |
| 3 | Dutch version (sync with the Deferred list) | Later |
| 4 | SEO: titles, meta, schema, sitemap | Done for English 2026-12-19; hreflang returns with Dutch |
| 5 | Performance and accessibility pass | Done 2026-12-19 |
| 6 | Testing (by me) | Later |

When I say "start Phase N", switch to that phase, update the status table, and follow that phase's rules.

---

## 9. Prompt to start every session

```text
Read PROJECT_STRUCTURE.md first and follow it. Do not scan the project. Do only the task below, nothing else. No testing, no extra suggestions. Reply in 5 lines or fewer, log the change, and stop.

TASK: [your instruction]
```
