# FinanceForward website v1: what was built

A static Astro site for FinanceForward, built from the v0.2 handoff: the design in `design/` and public copy v0.2 (the brief's Appendix A), verbatim. PR #1 was merged into `main` on 28 Sep 2026 (merge commit `b74b043`), and `main` is deployed to production. See "Production deployment" below.

**Production:** https://financeforwardsg.com (public and indexable since 30 Sep 2026). `www.financeforwardsg.com` and `financeforward-site.vercel.app` redirect to it with a 308.

**Earlier preview:** https://financeforward-site-oel0i2u3n-nick-thierys-projects.vercel.app (Vercel Authentication: sign in with your Vercel account.)

> **Production deployment: created by mistake, now removed.** Vercel promoted the project's _first_ deployment (`dpl_8znTCpUVenBaEgCMLVEqJdpdM3qF`) to production, even though it was built and deployed with `--target=preview`. I wrongly reported it as protected: I had only tested its deployment URL. Its production alias `financeforward-site.vercel.app` was public and served the full site to anonymous visitors. At Nick's instruction I removed it with `vercel remove dpl_8znTCpUVenBaEgCMLVEqJdpdM3qF` on 28 Sep 2026. Logged out, `financeforward-site.vercel.app`, `financeforward-site-nick-thierys-projects.vercel.app` and the deployment URL now all return 404 `DEPLOYMENT_NOT_FOUND`. The project has no production deployment. The preview above is unaffected. See "Deployment" below.

## Redesign v2: the sign wall (31 Dec 2026)

The home page was rebuilt; the guide pages, 404 page, header, menu and footer take on the new type and colours. Sections below that describe the v1 look (Newsreader, cream and gold, `design/`) are kept as history.

- **Idea:** Singapore's multilingual shop signs. The hero is a wall of twelve signs with the word for "home" in each Remlo language (`src/content/signs.ts`, `SignWall.astro`).
- **Type and colour:** Archivo (expanded) for headings, Atkinson Hyperlegible Next for text, enamel sign colours in `src/styles/tokens.css`. How the font files were cut is in `src/assets/fonts/README.md`.
- **Motion:** plays once, is off under reduced motion, and the page is complete without JavaScript.
- **New section:** question 1 of Remlo's scam quiz, answerable on the page (native `<details>`, no tracking).
- **Copy:** new headline, "What we do" and "Contact" headings. No new claims, numbers or partner names.

## Launch tasks (30 Sep 2026, approved by Nick)

Done in Nick's signed-in Chrome. No passwords or 2FA codes were typed, nothing was deleted, and no other settings were changed.

| Step                           | Result                                                                                   |
| ------------------------------ | ---------------------------------------------------------------------------------------- |
| 1. Google Search Console       | **Done** (see below)                                                                     |
| 2. Google Play Console (Remlo) | **Done**: the website change is live; the privacy policy change is in review (see below) |
| 3. Old Lovable site            | **Skipped**: the project isn't in the Lovable account signed in on this browser          |
| 4. Instagram                   | **Skipped**: FinanceForward's Instagram account isn't signed in                          |

**1. Google Search Console:**

- **Account:** financeforwardinitiative@gmail.com. It was signed in as a secondary Google account and selected explicitly.
- **Property:** added a Domain property, `sc-domain:financeforwardsg.com`.
- **DNS:** added one TXT record at the apex with `vercel dns add financeforwardsg.com @ TXT "google-site-verification=9Sm8irCGMBAspdPr6V-FxjuaEgj-HiIHuB88c6SvVmU"` (record `rec_b6f32260635bf0f1080655c7`). It was served by `ns1.vercel-dns.com` and Google's resolver straight away. No other DNS record was added or changed. **Keep this record**, or the property loses verification.
- **Verification:** "Ownership verified" (method: domain name provider) on the first try.
- **Sitemap:** submitted `https://financeforwardsg.com/sitemap-index.xml` and got "Sitemap submitted successfully". Its first status showed "Couldn't fetch", which is usual for a property minutes old; the sitemap returns 200. Recheck it in a day or two.
- **URL Inspection:** `https://financeforwardsg.com/` showed "URL is not on Google" (unknown to Google), as expected for a new domain. Requesting indexing added it to the priority crawl queue.

**2. Google Play Console (Remlo, `com.remlo.app`, developer account "FinanceForward"):**

- **Before:** the dashboard showed "You have no unpublished changes".
- **Store settings → Store listing contact details:** Website changed from `https://financeforwardsg.lovable.app/` to `https://financeforwardsg.com`. Managed publishing is off, and Play publishes contact-detail edits immediately, with no review; the console confirmed "Change published". Email and phone were unchanged.
- **App content → Privacy policy:** it was still `https://remlo-iota.vercel.app/privacy`, so I changed it to `https://remloapp.com/privacy`.
- **Publishing overview:** listed exactly one pending change, "App content · Privacy policy: Set Privacy policy URL to https://remloapp.com/privacy". Nothing else was pending, so I sent it for review. It now shows under "Changes in review"; Google says reviews usually take up to 7 days.
- **Not touched:** a Play notice for Remlo, "Action by Nov 1: target API level requirements", is outside this task.

**3. Old Lovable site (`financeforwardsg.lovable.app`): skipped.**

- Lovable in this browser is signed in as nickthiery123@gmail.com. That account's only workspace ("Nick's Lovable") has one project, "VUS Insight Engine", not the FinanceForward site.
- None of Nick-Thiery's GitHub repositories is the site's source.
- Reaching the project would mean signing in to another Lovable account, which is left to Nick.
- Logged out, the old site is still live (200).

**4. Instagram: skipped.**

- The account signed in on instagram.com is a personal account, not FinanceForward's, so I didn't switch accounts or edit anything.
- Instagram's web settings also say bio links can only be edited in the mobile app.

## Permanent domain and indexing (30 Sep 2026, approved by Nick)

**Domain.** Nick bought `financeforwardsg.com` on Vercel, in the same team as this project. It uses Vercel's nameservers.

| Domain                           | Setting                                | Who set it                                                               |
| -------------------------------- | -------------------------------------- | ------------------------------------------------------------------------ |
| `financeforwardsg.com`           | Production domain, serves the site     | Already on the project when I started (added when the domain was bought) |
| `www.financeforwardsg.com`       | 308 redirect to `financeforwardsg.com` | Added by me (project domains API)                                        |
| `financeforward-site.vercel.app` | 308 redirect to `financeforwardsg.com` | Already configured when I started                                        |

No other domain or DNS record was touched, and nothing of Remlo's or remloapp.com's.

**Site config** (commit `6ecc308`):

- **Astro `site`:** `https://financeforwardsg.com`. The home page has `<link rel="canonical" href="https://financeforwardsg.com/">` and Open Graph tags (`og:url`, `og:title`, `og:description`, `og:type`, `og:site_name`, `og:locale`), all built from existing copy. The 404 page has no canonical.
- **`robots.txt`:** from `src/pages/robots.txt.ts`: `User-agent: *`, `Allow: /`, `Sitemap: https://financeforwardsg.com/sitemap-index.xml`.
- **Sitemap:** new, from `@astrojs/sitemap` (`sitemap-index.xml` and `sitemap-0.xml`). It lists `https://financeforwardsg.com/` only; the 404 is excluded.
- **`PUBLIC_SITE_INDEXABLE=true`:** set in the Vercel project's **Production** environment only, as a plain config value so `vercel pull` can read it. Production builds are indexable. Preview builds don't get the variable, so they stay noindex. The 404 page is always noindex.
- **Tests:**
  - The browser tests now build with `PUBLIC_SITE_INDEXABLE=true` and check the indexable production build: no robots meta, the canonical and `og:url`, and `robots.txt` and the sitemap. The 404 page still has to be noindex and have no canonical.
  - Lighthouse also builds indexably and no longer skips `is-crawlable`.

**Checks before deploy:**

- lint and `astro check`: pass, 0 errors
- 50 unit tests: pass
- 110 browser tests at six widths, including axe on `/`, the 404 and the open menu, and the CSP replay: pass, 10 skipped by design
- Lighthouse, three runs each:
  - mobile: Performance 99, Accessibility 100, Best Practices 100, SEO 100, LCP 1.74–1.76 s, CLS 0.0001
  - desktop: 100, 100, 100, 100, LCP 0.41–0.42 s
  - `is-crawlable` and `canonical` both pass

**Production deployment:**

|                |                                                                                                                                                                                                             |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deployment ID  | `dpl_4vyhu2tQGZotJrd9Nn3QhYvrcAhM`                                                                                                                                                                          |
| Deployment URL | https://financeforward-site-nm2oiq56e-nick-thierys-projects.vercel.app (Vercel sign-in required)                                                                                                            |
| Domains        | `financeforwardsg.com` (serves), `www.financeforwardsg.com` (308), `financeforward-site.vercel.app` (308), `financeforward-site-nick-thierys-projects.vercel.app` (Vercel sign-in)                          |
| Source         | `main` at `6ecc308`                                                                                                                                                                                         |
| Built          | locally: `vercel pull --environment=production` (the pulled env has `PUBLIC_SITE_INDEXABLE="true"`), then `vercel build --prod` (the output guard passed, 96 files), then `vercel deploy --prebuilt --prod` |
| Created        | 2026-09-30 04:22:02 UTC · target `production` · Ready                                                                                                                                                       |

**Checks while logged out.** I used curl plus a fresh Chromium session with no cookies, at 1440 and 390. Every request to a host other than `financeforwardsg.com` was blocked and recorded, and remloapp.com was never loaded.

| Check                           | Result                                                                                                                                                                                                                                                          |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `https://financeforwardsg.com/` | 200, full page with all 8 sections and the five team names                                                                                                                                                                                                      |
| Certificate                     | Valid (curl `ssl_verify_result=0`): Let's Encrypt `YR2`, CN and SAN `financeforwardsg.com`, valid 30 Sep – 29 Dec 2026 (Vercel renews it automatically)                                                                                                         |
| `www`                           | `https://www.financeforwardsg.com/` → 308 `https://financeforwardsg.com/` (query strings kept)                                                                                                                                                                  |
| Other redirects                 | `http://financeforwardsg.com/` → 308 https; `https://financeforward-site.vercel.app/` → 308 `https://financeforwardsg.com/`                                                                                                                                     |
| Indexing                        | No robots meta on `/`; no `X-Robots-Tag` header on `/`, `robots.txt` or either sitemap                                                                                                                                                                          |
| Canonical                       | `<link rel="canonical" href="https://financeforwardsg.com/">`; `og:url` matches                                                                                                                                                                                 |
| robots.txt                      | 200 `text/plain`: `User-agent: *`, `Allow: /`, `Sitemap: https://financeforwardsg.com/sitemap-index.xml`                                                                                                                                                        |
| Sitemap                         | `sitemap-index.xml` and `sitemap-0.xml` 200 `application/xml`; one URL, `https://financeforwardsg.com/`                                                                                                                                                         |
| 404 page                        | `/this-page-does-not-exist` returns 404 with "This page isn't here.", `noindex, nofollow`, and the same security headers                                                                                                                                        |
| Security headers                | CSP (`default-src 'self'` … `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`; Vercel adds HSTS (`max-age=63072000`) |
| Third-party requests            | None: the only host contacted was `financeforwardsg.com`; 0 blocked, 0 failed, 0 console errors, 0 broken images at both widths                                                                                                                                 |
| Links                           | "Explore Remlo" is always exactly `https://remloapp.com`; header logo rendered                                                                                                                                                                                  |

## Production deployment (28 Sep 2026, approved by Nick)

|                |                                                                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deployment ID  | `dpl_61BA4k5paWsKWma3y29BC3gZAcab`                                                                                                                      |
| Deployment URL | https://financeforward-site-q6i64kdx9-nick-thierys-projects.vercel.app (Vercel sign-in required)                                                        |
| Public URL     | https://financeforward-site.vercel.app                                                                                                                  |
| Also aliased   | https://financeforward-site-nick-thierys-projects.vercel.app (Vercel sign-in required)                                                                  |
| Source         | `main` at `b74b043` (PR #1 merge)                                                                                                                       |
| Built          | locally: `vercel pull --environment=production`, then `vercel build --prod` (the output guard passed, 93 files), then `vercel deploy --prebuilt --prod` |
| Created        | 2026-09-28 10:37:44 UTC · target `production` · Ready                                                                                                   |

Vercel assigned the two `.vercel.app` addresses automatically as the project's default production domains. No domain, alias or DNS command was run, and `PUBLIC_SITE_INDEXABLE` is not set in any environment.

**Checks while logged out.** I used curl plus a fresh Chromium session with no cookies, at 1440 and 390. Every request to a host other than `financeforward-site.vercel.app` was blocked and recorded, and remloapp.com was never loaded.

| Check                            | Result                                                                                                                                                                                                                                     |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `financeforward-site.vercel.app` | 200, full page with all 8 sections (top, why, what, remlo, approach, measure, team, contact)                                                                                                                                               |
| Team section                     | Nick Thiery, Alex Thiery, Marcus Magura, Christopher Chen, Ries Joos; tiles NT, AT, MM, CC, RJ                                                                                                                                             |
| Logo                             | Header logo rendered (AVIF; 132×40 at 1440, 106×32 at 390); footer logo loaded too                                                                                                                                                         |
| noindex                          | `<meta name="robots" content="noindex, nofollow">` on `/` and the 404                                                                                                                                                                      |
| Security headers                 | CSP (`default-src 'self'` … `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`; Vercel adds HSTS |
| 404 page                         | `/this-page-does-not-exist` returns 404 with "This page isn't here." and the same headers                                                                                                                                                  |
| Explore Remlo links              | All 6 are exactly `https://remloapp.com`; the only other remloapp.com links are `/privacy` and `/terms`; every external link has `rel="noopener"`                                                                                          |
| Mailto links                     | The three `href`s exactly as briefed                                                                                                                                                                                                       |
| Third-party requests             | None: the only host contacted was `financeforward-site.vercel.app`; 0 blocked, 0 failed, 0 console errors at both widths                                                                                                                   |
| Updates and metrics              | Absent                                                                                                                                                                                                                                     |
| Private files                    | `/review/private-terms.txt`, `/private-terms.txt` and `/review/private-review-checklist.md` all return 404                                                                                                                                 |
| Old preview URL                  | 302 to Vercel sign-in (`vercel.com/sso-api`)                                                                                                                                                                                               |

Screenshots of the live Team section are in `artifacts/production/team-1440.png` and `team-390.png`, which are git-ignored.

## Update, 28 Sep 2026: approvals

- **Team names confirmed by Nick.** `src/content/team.ts` now lists Marcus Magura (Operations), Christopher Chen (Software Engineering) and Ries Joos (Data Analytics). Nick Thiery and Alex Thiery are unchanged, as are all roles and one-line descriptions. The initials tiles are now NT, AT, MM, CC and RJ.
- **Private terms.** "Magura" is removed from `review/private-terms.txt` so the guard allows the confirmed surname. The other 18 terms stay.
- **Checklist.** In `review/private-review-checklist.md`, the spelling ("Ries") and surname items are marked resolved, and the logo is marked approved as-is on 28 Sep 2026.
- **Logo.** The old site's raster is approved as-is. Its registry entry in `images.ts` records the approval.
- **Tests.** The browser tests now check the five full names and the five initials tiles. After the change, lint, `astro check`, 50 unit tests, the output guard and 104 browser tests all pass.

## Why a separate repo and Vercel project

- Remlo's `vercel.json` rewrites every path to its app and redirects the old host, so a site can't live beside it.
- Remlo's service worker controls its whole origin.
- Every merge to Remlo's `main` redeploys the live app.
- The site's drafts don't belong in Remlo's public repo.

## What was built

- **Pages:** `/`, one page with anchors: Hero, Why this matters, What we do, Remlo, Our approach, How we measure, Team and Contact. There is also a 404 page. Updates is built but omitted, because there are no approved entries.
- **Stack:**
  - Astro 7.3.5 with fully static output and no adapter.
  - TypeScript strict and plain CSS tokens.
  - Zod-validated content modules.
  - Self-hosted Fontsource fonts (Latin subset, `font-display: swap`), with Newsreader 500 and Atkinson 400 preloaded.
  - `astro:assets` `<Picture>`, serving AVIF and WebP.
- **JavaScript:** one module script, 1.7 KB transferred. It handles:
  - the header shadow
  - current-section highlighting (`aria-current="location"`)
  - the mobile menu dialog
  - the section fade-in
  - the "1 of 3" indicator on the mobile feature row, which uses native scroll-snap, not a JS carousel
- **No inline code:** no inline scripts, styles or `style=""` attributes, so the Content-Security-Policy can stay `'self'` with no hashes.

### File tree

```
.
├── CHANGES.md · README.md · vercel.json · .vercelignore · .nvmrc
├── astro.config.mjs · tsconfig.json · eslint.config.js · .prettierrc.json
├── vitest.config.ts · playwright.config.ts · lighthouserc.{shared,mobile,desktop}.cjs
├── design/{clean,annotated}/*.png      reference boards (never served)
├── review/                             private: checklist + private-terms.txt (never built)
├── public/favicon.ico · icon-192.png · apple-touch-icon.png   the chart mark (see choices)
├── scripts/check-output.mjs            the output guard
├── src/
│   ├── assets/brand/financeforward-logo.png
│   ├── assets/remlo/remlo-icon-{192,96,48}.png
│   ├── assets/screens/remlo-{01-welcome,06-budget,08-scam-quiz}.png
│   ├── components/  BoundaryList Button DecisionGrid EmailCard EstimateQuote Eyebrow
│   │                FeatureCard HelpNote Icon LanguageList Logo MeasureNote MetricsPanel
│   │                MobileMenu OfferingCard PhoneFrame PrincipleList Section SiteFooter
│   │                SiteHeader SkipLink TeamCard TextLink TopicPanel UpdatesTimeline
│   ├── content/     site.ts languages.ts team.ts updates.ts images.ts metrics.ts
│   │                schemas.ts sections.ts
│   ├── layouts/BaseLayout.astro
│   ├── pages/index.astro · pages/404.astro
│   ├── scripts/site.ts
│   └── styles/tokens.css (provisional v0.1) · fonts.css · global.css
└── tests/
    ├── unit/   schemas · guard · metrics-unmounted
    └── e2e/    site · a11y (axe + CSP) · fixtures
```

## Editing content

Edit the files in `src/content/`, not the components. Every file is validated when you build: a missing field, an empty string or a review marker fails `npm run build` with a readable message.

**Change wording:** edit `src/content/site.ts`. The "12 languages" phrases and the H2 count come from `languages.ts`, so don't type the number.

**Add an update.** In `src/content/updates.ts`:

```ts
export const updates = updatesSchema.parse([
  { date: '2026-10', text: 'One short, confirmed sentence.', approved: true },
]);
```

The Updates section and its nav and footer links appear automatically once one entry has `approved: true`. Entries show newest first, as "October 2026". Before enabling it, set the section heading in `site.ts` → `updates`; it currently reads just "Updates".

**Hide or publish a team member.** In `src/content/team.ts`, set `publish: false` to hide someone. The grid reflows. If nobody is published, the Team section and its nav and footer links disappear.

**Approve a portrait.** Put the image in `src/assets/team/`, import it at the top of `team.ts`, and add:

```ts
import nickPortrait from '../assets/team/nick.jpg';
// …
{
  name: 'Nick Thiery',
  // …
  portrait: {
    src: nickPortrait,
    alt: 'Portrait of Nick Thiery, Founder at FinanceForward.',
    approved: true,
  },
},
```

The photo replaces the initials tile only while `approved: true`.

**Other images:** register them in `src/content/images.ts`. Only entries with `approved: true` render. Otherwise the component shows its finished fallback, never an empty box.

**Metrics:** `src/content/metrics.ts` stays `{ enabled: false, items: [] }`. `MetricsPanel` exists but no page imports it, and a unit test and the output guard both enforce that.

**Indexing:** every page is `noindex, nofollow` unless `PUBLIC_SITE_INDEXABLE=true` is set at build time. Since 30 Sep 2026 it is set in the Vercel project's Production environment only, so production is indexable and previews are not. The 404 page is always noindex.

## The output guard

`npm run build` runs `astro build`, then `node scripts/check-output.mjs`. The same build runs locally, inside `vercel build`, and for production later. The guard scans every text file in `dist/` and fails the build on:

1. **Review markers:** `[VERIFY`, `[DECIDE`, `[HOLD`, `[PLACEHOLDER`, `TODO`, `TBD`, `FIXME` and `lorem`.
2. **Private terms** from `review/private-terms.txt`, seeded from the brief's Appendix C.
   - Before matching, HTML entities are decoded, curly quotes straightened, and `<wbr>`, soft hyphens and zero-width characters removed.
   - Matching is case-insensitive and whole-word, `(?<!\w)term(?!\w)`, against both the raw file (which covers `alt` text) and the visible text, so a term split across tags still matches.
   - A missing or empty terms file fails the guard.
3. **Images:** an `<img>` without an `alt` attribute.
4. **Sections:** a `<section>` with no heading or no text.
5. **Metrics:** `data-component="metrics"` anywhere in the output.
6. **The review folder:**
   - any file from `review/` in `dist/`, whether matched by name or by identical bytes;
   - any line of 40 or more characters from a `review/` file appearing in the output;
   - any `src/` file importing or naming a `review/` path.

The guard caught one real problem during the build, which led to a fix. My first version joined text across tags, so the adjacent menu labels "Remlo" and "Remlo" read as "…loRem…" and matched `lorem`. Tags now become spaces, `lorem` must start a word, and both cases have regression tests.

## Remlo facts and screenshots

- **Remlo clone:** read-only, in `$TMPDIR/remlo-ro`, at HEAD `1eabe26adebca296ddab96353e0323ab01df6d5e`. Nothing was committed, pushed, built or run there.
- **Appendix B:** every fact still holds at that commit, so no public sentence needed narrowing:
  - the 12 languages, with Urdu right to left
  - "Continue as Guest" and "Guest data is saved on this device only."
  - email and password sign-in (`signInWithPassword`) with no OTP
  - ScamShield and "Call 1799" on the Scams page
  - 8 quiz questions
  - the Budget guide's "Send Home" share, the "Emergency Fund" goal and the `/emergency-fund` calculator
  - the quoted estimate strings
  - `com.remlo.app`
- **Screenshots:** all three are reused. Remlo's HEAD is `1eabe26`, the capture commit, so `git diff --stat 1eabe26 HEAD -- <the listed files>` is empty. Nothing was recaptured, and remloapp.com was never loaded.
- **FinanceForward logo:** approved as-is by Nick on 28 Sep 2026. Uniform white margins trimmed from the 1408×736 reference to 949×288. That is pixel-identical to the design's own trimmed asset. It is not recoloured or redrawn.
- **Remlo icon:** Remlo's `public/pwa-512x512.png` (2048×2048), resized to 192, 96 and 48 px. The 48 px file is kept for completeness; the page derives its 1× and 2× sizes from the 192 and 96 files.

## Test results

| Check                                                               | Result                                                                                                             |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `npm run lint` (ESLint and Prettier)                                | Pass                                                                                                               |
| `npm run check` (astro check)                                       | 0 errors, 0 warnings, 0 hints                                                                                      |
| `npm test` (Vitest)                                                 | 50 passed: schemas, output guard fixtures, MetricsPanel not mounted                                                |
| `npm run build` and output guard                                    | Pass (93 files checked)                                                                                            |
| Playwright at 320, 375, 390, 768, 1024 and 1440                     | 104 passed, 10 skipped (desktop-nav tests below 1024; menu tests at 1024 and above), including the full team names |
| axe on `/` and the 404, all six widths, plus the open menu          | 0 violations                                                                                                       |
| CSP check: the `vercel.json` headers replayed on the preview server | 0 violations, 0 console errors                                                                                     |

The e2e suite checks:

- no horizontal overflow
- each nav anchor lands under the sticky header, with `aria-current="location"`
- the menu dialog: focus trap in both directions, Esc, Close, focus return and scroll lock
- every "Explore Remlo" link is exactly `https://remloapp.com`, with no UTM parameters
- "See what Remlo does" → `#remlo`
- the three mailto `href`s and both `tel:` links
- `rel="noopener"` on every external link, and no `target`
- Updates and metrics are absent
- nothing from `review/` is in the page or served
- noindex is present
- the 404 returns status 404
- no request leaves `127.0.0.1`: all others are aborted, and the test fails if any were attempted

Full-page screenshots are written to `artifacts/screens/{width}.png`, which is git-ignored and regenerated by `npm run test:e2e`. I compared them with `design/clean/` by eye:

- Desktop at 1440 and mobile at 390 match the boards closely.
- Tablet and 1024 have no design board; see the layout choices below.

**Lighthouse CI** ran three times per preset against `astro preview`, with remloapp.com blocked. SEO excludes `is-crawlable` while the site is noindex.

| Preset  | Performance   | Accessibility | Best Practices | SEO | LCP         | CLS    | TBT  | JS     | CSS    |
| ------- | ------------- | ------------- | -------------- | --- | ----------- | ------ | ---- | ------ | ------ |
| Mobile  | 99 / 99 / 100 | 100           | 100            | 100 | 1.73–1.76 s | 0.0001 | 0 ms | 1.7 KB | 9.0 KB |
| Desktop | 100           | 100           | 100            | 100 | 0.39–0.41 s | 0      | 0 ms | 1.7 KB | 9.0 KB |

JS and CSS are transfer sizes. Reports are in `artifacts/lighthouse/`.

## Deployment

- **Project:** Vercel project `financeforward-site`, created with `vercel project add` and linked with `vercel link` run from a folder with no `.git`, so it cannot be connected to Git. `vercel project inspect` and the API both show no Git repository (`link: null`). `vercel.json` also sets `git.deploymentEnabled.main: false`.
- **Build and upload:** `vercel pull --environment=preview`, then `vercel build --target=preview`, which runs the guard on this machine, then `vercel deploy --prebuilt`. Only `.vercel/output` was uploaded. `.vercelignore` also lists `handoff/`, `review/`, `design/`, `artifacts/` and `tests/`.
- **Headers** in `vercel.json`:
  - Content-Security-Policy: `default-src 'self'`, with `script-src`, `style-src`, `img-src`, `font-src` and `connect-src` all `'self'`, plus `object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests`. No hashes are needed because the build emits no inline code.
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`
- **Deployment Protection:** Vercel Authentication (Standard Protection), the project default on this plan. It covers preview deployment URLs; it does **not** cover the production `*.vercel.app` domain, which is public. Anonymous requests to the preview URL get a 302 to Vercel sign-in.
- **Vercel Toolbar:** turned off for this project (`enablePreviewFeedback: false`), so previews don't inject the third-party `vercel.live` script.
- **Browser check:** I opened the preview in Chrome while signed in. It made same-origin requests only, with no CSP errors and no toolbar.
- **What went wrong:** the project's first deployment, `dpl_8znTCpUVenBaEgCMLVEqJdpdM3qF`, was promoted to **production** by Vercel even though `.vercel/output/builds.json` records `"target": "preview"`. Vercel promotes a project's first deployment when it has no production deployment yet. I did not run `--prod`, `promote`, `alias`, `domains` or `dns`. The second deployment, the preview above, is a normal preview with no aliases.
- **Removed:** Nick approved removing the production deployment, and I ran `vercel remove dpl_8znTCpUVenBaEgCMLVEqJdpdM3qF`, by ID only, which removed exactly that one deployment. Checked logged out afterwards: all three production URLs return 404 `DEPLOYMENT_NOT_FOUND`, the project has no production target, and the preview (`dpl_774qrfskFowczH4jrADo2NGdxvNT`) is still Ready and still requires Vercel sign-in.
- **Production since 28 Sep 2026:** with Nick's approval, `main` was deployed with `vercel build --prod` and `vercel deploy --prebuilt --prod`. See "Production deployment" at the top. The project now has a production deployment, so future preview deploys won't be auto-promoted.

## Choices I made

- **Tablet (640–1023):**
  - the compact header with the Menu dialog
  - the hero stacked, with the phone and language panel composition centred below the text
  - the feature row stays a scroll-snap row, as on mobile
  - principles in 2 columns, or 3 from 800 px
  - the team in an auto-fill grid
  - the "What we do" cards side by side from 900 px
- **At 1024–1439:**
  - the hero visual scales with `clamp(380px, 36vw, 520px)`, and its language names size to the panel with container query units
  - the H1 steps from 52 to 64 px
- **Touch targets:** at least 44 px everywhere, including footer and card text links. The footer link lists are therefore a little taller than the board, whose 12 px gaps give roughly 38 px rows.
- **Mobile feature cards:** 286 px as designed, narrowed on very small phones (320) so the next card peeks in as a swipe cue.
- **Section fade-in:** only for sections that start below the fold, so nothing on screen is ever hidden. It is never used without JavaScript, and it is off under `prefers-reduced-motion`.
- **Mobile menu:** a native `<dialog>` opened with `showModal()`, plus an explicit Tab trap. A section link closes the menu and follows the anchor, so focus goes with the reader. Esc and Close return focus to Menu.
- **Current section:** the footer counts as part of Contact, so "Contact" stays current at the bottom of the page.
- **Accessible names:** use the copy. For example, the at-a-glance list is labelled "Remlo at a glance", and the language lists and feature row are labelled by their visible labels. The mobile "Swipe · 1 of 3" hint is `aria-hidden`, since the list already announces its length.
- **Font fallbacks:** metric-matched fallback faces (Georgia and Arial with `size-adjust` and ascent/descent overrides) keep text from shifting when the web fonts load.
- **Favicon (8 Oct 2026, at Nick's request):** the gold chart mark, cropped from `financeforward-logo.png` without redrawing, its off-white background made transparent. `favicon.ico` holds 16, 32 and 48 px; `icon-192.png` is the same mark at 192 px; `apple-touch-icon.png` puts it on white at 180 px. This replaces the blank `favicon.svg`.
- **Extra design tokens:** a few secondary colours from the design exports aren't in the token table, such as the header hairline `#ECE8DF`, the email card ground `#FBFAF7`, the Remlo chip line `#F0D9C4` and the Remlo outline border `#E3B999`. They are added to `tokens.css` as named tokens.
- **Updates heading:** the Updates section needs a heading, and the copy only names it "Updates". `site.ts` uses that word until you write one; it isn't rendered in v1.
- **Tooling adjustments:**
  - TypeScript is pinned to 6.0.3, because `@astrojs/check` and `typescript-eslint` don't support TypeScript 7 yet.
  - Astro 7 backgrounds `astro preview` when it detects an agent, so the test and Lighthouse configs pass `--ignore-lock` to keep it in the foreground.
  - Astro telemetry is disabled in the npm scripts.
- **Dependencies:**
  - Production dependencies have 0 known vulnerabilities.
  - `npm audit` reports 10 advisories in `@lhci/cli`'s dev-only dependency tree (`tmp`, `extract-zip`, `uuid`). They are never shipped, and I left them rather than force-upgrade `@lhci/cli`.

## Confirmations

- **Production and domains:** Vercel auto-promoted the first deployment to production. It was publicly reachable at `financeforward-site.vercel.app` until it was removed at Nick's instruction; see "Deployment". On 28 Sep 2026, with Nick's approval, `main` was deployed to production (`dpl_61BA4k5paWsKWma3y29BC3gZAcab`). On 30 Sep 2026, with Nick's approval, `www.financeforwardsg.com` was added as a 308 redirect, `PUBLIC_SITE_INDEXABLE=true` was set for Production, and `dpl_4vyhu2tQGZotJrd9Nn3QhYvrcAhM` was deployed. The site is now live and indexable at https://financeforwardsg.com. No DNS record or other domain was changed.
- **Remlo:** untouched. It was cloned read-only to a temp directory, and nothing was committed, pushed, deployed or run there, including its backend scripts, Supabase CLI and tests. remloapp.com was never loaded; tests abort any request to it.
- **Outreach and tracking:** no email was sent, no accounts were created, and no analytics, cookies, forms or third-party requests were added.
- **Private material:** `handoff/` is git-ignored and was never committed or uploaded. `review/` is committed to this private repo but never built or uploaded.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## 16 Oct 2026 refresh (branch `claude/site-refresh`)

- **Languages:** Nepali replaced by Vietnamese (`vi`, Tiếng Việt) in `src/content/languages.ts`, to match Remlo at `f32e108`. The count stays 12. The hero panel, the Remlo chips and the "12 languages" wording derive from that list.
- **Indonesian label:** "Indonesia" is now "Bahasa Indonesia" on the site. The caption under the language panel no longer says the names appear "as they appear in the app" (the app still shows "Indonesia"), and now reads "Language names in their own scripts."
- **Footer:** the FinanceForward link group now ends with "Contact" (`#contact`).
- **Screenshots:** all three recaptured from a local build of Remlo `f32e108` (placeholder Supabase env, no PostHog key, guest mode, 390×844 @2x). The Budget screen had changed; the other two were recaptured so the set looks consistent. remloapp.com was not loaded.
- **Alt text:** the Budget alt now mentions the Add Income button and no longer lists Phone Plan, which is out of frame in the new capture.

## 17 Oct 2026: language landing pages (branch `claude/language-pages`)

Two searchable guides, each in English plus Bengali, Burmese, Simplified Chinese, Tamil, Thai and Vietnamese (the six languages MOM's Settling-In Programme is delivered in; all are Remlo languages). A worker who searches in their own language can land on FinanceForward and be pointed to Remlo.

| Topic                                                                                   | English                | Translations                                                           |
| --------------------------------------------------------------------------------------- | ---------------------- | ---------------------------------------------------------------------- |
| Loan sharks (unlicensed moneylenders) in Singapore: how to spot them, where to get help | `/loan-sharks/`        | `/bn/`, `/my/`, `/zh/`, `/ta/`, `/th/`, `/vi/` + `loan-sharks/`        |
| Sending money home from Singapore: what to check before you send                        | `/sending-money-home/` | `/bn/`, `/my/`, `/zh/`, `/ta/`, `/th/`, `/vi/` + `sending-money-home/` |

**Nothing is deployed.** Production deploys stay manual.

- **Publishing switch.** Every page has `reviewed` in its content module. The English pages are `reviewed: true`. The twelve translations are `reviewed: false`: they are written by an AI model and no native speaker has checked them. A draft is still built, so a reviewer can open it by address, but it has `<meta name="robots" content="noindex">`, no canonical or og tags, no hreflang, no JSON-LD, no sitemap entry, is not listed in anyone's language switcher or "Also read" link, and shows an English notice saying it is a draft. Setting `reviewed: true` (with `reviewedBy` and `reviewedOn`, which the build requires for a translation) publishes it. See `NATIVE-REVIEW.md` for the checklist, the riskiest sentences and the steps.
- **Facts cannot drift in translation.** Phone numbers, official links and the sources live in `src/content/guides/registry.ts`. Page copy refers to them with tokens (`{tel:police}`, `[text](iwitness)`), and the build fails if a translation changes a token, a figure (4 years, S$30,000, S$300,000, 24 hours), a section or item, uses a digit other than 0-9, or types a phone number by hand.
- **Sources.** Each English page lists the official pages it relies on (SPF, Ministry of Law Registry of Moneylenders, MAS, MOM, World Bank) with their dates and a "Last checked" date (17 Oct 2026, `CHECKED_ON` in the registry). Every number and link was read from the official page on that date. The pages carry no loan interest figure, because none could be sourced to a dated official page.
- **Search.** Each page has `lang` and `dir`, a title and meta description in its own language, a canonical URL, and a FAQPage JSON-LD block built from the visible section headings (questions) and text. Published pages get hreflang alternates (self-referencing, reciprocal, English as `x-default`; Chinese is `zh-Hans`) in the page head and in the sitemap (`@astrojs/sitemap` `serialize` + `filter` in `astro.config.mjs`). The sitemap lists the home page and the two English guides today.
- **Weight.** No new font. The non-English pages use each device's own fonts (Noto Sans Bengali, Myanmar, Tamil, Thai and SC, Nirmala UI, Myanmar Text, PingFang SC and so on, set on `<html>` by language in `src/styles/guide.css`), so they request **no web font at all**. Letter spacing is off and line height raised for the scripts that need it. The English pages use the site's existing fonts.
- **Home page.** The footer's FinanceForward group now also links to the two English guides, so they are not orphans. Remove the `guideLinks` block in `SiteFooter.astro` to undo.
- **Output guard.** New checks (`checkSeo` in `scripts/check-output.mjs`): a draft page must have no canonical or hreflang, must not be in the sitemap and must not be an hreflang target; hreflang must be self-referencing, reciprocal, have one x-default and point at pages that exist and are in the sitemap; every sitemap entry must exist in the build.
- **Remlo.** The pages say only what Remlo does: a free app in 12 languages; the Loan Shark Guide has a checklist of warning signs and help contacts; the Exchange Rate screen shows illustrative estimates side by side, and showing a provider is not a recommendation; Remlo cannot tell you whether a lender is licensed, gives no legal advice, and does not hold or transfer money. No provider is named or recommended, and there are no testimonials, user numbers or partner names. The links are the existing remloapp.com and Google Play links, with no tracking parameters.

**Checks (17 Oct 2026, all green):** `npm test` 80 passed; `npm run build` with the output guard; `npm run lint`; `npm run check` (0 errors, 0 warnings, 0 hints); `npm run test:e2e` 476 passed and 10 skipped at 320, 375, 390, 768, 1024 and 1440 px (axe on all 14 guide pages plus home and 404, no horizontal overflow, no web font requested on the 12 translated pages, CSP replay on a guide page); `npm run lhci` on the home page and the two English guides (mobile and desktop: Accessibility, Best Practices and SEO 100; Performance 95 to 100; LCP at most 1.8 s; CLS at most 0.001). The sandbox's Chromium was used through a temporary Playwright config, since deleted.

**Rendering:** the pages were screenshotted at 360 px in Chromium with the sandbox's Noto Sans Bengali, Myanmar, Tamil, Thai and CJK SC. Those fonts are a proxy for Android, not the real thing: Burmese on a Zawgyi phone, Windows (Nirmala UI, Myanmar Text) and iOS fonts were not tested, and no native speaker has read the text. The Burmese text is Unicode.

**Left out on purpose:** the Migrant Workers' Centre helpline. `review/private-terms.txt` lists the Centre's name, and the output guard fails the build on it, so it cannot appear on a public page until that list is changed. The helpline number found on the official page is 6536 2692 (24 hours); add it as a registry entry if the term is cleared. Penalties for harassment and caning counts are left out because the official pages disagree.
