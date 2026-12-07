# Pure House Marrakech — Comprehensive Technical, Content & Competitor SEO Audit Report

**Audit Date:** 2026-12-07  
**Site / Brand:** Pure House Marrakech (`https://purehousemarrakech.com`, Pure House Medina — Adults-Only Luxury Boutique Riad, part of Pure House Collection alongside Pure FarmHouse & Pure House On The Lake)  
**Markets & Locales Audited:** English (`/`), French (`/fr/`), Spanish (`/es/`)  
**Framework & Deployment Model:** Next.js `14.2.15` App Router configured for static export (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`) in `next.config.mjs`.  
**Mode:** Read-only audit & prioritized action plan (no project files modified).

---

## Executive Summary, Scope & Evidence Boundaries

### Scope & Evidence Available
- **Codebase inspected (100% of App Router pages, layouts, metadata, JSON-LD, sitemaps, robots.txt, navigation, and content data):** 36 static/dynamic route templates across EN, FR, and ES (`src/app/**`), shared UI & blog components (`src/components/**`), structured data generator (`src/lib/jsonLd.js`), sitemaps (`public/sitemap.xml`, `public/image-sitemap.xml`, `generate-image-sitemap.js`), and `public/robots.txt`.
- **Google Search Console evidence supplied:** One GSC Performance overview screenshot (French UI, 28-day period-over-period comparison, last updated 3.5 hours prior):
  - **Total Clicks:** `480` (last 28 days) vs. `551` (previous 28 days) — **-12.9% (-71 clicks)**
  - **Total Impressions:** `7.67k` (last 28 days) vs. `6.02k` (previous 28 days) — **+27.4% (+1,650 impressions)**
  - **Average CTR:** `6.3%` (last 28 days) vs. `9.2%` (previous 28 days) — **-2.9 percentage points (-31.5% relative decline)**
  - **Average Position:** `8.0` (last 28 days) vs. `7.9` (previous 28 days) — **flat (+0.1)**
  - **Daily trend observation:** Impressions started elevated (~300–380/day in days 1–10) and tapered down to ~160–175/day in days 26–28, while clicks fell from ~15–29/day early in the window to ~7–18/day in days 13–28 (compared to a previous-period surge of ~31–38 clicks/day in days 22–28).

### Evidence Limits & Untested Areas (Explicitly Separated)
- **Missing GSC exports (not supplied in attachments):**
  1. **GSC Page Indexing / Coverage report** (exact counts/URLs of excluded, 404, alternate-canonical, or "Crawled - currently not indexed" pages).
  2. **GSC Performance -> Queries & Pages tables** (exact queries in positions 8–20, branded vs. non-branded split, country/device splits, and URL-level CTR/impressions).
  3. **GSC Manual Actions, Core Web Vitals (CrUX field data), and Enhancement reports.**
- **Live HTTP responses & rendered production DOM:** Not fetched in this code-only audit. All server status codes, CDN headers, redirects (e.g., `www` vs non-`www`, HTTP to HTTPS), Google-selected canonicals, and field CrUX metrics are labeled **Untested / Requires Live Verification**.
- **SEO Guidance Freshness:** Built on Google Search Central documentation reviewed through **2026-10-11** (including Google's **May 7, 2026 retirement of FAQ rich results**). Neither rankings nor rich-result display are guaranteed by any single technical or content change.

### Main Conclusion
The site's **+27.4% impression growth paired with a -31.5% relative CTR drop and -12.9% click loss** at a flat ~8.0 average position is a classic signature of two interacting forces: (1) broader non-branded discovery (often triggered after publishing October 2026 blog guides like `/blog/where-to-stay-in-marrakech-medina/` and `/blog/new-year-in-marrakech/`), which naturally carries lower CTR at positions 6–15, and/or (2) **severe technical crawl/canonical/internal-linking defects confirmed directly in the codebase** that prevent link equity and accurate snippets from flowing to commercial room, gallery, and blog pages. Specifically:
- **Zero crawlable navigation links exist in the initial DOM** because `Navbar.jsx` wraps the menu inside HeadlessUI `<Transition show={false}>` (which unmounts children by default) and `Footer.jsx` contains zero internal page links.
- **The entire multilingual `/blog/` hub is orphaned** from both `Navbar` and `Footer`.
- **12 pages inherit the root homepage canonical (`https://purehousemarrakech.com/`)**, including 9 paginated gallery pages and 3 `noindex` campaign `/booking/` pages (conflicting `noindex` + canonical-to-homepage signals).
- **`/es/galería/` canonicalizes to a 404 URL (`/es/galeria/`)**, and the Spanish navbar links to that same 404 URL with a visible typo (`"Gleria"`).
- **All 6 English and Spanish room pages lack an `<h1>` tag** (using `<h3>` instead).
- **Structured data contains invalid Schema.org types (`BoutiqueHotel`)**, a broken single-item homepage `BreadcrumbList`, broken blog breadcrumbs pointing to the article itself, and relative image URLs.

---

## Prioritized Master Roadmap (Summary Matrix)

| Priority | Category | Finding / Affected Scope | Effort | Confidence |
| --- | --- | --- | --- | --- |
| **P0** | Crawlability & Internal Linking | Main navigation unmounted from initial DOM (`<Transition show={false}>`) + zero footer internal links + `/blog/` orphaned across EN/FR/ES | Medium | Confirmed (Code) |
| **P0** | Canonicalization & 404 | `/es/galería/` canonical, hreflang & ES navbar point to non-existent `/es/galeria/` (404) | Low | Confirmed (Code) |
| **P0** | Canonicalization | Root `src/app/layout.js` hardcodes homepage `canonical` & `hreflang`, leaking onto all 9 paginated gallery routes & 3 `noindex` `/booking/` routes | Low | Confirmed (Code) |
| **P1** | International / Hreflang | Broken hreflang reciprocity (`en-US`/`fr-FR`/`es-ES` vs `en`/`fr`/`es`), missing `x-default` on ES routes, and broken FR/ES blog language switchers | Medium | Confirmed (Code) |
| **P1** | Sitemaps | `sitemap.xml` misses paginated gallery routes; `image-sitemap.xml` uses deprecated tags + 404 `license.html` + submits pages canonicalized to `/` | Low | Confirmed (Code) |
| **P1** | On-Page / Headings | All 6 EN & ES room pages (`/standard`, `/deluxe`, `/suites`, `/es/estandar`, `/es/deluxe`, `/es/suites`) have **no `<h1>`** (`<h3>` used) + double-pipe title bloat | Low | Confirmed (Code) |
| **P1** | Internal Links (Blog) | FR & ES blog posts hardcode English room links (`/suites`, `/deluxe`, `/standard`) and load English `Navbar`/`Footer`; broken `"Blog"` breadcrumb URL | Low | Confirmed (Code) |
| **P1** | Competitor Content | Zero editorial coverage for high-intent comparison/alternative queries (`Fairmont Royal Palm`, `Beldi Country Club`, `Kasbah d'If`) despite owning sister properties at Lake Takerkoust & countryside | High | Confirmed (Code) |
| **P2** | Structured Data | Invalid `@type: "BoutiqueHotel"` on 4 routes; 1-item homepage `BreadcrumbList`; unlinked `HotelRoom` (no `offers` / wrong `typeOfBed`); relative `ImageGallery` URLs; retired `FAQPage` expectations | Medium | Confirmed (Code) |
| **P2** | Core Web Vitals & UX | 2-second auto-popup interstitial (`BookDirect`), double hero `priority` image preloading (mobile + desktop), render-blocking CloudFront CSS in `<body>`, unoptimized static images, Framer Motion `opacity: 0` on above-the-fold gallery | Medium | Confirmed (Code) / Field Untested |
| **P3** | Hygiene & Accessibility | Hardcoded `<html lang="en">` on FR/ES routes; `<GoogleAnalytics>` outside `<body>`; `"Le Salama Marrakech"` copy-paste leak in Gallery Pinterest share; inconsistent Google Maps URLs; `family-friendly` image filename on adults-only riad | Low | Confirmed (Code) |

---

## Section 1: Critical Indexing & Technical Blockers

### 1.1 GSC Excluded / Error URL Diagnosis (Observed vs. Missing Evidence)
- **What is confirmed from GSC screenshot:** Only aggregate 28-day performance totals were attached (`480` clicks, `7.67k` impressions, `6.3%` CTR, `8.0` avg position).
- **What is NOT tested / missing:** The GSC **Page Indexing** report (e.g., *Alternate page with proper canonical tag*, *Duplicate without user-selected canonical*, *Crawled - currently not indexed*, *Not found (404)*, *Excluded by 'noindex' tag*).
- **Code-evidenced root causes that directly trigger GSC indexing exclusions once crawled:** Every technical blocker below is confirmed in the repository and maps directly to standard GSC exclusion buckets.

---

### 1.2 [P0] Unmounted Navigation Links & Orphaned Blog Hub (Discovery & Internal Linking Blocker)
- **Affected Files:**
  - `src/components/Navbar.jsx` (lines 126–298)
  - `src/app/fr/components/Navbar.jsx` (lines 126–297)
  - `src/app/es/components/Navbar.jsx` (lines 126–263)
  - `src/components/Footer.jsx` (lines 7–71), `src/app/fr/components/Footer.jsx` (lines 7–71), `src/app/es/components/Footer.jsx` (lines 7–71)
- **Evidence:**
  1. All primary navigation links (`/standard`, `/deluxe`, `/suites`, `/photoshooting`, `/adults-only`, `/gallery` and FR/ES equivalents) are rendered inside HeadlessUI `<Transition show={isOpen}>` with `isOpen` initialized to `false`. HeadlessUI `<Transition>` defaults to `unmount={true}`, meaning **none of these `<a href>` links exist in the static exported HTML or initial rendered DOM** until a click occurs on the non-semantic `<div onClick={() => setIsOpen(true)}>`.
  2. None of the three `Footer.jsx` files contain ANY internal page links (only `mailto:`, mobile language switcher, Instagram, and WhatsApp).
  3. **`/blog/`, `/fr/blog/`, and `/es/blog/` are completely absent from `Navbar.jsx`, `Footer.jsx`, and all homepage sections** (`Loader.jsx`, `About.jsx`, `Categories.jsx`, `Info.jsx`, `Features.jsx`, `WhyChooseUs.jsx`, `LocationGuide.jsx`, `Attractions.jsx`, `FaqSection.jsx`, `BookingCtaBand.jsx`). The only way Google can discover the blog hub and articles is via `public/sitemap.xml`—which Google Search Central explicitly warns should supplement, not replace, crawlable internal links.
  4. `/adults-only/`, `/photoshooting/`, `/gallery/` (and FR/ES counterparts) also have **zero crawlable links from the homepage** outside the unmounted hamburger drawer.
- **Target Keywords Impacted:** Site-wide crawl discovery & internal authority for `luxury riad marrakech`, `adults only riad marrakech`, `marrakech medina riad`, `photoshoot location marrakech`, `where to stay in marrakech medina`.
- **Concrete Implementation Steps:**
  1. Add `unmount={false}` to `<Transition show={isOpen} unmount={false}>` (or render a persistent `<nav aria-label="Primary">` / visible desktop header links) across `src/components/Navbar.jsx`, `src/app/fr/components/Navbar.jsx`, and `src/app/es/components/Navbar.jsx`, and replace the clickable `<div>` hamburger toggle with a semantic `<button type="button" aria-expanded={isOpen} aria-label="Open menu">`.
  2. Add a localized link to `/blog/` ("Journal & Guides"), `/fr/blog/` ("Journal & Guides"), and `/es/blog/` ("Diario y Guías") inside both the primary navigation and `Footer.jsx`.
  3. Expand `src/components/Footer.jsx`, `src/app/fr/components/Footer.jsx`, and `src/app/es/components/Footer.jsx` to include structured, crawlable columns linking to Rooms (Standard, Deluxe, Suites), Experiences (Adults Only, Photoshooting, Photo Gallery), Journal/Blog + top pillar guides, and Sister Properties (Pure FarmHouse, Pure House On The Lake).
- **Verification:** Run `npm run build` and inspect the exported `out/index.html`, `out/fr/index.html`, and `out/es/index.html` with `Select-String` or `curl` to confirm real `<a href="/blog/">`, `<a href="/adults-only/">`, `<a href="/suites/">`, `<a href="/deluxe/">`, `<a href="/standard/">`, `<a href="/gallery/">`, and `<a href="/photoshooting/">` exist in initial static HTML without clicking.
- **Source:** Google Search Central — *Make your links crawlable* (`references/rendering-and-media.md`). **Effort:** Medium. **Confidence:** Confirmed.

---

### 1.3 [P0] Spanish Gallery Canonical-to-404, Broken Navbar Link & Accented URL Slug
- **Affected Files:**
  - Route folder: `src/app/es/galería/` (contains Unicode `í`)
  - `src/app/es/galería/page.jsx` (lines 18–30)
  - `src/app/es/components/Navbar.jsx` (lines 191–196)
  - `src/app/gallery/page.jsx` (line 12), `src/app/fr/gallery/page.jsx` (line 13), `src/app/gallery/layout.jsx` (lines 9, 16), `src/app/fr/gallery/layout.jsx` (lines 9, 16)
  - `public/sitemap.xml` (lines 36, 45, 51, 54)
- **Evidence:**
  - The actual Next.js static export route is `/es/galería/` (with accented `í`).
  - `src/app/es/galería/page.jsx` lines 19, 23, and 30 declare `canonical: "https://purehousemarrakech.com/es/galeria/"`, `languages.es: "https://purehousemarrakech.com/es/galeria/"`, and `openGraph.url: "https://purehousemarrakech.com/es/galeria/"` (WITHOUT accent — **a 404 route**).
  - `src/app/es/components/Navbar.jsx` lines 191–196 render `<Link href="/es/galeria">Gleria</Link>` — linking directly to a **404 page** with a visible spelling error (`"Gleria"`).
  - Meanwhile `public/sitemap.xml`, EN gallery, and FR gallery all reference `/es/galería/` (with raw UTF-8 `í`), breaking canonical self-reference and hreflang reciprocity.
- **Target Keywords Impacted:** `fotos riad marrakech`, `galería pure house marrakech`, `riad con piscina marrakech`.
- **Concrete Implementation Steps:**
  1. **Decision required before URL change (per SEO migration guardrail):** Choose ONE canonical slug:
     - **Option A (No URL migration — lowest risk):** Keep `/es/galería/` as the route, percent-encode it consistently (`https://purehousemarrakech.com/es/galer%C3%ADa/`) in `sitemap.xml` and metadata OR align `src/app/es/galería/page.jsx` lines 19, 23, 30 and `src/app/es/components/Navbar.jsx` line 192 to `/es/galería/` (fixing `"Gleria"` -> `"Galería"`).
     - **Option B (Cleaner ASCII slug — requires server-side 301 redirect):** Rename `src/app/es/galería/` -> `src/app/es/galeria/`, update `sitemap.xml`, `gallery/page.jsx`, `fr/gallery/page.jsx`, `gallery/layout.jsx`, `fr/gallery/layout.jsx`, and `es/galería/components/Gallery.jsx`, AND configure a permanent `301` redirect on the static host (`.htaccess` / Nginx / Cloudflare / Vercel) from `/es/galer%C3%ADa/` -> `/es/galeria/` (plus `/es/galer%C3%ADa/page/:n/` -> `/es/galeria/page/:n/`).
- **Verification:** `curl -I` (or GET) against both `/es/galería/` and `/es/galeria/` after deployment; confirm `200 OK` on the chosen canonical URL, matching self-referential `<link rel="canonical">`, reciprocal `hreflang`, and zero 404s from the Spanish menu.
- **Source:** Google Search Central — *Consolidate duplicate URLs* & *Localized versions* (`references/crawling-and-indexing.md`, `references/specialized-surfaces.md`). **Effort:** Low. **Confidence:** Confirmed.

---

### 1.4 [P0] Root Layout Hardcoded Canonical & Hreflang Leaking to 12 Subpages
- **Affected Files:**
  - `src/app/layout.js` (lines 39–47)
  - `src/app/gallery/page/[pageNumber]/page.jsx` (pages 2, 3, 4 — no `generateMetadata`)
  - `src/app/fr/gallery/page/[pageNumber]/page.jsx` (pages 2, 3, 4 — no `generateMetadata`)
  - `src/app/es/galería/page/[pageNumber]/page.jsx` (pages 2, 3, 4 — no `generateMetadata`)
  - `src/app/booking/page.jsx` (lines 21–27 — sets `robots: { index: false, follow: true }` without `alternates`)
  - `src/app/fr/booking/page.jsx` (lines 21–29 — same)
  - `src/app/es/booking/page.jsx` (lines 21–29 — same)
- **Evidence:**
  - `src/app/layout.js` lines 39–47 hardcode `alternates: { canonical: "https://purehousemarrakech.com/", languages: { en: ".../", fr: ".../fr/", es: ".../es/", "x-default": ".../" } }`.
  - In Next.js App Router, any child route that omits `alternates` inherits the root layout's `alternates` verbatim.
  - Consequently:
    1. **All 9 paginated gallery routes** (`/gallery/page/2..4/`, `/fr/gallery/page/2..4/`, `/es/galería/page/2..4/`) output `<link rel="canonical" href="https://purehousemarrakech.com/">` and the English homepage `<title>` & meta description—directly contradicting `public/image-sitemap.xml` (which submits `/gallery/page/2/`, `/3/`, `/4/` for indexing) and violating Google's pagination guidance (distinct pagination pages should self-canonicalize, not point to page 1 or the homepage).
    2. **All 3 campaign booking routes** (`/booking/`, `/fr/booking/`, `/es/booking/`) combine `noindex, follow` with `<link rel="canonical" href="https://purehousemarrakech.com/">`—sending mixed signals (a `noindex` page should not declare a different canonical URL, especially the homepage).
- **Target Keywords Impacted:** Gallery image discovery (`luxury riad marrakech photos`, `riad with pool marrakech`) and homepage canonical stability.
- **Concrete Implementation Steps:**
  1. **Remove `alternates` from `src/app/layout.js` (lines 39–47)**; keep `metadataBase: new URL("https://purehousemarrakech.com/")` only in root layout, since `src/app/page.js` already explicitly declares homepage `alternates`.
  2. Add `export async function generateMetadata({ params })` to `src/app/gallery/page/[pageNumber]/page.jsx`, `src/app/fr/gallery/page/[pageNumber]/page.jsx`, and `src/app/es/galería/page/[pageNumber]/page.jsx` with unique page titles (e.g., `"Photo Gallery — Page 2 | Pure House"`), self-referential canonicals (`https://purehousemarrakech.com/gallery/page/${pageNumber}/`), and matching reciprocal `en`/`fr`/`es`/`x-default` hreflang links for page `N`.
  3. On `src/app/booking/page.jsx`, `src/app/fr/booking/page.jsx`, and `src/app/es/booking/page.jsx`, keep `robots: { index: false, follow: true }` (campaign pages) and omit homepage `alternates` (or self-canonicalize each booking route). Also fix `src/app/fr/booking/page.jsx` (line 6 imports English `Footer`) and `src/app/es/booking/page.jsx` (lines 3, 6 import English `Navbar` and `Footer`).
- **Verification:** Inspect static HTML output of `out/gallery/page/2/index.html`, `out/fr/gallery/page/2/index.html`, `out/es/galería/page/2/index.html`, and `out/booking/index.html` to verify exact `<link rel="canonical">`, `<title>`, and `hreflang` tags.
- **Source:** Google Search Central — *Pagination and incremental page loading* & *Consolidate duplicate URLs* (`references/crawling-and-indexing.md`, `references/specialized-surfaces.md`). **Effort:** Low. **Confidence:** Confirmed.

---

### 1.5 [P1] Hreflang Reciprocity & Language Switcher Bugs Across EN / FR / ES
- **Affected Files:**
  - `src/app/adults-only/page.jsx`, `src/app/deluxe/page.jsx`, `src/app/standard/page.jsx`, `src/app/suites/page.jsx`, `src/app/photoshooting/page.jsx`, `src/app/gallery/page.jsx` (and their `/fr/*` counterparts)
  - `src/app/es/solo-adultos/page.jsx`, `src/app/es/deluxe/page.jsx`, `src/app/es/estandar/page.jsx`, `src/app/es/suites/page.jsx`, `src/app/es/sesiones-fotograficas/page.jsx`, `src/app/es/galería/page.jsx`
  - `src/app/blog/best-riads-in-marrakech/page.jsx` (lines 10–12) and `src/app/blog/best-riads-in-marrakech/components/Loader.jsx` (line 36)
  - `src/components/blog/BlogIndexPage.jsx` (lines 17–18, 117–138, 762–764)
  - `src/app/fr/components/Navbar.jsx` (line 113), `src/app/fr/components/Footer.jsx` (line 34)
  - `src/app/es/components/Navbar.jsx` (line 118), `src/app/es/components/Footer.jsx` (line 37)
- **Evidence:**
  1. **Code mismatch between locales & sitemap:** EN and FR subpages declare region-restricted codes (`en-US`, `fr-FR`, `es-ES`, `x-default`), whereas ES subpages declare language-only codes (`en`, `fr`, `es`) **without `x-default`**, and `public/sitemap.xml` uses language-only `en`, `fr`, `es`, `x-default`. Using `en-US` restricts English targeting to the US (excluding UK/Canada/Australia luxury Marrakech travelers).
  2. **Broken blog language switcher (`BlogIndexPage.jsx` lines 125–138):** Imports only the English `Navbar` and passes `path={enNavPath}` on FR/ES blog hubs. Because EN `Navbar` renders `path` as the **FR** link (`hrefLang="fr"`) and `second_path` as the **ES** link (`hrefLang="es"`), clicking **FR** on `/fr/blog/` routes to `/blog/` (English), and clicking **ES** on `/es/blog/` routes to `/fr/blog/` (French).
  3. **Hardcoded homepage links in FR/ES `Navbar` and `Footer`:** On every FR subpage, the `FR` link in `Navbar` (`line 113`) and `Footer` (`line 34`) is hardcoded to `href="/fr/"` with `rel="alternate" hrefLang="fr"`; on every ES subpage, `ES` is hardcoded to `href="/es/"`.
  4. **`/blog/best-riads-in-marrakech/`:** Declares `languages: { "en-US": ... }` (missing `x-default`, mismatches sitemap `en`), while `Loader.jsx` line 36 passes `<Navbar path={"#"} />`.
  5. **Root `<html lang="en">` (`src/app/layout.js` line 62):** Hardcoded to `"en"` for all `/fr/*` and `/es/*` pages (accessibility defect; while Google detects content language independently, screen readers and assistive tech rely on `lang`).
- **Concrete Implementation Steps:**
  1. Standardize **all** `alternates.languages` keys across every EN, FR, and ES route to language-only codes (`en`, `fr`, `es`, `"x-default"`) matching `public/sitemap.xml` (create a shared helper `src/lib/seo.js` for alternates so reciprocity cannot drift).
  2. Update `BlogIndexPage.jsx`, `NewYearBlogPost.jsx`, and `WhereToStayBlogPost.jsx` to render the locale-appropriate `Navbar` and `Footer` (or refactor into one unified locale-aware `Navbar`/`Footer` component accepting `{ locale, paths: { en, fr, es } }`).
  3. Fix `fr/components/Navbar.jsx`, `fr/components/Footer.jsx`, `es/components/Navbar.jsx`, and `es/components/Footer.jsx` so the current-locale link points to the current page URL rather than `/fr/` or `/es/`.
  4. Replace `<Navbar path={"#"} />` on `src/app/blog/best-riads-in-marrakech/components/Loader.jsx` with valid localized fallback links (`/fr/blog/`, `/es/blog/`) or remove broken `#` href.
- **Verification:** Audit rendered `<link rel="alternate" hreflang="...">` tags on every EN/FR/ES triplet in `out/` to confirm 100% symmetric return links and valid `200` targets.
- **Source:** Google Search Central — *Localized versions of your pages* (`references/specialized-surfaces.md`). **Effort:** Medium. **Confidence:** Confirmed.

---

### 1.6 [P1] Sitemaps (`sitemap.xml` & `image-sitemap.xml`) and `robots.txt` Audit
- **Affected Files:**
  - `public/robots.txt` (lines 1–5)
  - `public/sitemap.xml` (lines 1–294)
  - `public/image-sitemap.xml` & `generate-image-sitemap.js` (lines 1–587)
- **Evidence:**
  - **`public/robots.txt`:** Clean and permissive (`User-agent: *`, `Allow: /`, declares both `sitemap.xml` and `image-sitemap.xml`). No accidental crawl blocks found.
  - **`public/sitemap.xml`:**
    1. Manually maintained (error-prone as new blog/comparison pages are added).
    2. Contains raw unencoded UTF-8 `/es/galería/` (lines 36, 45, 51, 54).
    3. Omits paginated gallery URLs (`/gallery/page/2..4/`, `/fr/gallery/page/2..4/`, `/es/galería/page/2..4/`) even though `image-sitemap.xml` lists EN `/gallery/page/2..4/`.
    4. Uses `<priority>` tags (ignored by Google) and static `<lastmod>` dates that must only change on substantive edits.
    5. Correctly excludes `noindex` `/booking/` routes.
  - **`generate-image-sitemap.js` & `public/image-sitemap.xml`:**
    1. Emits **deprecated** image sitemap elements (`<image:caption>`, `<image:title>`, `<image:geo_location>`, `<image:license>`) on lines 569–576 (Google deprecated these tags in May 2022; only `<image:loc>` is needed).
    2. Emits `<image:license>https://purehousemarrakech.com/license.html</image:license>` on **every single image entry** — **`public/license.html` does not exist** (404 URL inside sitemap!).
    3. Lists only EN gallery/room/article pages plus `/fr/blog/` and `/es/blog/`—missing FR/ES room, adults-only, photoshooting, and blog article pages—while listing `/gallery/page/2..4/` which currently canonicalize to `/`.
- **Concrete Implementation Steps:**
  1. Remove deprecated `<image:caption>`, `<image:title>`, `<image:geo_location>`, and the broken `<image:license>` (404) from `generate-image-sitemap.js` lines 566–576, retaining valid `<image:loc>` entries only.
  2. Convert `public/sitemap.xml` to a generated build-time script (or Next.js App Router `src/app/sitemap.js` with `output: "export"` compatibility via `export const dynamic = "force-static"`) pulling directly from a single route registry so new blog/comparison pages and paginated gallery pages (once self-canonicalized) stay synchronized with exact `lastmod` dates.
  3. Re-submit both `sitemap.xml` and `image-sitemap.xml` in Google Search Console after deployment.
- **Verification:** Validate XML well-formedness, confirm zero `404` URLs (including removal of `license.html`), and verify every `<loc>` matches its page's self-canonical URL.
- **Source:** Google Search Central — *Build and submit a sitemap* & *Image sitemaps* (`references/crawling-and-indexing.md`, `references/rendering-and-media.md`). **Effort:** Low. **Confidence:** Confirmed.

---

### 1.7 [P1] Cross-Locale Internal Link Leaks & Broken Breadcrumb URLs in Blog Posts
- **Affected Files:**
  - `src/components/blog/NewYearBlogPost.jsx` (lines 15–16, 38, 553–573, 606)
  - `src/components/blog/WhereToStayBlogPost.jsx` (lines 13–14, 36, 620–640, 673)
  - `src/data/newYearBlogData.js` (lines 37, 332, 633)
  - `src/data/whereToStayMedinaBlogData.js` (lines 38, 410, 785)
  - `src/data/blogIndexData.js` (lines 142–145, 292, 304–307, 448, 460–463)
- **Evidence:**
  1. Both `NewYearBlogPost.jsx` and `WhereToStayBlogPost.jsx` hardcode English room URLs (`href="/suites"`, `href="/deluxe"`, `href="/standard"`) and English label `"Accommodations:"` across EN, FR, and ES locales—bleeding internal link equity from French and Spanish articles to English URLs instead of `/fr/suites/`, `/fr/deluxe/`, `/fr/standard/` and `/es/suites/`, `/es/deluxe/`, `/es/estandar/`.
  2. Both data files set breadcrumb #2 (`"Blog"`) to the **article's own URL** instead of `https://purehousemarrakech.com/blog/`, `/fr/blog/`, `/es/blog/` (breaking both visible breadcrumbs and `BreadcrumbList` JSON-LD on 6 article URLs).
  3. `src/data/blogIndexData.js` lists the English-only `/blog/best-riads-in-marrakech/` card on `/fr/blog/` and `/es/blog/` with French/Spanish titles & excerpts (creating a language mismatch when clicked and emitting wrong `inLanguage: "fr"`/`"es"` in `BlogIndex` JSON-LD), and maps its `translations` to the unrelated *Where to Stay* guide.
- **Concrete Implementation Steps:**
  1. Localize room URLs via a `ROOM_PATHS[locale]` map in `NewYearBlogPost.jsx` and `WhereToStayBlogPost.jsx` (with trailing slashes: `/suites/`, `/fr/suites/`, `/es/suites/`, etc.) and localize `"Accommodations:"` (`"Hébergements :"`, `"Habitaciones y Suites:"`).
  2. Fix breadcrumb #2 `url` in `newYearBlogData.js` and `whereToStayMedinaBlogData.js` to `/blog/`, `/fr/blog/`, and `/es/blog/`.
  3. Either translate `/blog/best-riads-in-marrakech/` into proper FR (`/fr/blog/meilleurs-riads-marrakech/`) and ES (`/es/blog/mejores-riads-marrakech/`) routes with real hreflang reciprocity, OR remove the misleading FR/ES cards pointing to the English URL from `blogIndexData.js`.
- **Verification:** Inspect rendered HTML & JSON-LD breadcrumbs on all 6 blog post routes and all 3 blog hub routes. **Effort:** Low. **Confidence:** Confirmed.

---

## Section 2: Core Keyword Optimization (Quick Wins)

### 2.1 GSC Performance & CTR Diagnosis (Positions 8–20 & High-Impression / Low-CTR Analysis)
- **Observed GSC Overview Data (28 days vs. prior 28 days):**
  - Clicks: **480 vs. 551 (-12.9%)**
  - Impressions: **7,670 vs. 6,020 (+27.4%)**
  - Average CTR: **6.3% vs. 9.2% (-2.9 pp / -31.5% relative)**
  - Average Position: **8.0 vs. 7.9 (stable)**
- **Hypothesis vs. Missing Evidence:**
  - *Confirmed observation:* Total visibility grew substantially (+1,650 impressions), yet clicks fell because aggregate CTR dropped nearly a third.
  - *Primary hypothesis (to verify once GSC Queries & Pages CSVs are exported):* In October 2026, the site launched `/blog/`, `/blog/where-to-stay-in-marrakech-medina/`, and `/blog/new-year-in-marrakech/` (per `sitemap.xml` `lastmod: 2026-10-17` / `2026-10-20`). New informational guides commonly generate page-1/page-2 impressions (positions 8–20) with low CTR (1–3%), pulling down site-wide average CTR; **simultaneously**, the late-window dip in daily clicks (days 13–28 dropping to 7–18 clicks/day vs. prior 22–38 clicks/day) suggests either seasonal demand softening, SERP title rewrites/competition on core commercial pages (`/`, `/adults-only/`, `/suites/`, `/deluxe/`, `/standard/`), or title/H1 weaknesses causing lower click share.
  - *Required discriminating check (before rewriting high-performing branded titles):* Export GSC **Search Results -> Queries** and **Pages** (comparing last 28 days vs. previous 28 days, segmented by **Branded vs. Non-Branded**, **Country**, and **Device**) to isolate:
    1. Exact non-branded queries in **positions 8–20** with >50 impressions.
    2. Exact pages with **high impressions and CTR < 3%**.
    3. Whether branded clicks (`pure house marrakech`, `pure house medina`) declined or held steady.

### 2.2 Code-Evidenced Quick-Win On-Page Defects (Directly Hurting CTR & Relevance)
Even without per-query GSC exports, inspecting every page template reveals immediate, high-impact title, meta description, and H1 defects:
1. **All 6 EN & ES Room Pages have NO `<h1>` tag** (`src/app/standard/components/Intro.jsx`, `deluxe/components/Intro.jsx`, `suites/components/Intro.jsx`, and `es/estandar`, `es/deluxe`, `es/suites` use `<h3>` for the page heading!).
2. **Double-pipe title truncation across EN/FR/ES subpages:** `src/app/layout.js` line 8 sets `title.template: "%s | Pure House"`. Because room, gallery, photoshooting, and blog pages already include a pipe (`|`) in their `metadata.title`, Next.js outputs awkward, overly long double-pipe titles like:
   - `"Royal King Bed Suite | Luxury Honeymoon Riad in Marrakech | Pure House"` (70 chars)
   - `"Photoshoot Location in Marrakech | Luxury Riad Studio | Pure House"` (66 chars)
   - `"Marrakech Travel & Riad Journal | Pure House Medina Blog | Pure House"` (69 chars — redundant brand name twice!)
3. **FR Room H1s are ultra-generic** (`"Chambres Standard"`, `"Chambres Deluxe"`, `"Suites"`) with zero Marrakech/Medina/Riad context.
4. **Homepage & `/adults-only/` keyword overlap:** Both `/` (`"Adults-Only Luxury Riad in Marrakech Medina | Pure House"`) and `/adults-only/` (`"Best Adults-Only Luxury Riad in Marrakech Medina | Pure House"`) target almost identical titles and meta descriptions rather than differentiating **brand/location/amenities intent (`/`)** vs. **couples/honeymoon/child-free retreat intent (`/adults-only/`)**.
5. **Untargeted / short NYE blog titles:** `newYearBlogData.js` sets `metaTitle: "New Year's Eve Marrakech 2026/2027"` -> `"New Year's Eve Marrakech 2026/2027 | Pure House"` (lacks compelling angle like *Adults-Only Riad & Romantic Guide*).
6. **Factual & formatting errors in room copy:** Missing whitespace in JSX (`cozy,air-conditioned`, `theseintimate`, `Medinaeffortlessly`, `Medinay el`), and bed-type contradiction on Deluxe Room (meta says *king-size beds*, `Intro.jsx` says *plush double bed*, JSON-LD says `typeOfBed: "deluxe"`).

---

### 2.3 Exact Current vs. Proposed Title Tags, Meta Descriptions & H1s

> **Note:** Treat title/meta length as editorial clarity heuristics, not hard Google ranking cutoffs. Google may rewrite titles/snippets dynamically; aligning `<title>`, `<h1>`, and visible body copy minimizes unhelpful rewrites and improves qualified CTR. Use `title: { absolute: "..." }` (or clean single-pipe titles) so `layout.js` `template` does not append duplicate brand suffixes.

#### English Core Routes

| Route & Exact File Path | Target Keywords (Intent Hypothesis) | Current Title / Meta / H1 | Proposed Title / Meta / H1 |
| --- | --- | --- | --- |
| **`/` (EN Home)**<br>`src/app/page.js`<br>`src/components/About.jsx` | `luxury riad marrakech medina`, `adults only riad marrakech`, `pure house marrakech`, `boutique riad near jemaa el fna` | **Title:** `Adults-Only Luxury Riad in Marrakech Medina \| Pure House`<br>**Meta:** `Experience Pure House, a luxury adults-only boutique riad in Marrakech Medina near Jemaa el-Fna. Relax by the courtyard pool and scenic rooftop terrace.`<br>**H1 (`About.jsx:12`):** `Adults-Only Luxury Riad in the Heart of Marrakech Medina.` | **Title:** `Pure House Marrakech — Adults-Only Luxury Riad in the Medina`<br>**Meta:** `Stay 5 minutes from Jemaa el-Fna at Pure House Marrakech (4.9★). Adults-only boutique riad with courtyard pool, private hammam, rooftop terrace & direct rates from €230.`<br>**H1:** `Pure House Marrakech: Adults-Only Luxury Riad in the Medina` *(add `id="about"` on `<section>` to fix broken `#about` anchor)* |
| **`/adults-only/`**<br>`src/app/adults-only/page.jsx`<br>`src/app/adults-only/components/Hero.jsx` | `adults only riad marrakech`, `romantic riad marrakech for couples`, `honeymoon riad marrakech medina`, `child free hotel marrakech` | **Title:** `Best Adults-Only Luxury Riad in Marrakech Medina \| Pure House`<br>**Meta:** `Escape to Pure House Marrakech, an exclusive adults-only luxury riad in the Medina. Book your romantic couples retreat featuring peaceful pools and boutique suites.`<br>**H1 (`Hero.jsx:32`):** `An Exclusive Adults-Only Riad in Marrakech` | **Title:** `Adults-Only Riad in Marrakech for Couples & Honeymoons \| Pure House`<br>**Meta:** `Strictly 18+ child-free sanctuary in the Marrakech Medina. Quiet courtyard plunge pool, candlelit rooftop dinners, private hammam & boutique suites designed for couples.`<br>**H1:** `Adults-Only Riad in Marrakech for Romantic Couples Getaways` |
| **`/standard/`**<br>`src/app/standard/page.jsx`<br>`src/app/standard/components/Intro.jsx` | `medina riad rooms marrakech`, `boutique riad standard room marrakech`, `quiet riad room jemaa el fna` | **Title:** `Standard Rooms \| Authentic Boutique Riad in Marrakech \| Pure House`<br>**Meta:** `Experience the soul of Morocco in our Standard Rooms at Pure House. Enjoy a quiet, elegant, and romantic adults-only stay perfectly located in the heart of the Marrakech Medina.`<br>**H1:** **MISSING (`<h3>` used on line 6: `Intimate Patio Rooms: A Cozy Medina Retreat`)** | **Title:** `Standard Patio Rooms in Marrakech Medina (From €230) \| Pure House`<br>**Meta:** `Intimate adults-only Standard Rooms opening onto our tranquil Medina courtyard. Queen bed, private tadelakt bathroom, AC, daily breakfast included. Book direct for best rate.`<br>**H1 (`Intro.jsx:6`, change `<h3>` -> `<h1>`):** `Standard Patio Rooms at Pure House Marrakech` |
| **`/deluxe/`**<br>`src/app/deluxe/page.jsx`<br>`src/app/deluxe/components/Intro.jsx` | `deluxe room riad marrakech`, `luxury riad room with king bed marrakech`, `tadelakt bathroom riad marrakech` | **Title:** `Deluxe Rooms \| Luxury Boutique Riad in Marrakech \| Pure House`<br>**Meta:** `Relax in our Deluxe Rooms at Pure House, a luxury adults-only riad in the Marrakech Medina. Enjoy king-size beds, traditional tadelakt bathrooms, and romantic Moroccan decor.`<br>**H1:** **MISSING (`<h3>` used on line 6: `Deluxe Rooms: Authentic Moroccan Charm & Refined Comfort`)** | **Title:** `Deluxe King Rooms in Marrakech Medina (From €280) \| Pure House`<br>**Meta:** `Spacious Deluxe Rooms in our adults-only Marrakech Medina riad. Plush king bed, artisanal tadelakt walk-in shower, quiet AC & complimentary breakfast. Reserve direct.`<br>**H1 (`Intro.jsx:6`, change `<h3>` -> `<h1>`):** `Deluxe Rooms: Artisanal Luxury in Marrakech Medina` *(also reconcile "double bed" vs "King size bed" with management)* |
| **`/suites/`**<br>`src/app/suites/page.jsx`<br>`src/app/suites/components/Intro.jsx` | `luxury suite riad marrakech`, `honeymoon suite marrakech medina`, `king suite adults only marrakech` | **Title:** `Royal King Bed Suite \| Luxury Honeymoon Riad in Marrakech \| Pure House`<br>**Meta:** `Experience ultimate luxury in our premier King Suites at Pure House Marrakech. Featuring spacious layouts, premium amenities, and romantic decor, perfect for your Medina honeymoon.`<br>**H1:** **MISSING (`<h3>` used on line 6: `Luxury Suites: Your Spacious Sanctuary in Marrakech`)** | **Title:** `Luxury King Suites for Couples in Marrakech (From €330) \| Pure House`<br>**Meta:** `Our largest adults-only suites in Marrakech Medina, ideal for honeymoons and anniversaries. King bed, private lounge, tadelakt bath, Smart TV & direct-booking perks.`<br>**H1 (`Intro.jsx:6`, change `<h3>` -> `<h1>`):** `Luxury King Suites for Couples & Honeymoons in Marrakech` |
| **`/photoshooting/`**<br>`src/app/photoshooting/page.jsx`<br>`src/app/photoshooting/components/Intro.jsx` | `photoshoot location marrakech`, `riad photoshoot marrakech`, `fashion editorial riad marrakech`, `marrakech wedding photoshoot venue` | **Title:** `Photoshoot Location in Marrakech \| Luxury Riad Studio \| Pure House`<br>**Meta:** `Book the ultimate photoshoot location in Marrakech. Our luxury riad in the Medina offers stunning natural light, traditional Moroccan zellige, a courtyard pool, and a rooftop for fashion and wedding photography.`<br>**H1 (`Intro.jsx:6`):** `Exclusive Photoshoot: Your Private Backdrop in Marrakech` | **Title:** `Private Riad Photoshoot Location in Marrakech Medina \| Pure House`<br>**Meta:** `Hire our minimalist wabi-sabi riad in Marrakech for fashion editorials, brand campaigns & elopement shoots. Natural courtyard light, emerald pool, zellige & rooftop access.`<br>**H1:** `Private Riad Photoshoot Location in Marrakech Medina` |
| **`/gallery/` & `/gallery/page/[n]/`**<br>`src/app/gallery/page.jsx`<br>`src/app/gallery/page/[pageNumber]/page.jsx` | `pure house marrakech photos`, `luxury riad marrakech courtyard pool`, `marrakech riad interior design` | **Title (p1):** `Photo Gallery \| Luxury Riad in Marrakech Medina \| Pure House`<br>**Title (p2–4):** *Inherits homepage title!*<br>**H1:** `A Visual Journey: Our Adults-Only Luxury Riad in Marrakech` | **Title (p1):** `Photo Gallery — Courtyard Pool, Suites & Rooftop \| Pure House Marrakech`<br>**Title (p2–4 via `generateMetadata`):** `Photo Gallery (Page {n} of 4) \| Pure House Marrakech`<br>**Meta (p1):** `Tour Pure House Marrakech in 45 photos: emerald courtyard plunge pool, minimalist tadelakt suites, private hammam, rooftop terrace & Medina views.`<br>**H1 (p1):** `Pure House Marrakech Photo Gallery: Suites, Pool & Rooftop` *(append `— Page {n}` on paginated views)* |
| **`/blog/`**<br>`src/app/blog/page.jsx`<br>`src/data/blogIndexData.js` | `marrakech travel guide`, `marrakech medina riad blog`, `where to stay in marrakech` | **Title:** `Marrakech Travel & Riad Journal \| Pure House Medina Blog \| Pure House` *(duplicate brand!)*<br>**Meta:** `Explore insider guides to the Marrakech Medina, authentic riad living, romantic getaways, and seasonal tips from Pure House Medina, a peaceful adults-only sanctuary.`<br>**H1:** `Stories, Guides & Whispers from the Marrakech Medina` | **Title (`absolute`):** `Marrakech Medina Travel Guides & Riad Journal \| Pure House`<br>**Meta:** `Local guides to Marrakech from our Medina hosts: choosing the right riad, Medina vs. Palmeraie resorts, Lake Takerkoust & Agafay day trips, and romantic itineraries.`<br>**H1:** `Marrakech Travel Guides & Medina Riad Journal` |
| **`/blog/best-riads-in-marrakech/`**<br>`src/app/blog/best-riads-in-marrakech/page.jsx`<br>`.../components/Hero.jsx` | `best riads in marrakech`, `riad vs hotel marrakech`, `luxury riad marrakech medina` | **Title:** `Best Riads in Marrakech \| Luxury Medina Riad vs Hotels \| Pure House`<br>**Meta:** `Discover what separates the best riads in Marrakech from standard hotels. See why choosing a luxury riad in the Marrakech Medina offers an unmatched retreat.`<br>**H1:** `Why a Luxury Riad in the Marrakech Medina Beats Traditional Hotels` | **Title (`absolute`):** `Medina Riad vs. Marrakech Hotel: How to Choose \| Pure House`<br>**Meta:** `Comparing a luxury Medina riad with 5-star outskirts hotels in Marrakech: walkability, privacy, noise levels, pools, dining, and how to decide for your trip.`<br>**H1:** `Luxury Medina Riad vs. Traditional Hotel in Marrakech: Which Fits Your Trip?` *(and expand thin ~250-word body into a genuine, evidence-backed comparison)* |
| **`/blog/new-year-in-marrakech/`**<br>`src/app/blog/new-year-in-marrakech/page.jsx`<br>`src/data/newYearBlogData.js` | `new year's eve marrakech`, `marrakech new year for couples`, `where to stay marrakech new year` | **Title:** `New Year's Eve Marrakech 2026/2027 \| Pure House`<br>**Meta:** `Celebrate New Year's Eve in Marrakech 2026/2027. Escape to Pure House, an adults-only Medina riad with courtyard pool, private hammam & candlelit rooftop dining.`<br>**H1:** `New Year's Eve in Marrakech 2026/2027: A Romantic Escape in a Medina Riad` | **Title (`absolute`):** `New Year's Eve in Marrakech 2026/2027: Couples Riad Guide \| Pure House`<br>**Meta:** `Plan a serene New Year's Eve in Marrakech for couples: December weather, Medina atmosphere, rooftop dining, private hammam & adults-only riad booking tips.`<br>**H1:** Keep current H1 (strong match to title and query intent). |
| **`/blog/where-to-stay-in-marrakech-medina/`**<br>`.../page.jsx`<br>`src/data/whereToStayMedinaBlogData.js` | `where to stay in marrakech medina`, `how to choose a riad in marrakech`, `best neighborhood marrakech medina` | **Title:** `Where to Stay in Marrakech Medina: How to Choose a Riad \| Pure House`<br>**Meta:** `Discover where to stay in the Marrakech Medina. Learn how to choose the right riad, compare top neighborhoods, and experience adult-only calm at Pure House.`<br>**H1:** `Where to Stay in the Marrakech Medina: How to Choose the Right Riad` | **Title (`absolute`):** `Where to Stay in Marrakech Medina: Neighborhood & Riad Guide \| Pure House`<br>**Meta:** `Compare Marrakech Medina neighborhoods (Mouassine, Kasbah, Jemaa el-Fna, Riad Zitoun) and 6 practical criteria for choosing a quiet, authentic luxury riad.`<br>**H1:** Keep current H1 (strong editorial clarity). |

#### French & Spanish Priority Quick Wins (Metadata & H1 Fixes)

| Locale Route & File Path | Target Keywords | Current Defect | Proposed Fix |
| --- | --- | --- | --- |
| **`/fr/standard/`** (`src/app/fr/standard/page.jsx`, `.../Intro.jsx`) | `chambre standard riad marrakech`, `riad pas loin jemaa el fna` | Double-pipe title (`... \| Pure House`); generic H1 `"Chambres Standard"` | **Title (`absolute`):** `Chambres Standard en Riad à Marrakech (dès 230 €) \| Pure House`<br>**H1:** `Chambres Standard : Charme Intime dans la Médina de Marrakech` |
| **`/fr/deluxe/`** (`src/app/fr/deluxe/page.jsx`, `.../Intro.jsx`) | `chambre deluxe riad marrakech`, `riad de luxe lit king marrakech` | Double-pipe title; generic H1 `"Chambres Deluxe"` | **Title (`absolute`):** `Chambres Deluxe avec Lit King à Marrakech (dès 280 €) \| Pure House`<br>**H1:** `Chambres Deluxe : Confort Raffiné en Riad de Luxe à Marrakech` |
| **`/fr/suites/`** (`src/app/fr/suites/page.jsx`, `.../Intro.jsx`) | `suite luxe riad marrakech`, `suite lune de miel marrakech` | Double-pipe title; generic H1 `"Suites"` | **Title (`absolute`):** `Suites King de Luxe pour Couples à Marrakech (dès 330 €) \| Pure House`<br>**H1:** `Suites de Luxe : Votre Sanctuaire Romantique à Marrakech` |
| **`/fr/blog/`** (`src/data/blogIndexData.js`) | `blog marrakech medina`, `guide riad marrakech` | Redundant title (`... \| Blog Pure House Medina \| Pure House`) | **Title (`absolute`):** `Journal & Guides de Voyage à Marrakech \| Pure House Medina` |
| **`/es/estandar/`**, **`/es/deluxe/`**, **`/es/suites/`** (`src/app/es/*/page.jsx`, `.../Intro.jsx`) | `habitaciones riad lujo marrakech`, `suite romantica marrakech` | **Missing `<h1>`** (`<h3>` used on all 3!); double-pipe titles; unused `keywords` meta array | Change `<h3>` -> `<h1>` on all 3 `Intro.jsx` files; use `title: { absolute: "..." }` including starting rates (`Desde 230 €` / `280 €` / `330 €`) and remove deprecated `keywords` metadata array (Google ignores `<meta name="keywords">`). |
| **`/es/blog/`** (`src/data/blogIndexData.js`) | `guia medina marrakech`, `donde alojarse marrakech` | Redundant title (`... \| Blog Pure House Medina \| Pure House`) | **Title (`absolute`):** `Guías de Viaje en Marrakech y Diario del Riad \| Pure House` |

---

## Section 3: Competitor & Alternative Keyword Strategy ("Fairmont", "Kasbah d'If", "Beldi Country Club")

### 3.1 Audit of Existing Content & Strategic Positioning Advantage
- **Current blog inventory (`src/app/blog/*`, `/fr/blog/*`, `/es/blog/*`):**
  1. `/blog/where-to-stay-in-marrakech-medina/` (+ FR/ES) — Solid ~9-min neighborhood & riad selection pillar guide.
  2. `/blog/new-year-in-marrakech/` (+ FR/ES) — Strong seasonal couples guide (note: contains two unresolved `// TODO` comments in `src/data/newYearBlogData.js` lines 7–8 regarding NYE minimum stay/rates and airport transfer pricing—resolve before peak winter search!).
  3. `/blog/best-riads-in-marrakech/` (EN only) — Very thin (~250 words), generic claims, zero internal links, no FR/ES editions.
  - **Gap:** Zero pages address travelers comparing **Medina luxury riads vs. Marrakech outskirts resorts/country clubs/Agafay retreats**, and **zero mentions** of `Fairmont Royal Palm Marrakech`, `Beldi Country Club`, or `Kasbah d'If` anywhere in the codebase.
- **Pure House Collection's Unique, Authentic Strategic Edge (Verified via `Navbar.jsx`):**
  Pure House Marrakech (Medina riad) is part of the **Pure House Collection** alongside **Pure FarmHouse** (`purefarmhouse.com`, adults-only olive-grove countryside retreat near Lalla Takerkoust) and **Pure House On The Lake** (`purehouseonthelake.com`, minimalist lakeside sanctuary directly on **Lake Lalla Takerkoust**, ~10–15 min from **Kasbah d'If** and Agafay!).
  - **Why this matters for SEO & E-E-A-T:** Pure House Marrakech should **never** claim to be a golf resort or a rose-garden day club (which would violate helpful-content trust). Instead, it can publish genuinely helpful, first-hand, honest comparison and split-stay itinerary guides that serve travelers actively weighing **Fairmont Royal Palm**, **Beldi Country Club**, and **Kasbah d'If**—capturing high-intent research traffic and converting readers who either (a) prefer an intimate, walkable, adults-only Medina riad over a 20–40 min commute from an outskirts resort, or (b) want a **3-night Medina + 2-night Lake/Countryside split stay**.

### 3.2 Compliance & Anti-Spam Guardrails for Competitor Content
- **No keyword stuffing or doorway pages:** Each proposed route serves a **distinct traveler decision** (comparison, day-pass/stay alternative, or regional itinerary) with original local logistics, real driving times, honest trade-offs (where Fairmont, Beldi, or Kasbah d'If genuinely win—e.g., families with children, 18-hole golf, massive gardens, desert sunset vistas), and clear disclosures that Pure House Marrakech is the publisher.
- **No fabricated competitor facts:** Before publishing any competitor pricing, day-pass availability, pool access policies, or menus, verify live details directly on each venue's official website and mark them with a verification date (`"Verified Month Year — confirm directly with venue before booking"`).

---

### 3.3 Proposed Dedicated Competitor & Itinerary Content Blueprints (EN + FR + ES)

#### Blueprint 1: Pure House Marrakech vs. Beldi Country Club (Medina Riad vs. Garden Country Club)
- **Proposed Routes & Files:**
  - EN: `/blog/pure-house-marrakech-vs-beldi-country-club/` -> `src/app/blog/pure-house-marrakech-vs-beldi-country-club/page.jsx`
  - FR: `/fr/blog/pure-house-marrakech-ou-beldi-country-club/` -> `src/app/fr/blog/pure-house-marrakech-ou-beldi-country-club/page.jsx`
  - ES: `/es/blog/pure-house-marrakech-o-beldi-country-club/` -> `src/app/es/blog/pure-house-marrakech-o-beldi-country-club/page.jsx`
  - Shared data & template: `src/data/beldiComparisonData.js`, `src/components/blog/ComparisonGuidePost.jsx` (reusable editorial template)
- **Target Keywords (Primary & Secondary):**
  - EN: `beldi country club alternative`, `beldi country club vs medina riad`, `beldi country club marrakech review adults only`, `quiet boutique alternative to beldi country club`
  - FR: `alternative beldi country club marrakech`, `beldi country club ou riad medina`, `beldi country club avis adultes`
  - ES: `alternativa beldi country club marrakech`, `beldi country club o riad medina`
- **Audience & Search Intent:** Commercial investigation — couples and design-focused travelers researching Beldi Country Club (Route du Barrage, Km 6) who are deciding whether to stay 15 minutes outside the Medina in a large garden resort or inside the Medina in an intimate adults-only riad (or whether to stay in the Medina and visit Beldi for lunch/day pass).
- **Primary Question Answered:** *"Should I stay at Beldi Country Club or an adults-only luxury riad in the Marrakech Medina—and can I experience both?"*
- **Original Contribution & Required Evidence (Research Checklist Before Publishing):**
  - Side-by-side factual decision matrix: **Location & Medina walkability** (500m walk to Jemaa el-Fna vs. ~15–20 min taxi from Route du Barrage), **Guest policy** (strictly 18+ adults-only vs. family-friendly resort), **Scale & crowd levels** (intimate riad courtyard vs. expansive multi-pool compound + day-pass visitors), **Pool & spa** (private courtyard plunge pool & private hammam vs. large garden pools & spa), **Best fit for each traveler type**.
  - *Research required before publication:* Confirm Beldi Country Club's current non-resident day-pass policy, booking lead times, and approximate taxi fare from Jemaa el-Fna/Bab Jdid; confirm whether Pure House Marrakech offers concierge day-trip arrangements to Beldi or sister property **Pure FarmHouse** for travelers wanting a countryside olive-grove lunch.
- **Proposed Metadata & Outline:**
  - **Title (`absolute`):** `Pure House Marrakech vs. Beldi Country Club: Medina Riad or Resort?`
  - **Meta:** `Comparing Beldi Country Club with an adults-only Medina riad: location, privacy, atmosphere, day passes & how couples can enjoy both on one Marrakech trip.`
  - **H1:** `Pure House Marrakech vs. Beldi Country Club: Choosing Between a Medina Riad and a Garden Resort`
  - **H2 Outline:** (1) Quick Comparison Table, (2) Location & Getting Around Marrakech, (3) Atmosphere: Intimate Adults-Only Silence vs. Iconic Rose-Garden Resort, (4) Who Should Choose Beldi Country Club (honest criteria: families, multi-pool resort days, botanical gardens), (5) Who Should Choose Pure House Marrakech (walkable souks, child-free calm, personalized host service), (6) The Best-of-Both-Worlds Strategy: Sleep in the Medina, Spend an Afternoon in the Countryside (mentioning Beldi day visits & Pure FarmHouse), (7) Frequently Asked Questions.

---

#### Blueprint 2: Fairmont Royal Palm Marrakech Alternatives & Day-Pass vs. Stay Guide
- **Proposed Routes & Files:**
  - EN: `/blog/fairmont-royal-palm-marrakech-alternatives/` -> `src/app/blog/fairmont-royal-palm-marrakech-alternatives/page.jsx`
  - FR: `/fr/blog/alternatives-fairmont-royal-palm-marrakech/` -> `src/app/fr/blog/alternatives-fairmont-royal-palm-marrakech/page.jsx`
  - ES: `/es/blog/alternativas-fairmont-royal-palm-marrakech/` -> `src/app/es/blog/alternativas-fairmont-royal-palm-marrakech/page.jsx`
  - Shared data: `src/data/fairmontAlternativesData.js`
- **Target Keywords:**
  - EN: `fairmont royal palm marrakech alternatives`, `fairmont royal palm day pass alternatives`, `fairmont marrakech vs medina riad`, `adults only alternative to fairmont marrakech`, `boutique luxury stay near fairmont marrakech`
  - FR: `alternative fairmont royal palm marrakech`, `day pass fairmont marrakech alternative`, `fairmont royal palm ou riad medina`
  - ES: `alternativas fairmont royal palm marrakech`, `fairmont marrakech o riad en la medina`
- **Audience & Search Intent:** Commercial investigation + visit-in-person planning — affluent travelers searching `"Fairmont Royal Palm Marrakech"` or `"Fairmont Marrakech day pass"` who want 5-star calm and service, are experiencing sticker shock, sold-out dates, family crowds, or don't want a 20–25 minute commute on Route d'Amizmiz every time they visit the Medina.
- **Primary Question Answered:** *"What are the best boutique and adults-only alternatives to staying at (or booking a day pass at) Fairmont Royal Palm Marrakech—and how do resort vs. Medina experiences compare?"*
- **Original Contribution & Required Evidence (Research Checklist Before Publishing):**
  - Transparent breakdown of **3 distinct luxury alternatives by travel style** (rather than a sales pitch pretending one riad fits everyone):
    1. **For Walkable Medina Culture & 18+ Calm:** Pure House Marrakech (500m from Jemaa el-Fna, courtyard plunge pool, private hammam, rates from €230–€330/night).
    2. **For Countryside Olive-Grove Slow Living (Same Route d'Amizmiz / Lalla Takerkoust Axis):** Pure FarmHouse (`purefarmhouse.com`) — intimate rural sanctuary without mega-resort scale.
    3. **For Lakeside Serenity & Atlas Views:** Pure House On The Lake (`purehouseonthelake.com`) — overlooking Lake Lalla Takerkoust.
    4. **Honest Note on When Fairmont Royal Palm Wins:** Championship 18-hole golf course, kids' club / family travel, sprawling 231-hectare resort grounds, full-size resort lap pool.
  - *Research required before publication:* Verify Fairmont Royal Palm Marrakech's current day-pass / Sunday brunch / spa-day policies directly from Fairmont's official page; verify whether Pure House Marrakech (or Pure FarmHouse / Pure House On The Lake) offers non-resident day passes or dining/hammam bookings—**do not claim day passes exist at Pure House unless management confirms them!**
- **Proposed Metadata & Outline:**
  - **Title (`absolute`):** `Fairmont Royal Palm Marrakech Alternatives: Boutique & Adults-Only`
  - **Meta:** `Looking for an intimate, adults-only alternative to Fairmont Royal Palm Marrakech or a quiet day-pass escape? Compare Medina riads, countryside stays & logistics.`
  - **H1:** `Fairmont Royal Palm Marrakech Alternatives: Intimate Luxury in the Medina & Countryside`
  - **H2 Outline:** (1) Why Travelers Compare Fairmont Royal Palm with Boutique Properties, (2) Commute Reality: Route d'Amizmiz vs. Staying Inside the Medina, (3) Comparison Matrix (Golf/Family Resort vs. Adults-Only Medina Riad vs. Countryside Farmhouse), (4) Day Pass vs. Boutique Overnight Stay: Getting Better Value & Privacy, (5) Combining a Medina Riad Stay with an Atlas/Amizmiz Day Excursion, (6) Practical Booking Tips & FAQ.

---

#### Blueprint 3: Agafay Desert & Lake Lalla Takerkoust Luxury Guide (Featuring Kasbah d'If)
- **Proposed Routes & Files:**
  - EN: `/blog/agafay-lake-takerkoust-guide-kasbah-dif/` -> `src/app/blog/agafay-lake-takerkoust-guide-kasbah-dif/page.jsx`
  - FR: `/fr/blog/guide-agafay-lac-takerkoust-kasbah-dif/` -> `src/app/fr/blog/guide-agafay-lac-takerkoust-kasbah-dif/page.jsx`
  - ES: `/es/blog/guia-agafay-lago-takerkoust-kasbah-dif/` -> `src/app/es/blog/guia-agafay-lago-takerkoust-kasbah-dif/page.jsx`
  - Shared data: `src/data/agafayTakerkoustGuideData.js`
- **Target Keywords:**
  - EN: `kasbah d'if marrakech`, `kasbah d'if agafay lake takerkoust`, `agafay desert and lake takerkoust itinerary`, `marrakech medina to lake takerkoust day trip`, `luxury stay lake takerkoust vs marrakech medina`
  - FR: `kasbah d'if marrakech`, `guide désert agafay lac lalla takerkoust`, `excursion lac takerkoust depuis marrakech`, `séjour combiné médina marrakech lac takerkoust`
  - ES: `kasbah d'if marrakech`, `guia desierto agafay lago takerkoust`, `excursion lago takerkoust desde marrakech`
- **Audience & Search Intent:** Informational + Commercial Planning — luxury travelers researching **Kasbah d'If** (5-star kasbah retreat on the Agafay/Atlas border ~Km 25 near Lake Takerkoust) and planning how to structure a Marrakech + Agafay + Lake Takerkoust itinerary (deciding how many nights to spend in the Medina vs. Agafay/Lake Takerkoust).
- **Primary Question Answered:** *"How do you plan a luxury Agafay Desert & Lake Lalla Takerkoust trip—including standout spots like Kasbah d'If—and how many nights should you base in the Marrakech Medina?"*
- **Original Contribution & Required Evidence (Research Checklist Before Publishing):**
  - Practical, first-hand local logistics from Pure House's concierge team (driving routes via Route d'Amizmiz / Route du Barrage, realistic 35–45 min transfer times from the Medina, best light for sunset/photography, seasonal lake water levels & winter evening temperatures).
  - Curated editorial spotlight on the Agafay–Takerkoust luxury corridor: **Kasbah d'If** (traditional Berber kasbah architecture, desert-meets-Atlas setting, suites & spa), **Pure House On The Lake** (minimalist waterfront sanctuary on Lake Takerkoust), and **Pure FarmHouse** (olive-grove slow-living retreat nearby).
  - Ready-to-use **5-Night Split-Stay Itinerary:** Nights 1–3 at Pure House Marrakech (walkable souks, Bahia Palace, Majorelle, Jemaa el-Fna, Medina hammam) + Nights 4–5 (or a private-driver full-day excursion) in Agafay & Lake Takerkoust.
  - *Research required before publication:* Confirm exact private-driver transfer arrangement details with Sara/concierge and verify Kasbah d'If's current non-resident lunch/spa access policies.
- **Proposed Metadata & Outline:**
  - **Title (`absolute`):** `Agafay & Lake Takerkoust Luxury Guide (Featuring Kasbah d'If) \| Pure House`
  - **Meta:** `Plan a luxury Agafay Desert & Lake Takerkoust escape from Marrakech: featuring Kasbah d'If, lakeside stays, transfer logistics & the ideal Medina split-stay itinerary.`
  - **H1:** `Agafay Desert & Lake Lalla Takerkoust Luxury Guide: Featuring Kasbah d'If & Medina Split-Stay Tips`
  - **H2 Outline:** (1) Understanding the Geography: Medina vs. Agafay Desert vs. Lake Lalla Takerkoust, (2) Featured Retreats & Experiences Around Agafay & the Lake (Kasbah d'If, Pure House On The Lake, Pure FarmHouse), (3) Day Trip vs. Overnight Stay: How to Decide, (4) The Ideal 4–5 Night Split-Stay Itinerary (Medina Riad + Lake/Desert), (5) Getting There: Transfers from Marrakech Medina (16 Derb Abou El Fdail), (6) Seasonal Tips & FAQ.

---

#### Blueprint 4: Upgrade Existing Thin Route `/blog/best-riads-in-marrakech/` (+ Localize to FR & ES)
- **Affected Files:** `src/app/blog/best-riads-in-marrakech/page.jsx` & `components/*` (plus new `/fr/blog/meilleurs-riads-marrakech/` and `/es/blog/mejores-riads-marrakech/`).
- **Action:** Refactor onto the structured editorial blog layout (`WhereToStayBlogPost.jsx` style) with full `BlogPosting` + `BreadcrumbList` JSON-LD, expanding from ~250 words into an authoritative **"Medina Riad vs. Marrakech Resort Hotel"** pillar piece that acts as the parent hub linking directly into the Beldi Country Club, Fairmont Royal Palm, and Agafay/Kasbah d'If guides.

---

## Section 4: Internal Linking & Content Silo Plan

### 4.1 Target Hub-and-Spoke Silo Architecture

```mermaid
flowchart TD
    Home["Homepage (/ , /fr/ , /es/)"]
    NavFooter["Persistent Crawl-Safe Navbar & Expanded Footer"]

    subgraph CommercialSilo["Commercial Money Pages (Booking & Services)"]
        Adults["Adults-Only Experience (/adults-only/)"]
        Std["Standard Rooms (/standard/)"]
        Dlx["Deluxe Rooms (/deluxe/)"]
        Suites["Luxury Suites (/suites/)"]
        Photo["Photoshooting (/photoshooting/)"]
        Gallery["Photo Gallery (/gallery/ + /page/2..4/)"]
    end

    subgraph EditorialHub["Editorial Authority Hub (/blog/ , /fr/blog/ , /es/blog/)"]
        WhereStay["Pillar: Where to Stay in Marrakech Medina"]
        RiadVsHotel["Pillar: Medina Riad vs. Hotels (upgraded best-riads)"]
        NYE["Seasonal: New Year's Eve in Marrakech"]
        Beldi["Comparison: Pure House vs. Beldi Country Club"]
        Fairmont["Comparison: Fairmont Royal Palm Alternatives"]
        Agafay["Itinerary: Agafay & Lake Takerkoust (Kasbah d'If)"]
    end

    subgraph SisterGroup["Pure House Collection (Cross-Domain Contextual Links)"]
        Farm["Pure FarmHouse (purefarmhouse.com)"]
        Lake["Pure House On The Lake (purehouseonthelake.com)"]
    end

    Home --> NavFooter
    NavFooter --> CommercialSilo
    NavFooter --> EditorialHub

    WhereStay --> Std
    WhereStay --> Dlx
    WhereStay --> Suites
    WhereStay --> Adults

    RiadVsHotel --> Beldi
    RiadVsHotel --> Fairmont
    RiadVsHotel --> Agafay
    RiadVsHotel --> Adults

    Beldi --> Adults
    Beldi --> Suites
    Beldi --> Dlx
    Beldi --> RiadVsHotel
    Beldi --> Farm

    Fairmont --> Suites
    Fairmont --> Adults
    Fairmont --> WhereStay
    Fairmont --> Farm
    Fairmont --> Lake

    Agafay --> Home
    Agafay --> Dlx
    Agafay --> Suites
    Agafay --> WhereStay
    Agafay --> Lake

    NYE --> Suites
    NYE --> Dlx
    NYE --> Adults
```

### 4.2 Concrete Page-to-Page Internal Linking Matrix (With Exact Files & Natural Anchors)

| Source Page / File | Target Internal Destination | Exact Placement & Natural Anchor Text (EN; mirror natively in FR/ES) | SEO Purpose |
| --- | --- | --- | --- |
| **Homepage** (`src/components/Loader.jsx`, `About.jsx`, `Info.jsx`, `Attractions.jsx`) | `/adults-only/`, `/gallery/`, `/photoshooting/`, `/blog/`, `/blog/where-to-stay-in-marrakech-medina/` | Add contextual links in `Info.jsx` (`"discover our strictly adults-only philosophy"` -> `/adults-only/`), `Features.jsx` (`"explore our photo gallery"` -> `/gallery/`), and add a **"From Our Marrakech Journal"** 3-card preview strip before `Footer` linking to `/blog/` and top guides. | Eliminates orphan status of `/blog/`, `/adults-only/`, `/gallery/`, `/photoshooting/` from the highest-authority page. |
| **Global `Navbar.jsx` & `Footer.jsx`** (EN, FR, ES) | All core commercial routes + `/blog/` + top 3 guides | Unmount-safe `<Transition unmount={false}>` + visible desktop/footer columns using clean descriptive anchors (e.g., `"Adults-Only Riad"`, `"Luxury Suites"`, `"Marrakech Travel Guides"`). | Ensures every key route is <= 2 clicks from `/` in raw static HTML. |
| **`/blog/pure-house-marrakech-vs-beldi-country-club/`** | `/adults-only/`, `/suites/`, `/deluxe/`, `/gallery/`, `/blog/best-riads-in-marrakech/`, `https://purefarmhouse.com/` | Contextual links inside comparison rows & verdict: `"child-free Medina riad experience"` -> `/adults-only/`, `"spacious King Suites"` -> `/suites/`, `"compare riads vs. traditional Marrakech hotels"` -> `/blog/best-riads-in-marrakech/`, `"our countryside sister retreat, Pure FarmHouse"` -> `purefarmhouse.com`. | Channels high-intent Beldi comparers directly to commercial room pages & sister farmhouse. |
| **`/blog/fairmont-royal-palm-marrakech-alternatives/`** | `/suites/`, `/deluxe/`, `/adults-only/`, `/blog/where-to-stay-in-marrakech-medina/`, `https://purefarmhouse.com/`, `https://purehouseonthelake.com/` | Contextual links in the 3-alternative breakdown: `"premier honeymoon King Suites"` -> `/suites/`, `"adults-only tranquility in the Medina"` -> `/adults-only/`, `"how to choose the right Medina neighborhood"` -> `/blog/where-to-stay-in-marrakech-medina/`. | Converts luxury resort searchers seeking boutique value/walkability into direct room bookings. |
| **`/blog/agafay-lake-takerkoust-guide-kasbah-dif/`** | `/`, `/deluxe/`, `/suites/`, `/blog/where-to-stay-in-marrakech-medina/`, `https://purehouseonthelake.com/` | Contextual links in the 5-night split-stay section: `"base your first three nights at Pure House Marrakech"` -> `/`, `"retreat to our Deluxe Rooms after the desert"` -> `/deluxe/`, `"Pure House On The Lake on Lake Lalla Takerkoust"` -> `purehouseonthelake.com`. | Captures Agafay/Kasbah d'If trip planners for the Medina half of their itinerary + supports sister lake property. |
| **Room Pages (`/standard/`, `/deluxe/`, `/suites/` + FR/ES)** | Cross-link sibling room tiers + `/adults-only/` + `/gallery/` + `/blog/where-to-stay-in-marrakech-medina/` | Add a compact `"Compare Room Categories"` bar (Standard €230 / Deluxe €280 / Suites €330) below `Ameneties.jsx` linking to the other two tiers + `"Read our Medina Riad Guide"`. | Currently room pages are dead-ends (only linking out to HotelRunner); cross-linking improves crawl depth & upsell conversion. |
| **All Blog Posts** (`NewYearBlogPost.jsx`, `WhereToStayBlogPost.jsx`, new comparison template) | Locale-matched room routes + 2–3 `"Related Guides"` cards | Fix hardcoded `/suites`, `/deluxe`, `/standard` to locale-aware paths (`/fr/suites/`, `/es/estandar/`, etc.); add a Related Guides module at bottom of every article. | Prevents cross-locale link leakage and interconnects the entire editorial silo. |

### 4.3 Internal Link Hygiene Rules
- **Consistent trailing slashes:** Because `next.config.mjs` enforces `trailingSlash: true`, standardize all internal `<Link href="...">` strings to include trailing slashes (`/suites/`, `/fr/deluxe/`, `/es/estandar/`, `/blog/`) to prevent redirect hops or HTML/canonical mismatches.
- **No `rel="nofollow"` on internal links** and no artificial keyword-stuffed anchors; vary anchors naturally to match user expectations.

---

## Section 5: Schema.org JSON-LD & Core Web Vitals

### 5.1 Structured Data (JSON-LD) Audit & Remediation Plan

> **Critical Policy Note (May 2026 Update):** Google discontinued **FAQ rich results** on **May 7, 2026** (and removed FAQ rich-result documentation in June 2026). While visible FAQ accordions (`FaqSection.jsx`, `BlogIndexPage.jsx`, blog posts) remain valuable for travelers and AI/passage comprehension—and existing `FAQPage` JSON-LD is harmless as general Schema.org metadata—**do NOT expect or prioritize `FAQPage` schema for Google SERP rich results**. Focus structured-data effort on entity accuracy (`Hotel`, `HotelRoom`, `Organization`, `BlogPosting`/`Article`, `BreadcrumbList`, and `Restaurant`/dining if applicable).

| Priority | Route(s) & File Path | Confirmed JSON-LD Defect / Gap | Concrete Fix | Verification |
| --- | --- | --- | --- | --- |
| **P1** | `/adults-only/`, `/fr/adults-only/`, `/es/solo-adultos/`, `/blog/best-riads-in-marrakech/`<br>(`src/app/adults-only/components/Loader.jsx:18`, `src/app/fr/adults-only/components/Loader.jsx:18`, `src/app/es/solo-adultos/components/Loader.jsx:18`, `src/app/blog/best-riads-in-marrakech/components/Loader.jsx:18`) | **Invalid Schema.org `@type: "BoutiqueHotel"`** — `BoutiqueHotel` is not a valid Schema.org type and triggers schema validator errors. | Replace `"BoutiqueHotel"` with `"@id": "https://purehousemarrakech.com/#organization"` (referencing the unified `Organization` / `Hotel` `@graph` from `src/lib/jsonLd.js`) and sanitize via `safeJsonLdReplacer`. | Validate rendered HTML in Schema Markup Validator & Google Rich Results Test; confirm zero unknown-type errors. |
| **P1** | `/`, `/fr/`, `/es/`<br>(`src/lib/jsonLd.js:166–177`) | **Invalid single-item `BreadcrumbList`:** Homepage emits `BreadcrumbList` with only 1 `ListItem`. Google's Breadcrumb specification requires **at least 2 `ListItem`s**. | Remove `BreadcrumbList` from the homepage `@graph` (homepages do not need a 1-item breadcrumb trail), and ensure all subpages emit >= 2 ordered `ListItem`s. | Google Rich Results Test — Breadcrumbs report shows zero errors/warnings. |
| **P1** | All 6 New Year & Where to Stay Blog Posts<br>(`src/data/newYearBlogData.js:37,332,633`, `src/data/whereToStayMedinaBlogData.js:38,410,785`) | **Broken `BreadcrumbList` position 2 (`Blog`)** points to the article's own URL instead of `/blog/`, `/fr/blog/`, `/es/blog/`. | Update position 2 `url` to the respective locale blog hub URL (`/blog/`, `/fr/blog/`, `/es/blog/`) and omit `item` (or keep canonical URL) on the final `ListItem`. | Rich Results Test — Breadcrumbs shows `Home -> Blog -> Article` with valid hub URL. |
| **P1** | `/blog/best-riads-in-marrakech/` + future Comparison/Itinerary Posts<br>(`src/app/blog/best-riads-in-marrakech/components/Loader.jsx:10–27`, `src/lib/jsonLd.js`) | `best-riads-in-marrakech` uses `name` instead of `headline`, lacks `datePublished`, `dateModified`, `author`, `mainEntityOfPage`, and `BreadcrumbList`, and uses invalid `publisher.@type: "BoutiqueHotel"`. | Move into `src/lib/jsonLd.js` using a reusable `getArticleJsonLd(data, locale)` builder emitting `BlogPosting` (`headline`, `description`, `image` as `ImageObject`/absolute URL, `datePublished`, `dateModified`, `author` as `Person` Sara or `Organization`, `publisher` `@id`, `mainEntityOfPage`, `inLanguage`) + `BreadcrumbList` + `Hotel` `@id` reference. | Rich Results Test & Schema Markup Validator on `/blog/best-riads-in-marrakech/` and all new competitor guides. |
| **P2** | `/standard/`, `/deluxe/`, `/suites/` (+ FR/ES)<br>(`src/app/*/page.jsx`, `src/app/fr/*/page.jsx`, `src/app/es/*/page.jsx`) | 1. EN/FR `HotelRoom` schemas lack `containedInPlace` linking to `https://purehousemarrakech.com/#hotel`.<br>2. `deluxe/page.jsx:90` & `fr/deluxe/page.jsx:95` set `typeOfBed: "deluxe"` (invalid bed type; should be `"King"`).<br>3. `es/estandar/page.jsx:103` says `"King Size"` while EN/FR say `"Queen"` (verify actual bed!).<br>4. `es/suites/page.jsx:106` uses invalid `inLanguage` on `HotelRoom` and mismatched `@id: ".../es/#hotel"`.<br>5. None include `offers` (`Offer` with `priceCurrency: "EUR"`, `price: "230"/"280"/"330"` matching visible `RoomBookingCTA` "From €X/night") or `BreadcrumbList`. | Create `getRoomJsonLd({ locale, room })` in `src/lib/jsonLd.js` emitting a unified `@graph` with `HotelRoom`, `containedInPlace: { "@id": "https://purehousemarrakech.com/#hotel" }`, verified `BedDetails`, `occupancy`, `amenityFeature`, `offers` (only if rates are confirmed current), `BreadcrumbList`, and `safeJsonLdReplacer`. | Schema Markup Validator — zero property errors; visible price matches `offers` exactly. |
| **P2** | `/`, `/fr/`, `/es/` (`Hotel` & Dining)<br>(`src/lib/jsonLd.js:48,74–163`) | 1. `sameAs` & `hasMap` use `maps.app.goo.gl/KKjtKS4jqiuKYuzm9` while `LocationGuide.jsx:50` uses a **different** shortener `maps.app.goo.gl/8tuwf921xh2fhjGe8` (reconcile to the single canonical Google Maps Place URL!).<br>2. **Restaurant / Dining schema check:** `Features.jsx` highlights Moroccan & Mediterranean courtyard breakfast and rooftop candlelit dinners, and `Hotel` currently lists `Bar` and `Vegetarian breakfast` in `amenityFeature`, with no `FoodEstablishment` / `Restaurant` entity. **Guardrail:** Only add a nested `Restaurant` (`containsPlace` / `department`) if the riad operates a real public or bookable on-site restaurant with confirmed hours/menu—do NOT invent public dining hours if dining is guest-only private chef/breakfast service (in that case, keep `amenityFeature` + `servesCuisine` accurate without faking a public `Restaurant` listing).<br>3. `aggregateRating` (`4.9` / `173` reviews on `jsonLd.js:153–159`) is hardcoded and does not match a visible rating count on the page (`GoogleReviews.jsx` displays 5 stars and 10 excerpts without showing `"4.9 / 5 based on 173 reviews"`). | 1. Replace shortened `goo.gl` links with the single verified full Google Maps Business URL in both `jsonLd.js` and `LocationGuide.jsx`.<br>2. Confirm with management whether dining is guests-only or open to non-residents before adding `@type: "Restaurant"`.<br>3. Display the verified review summary (`4.9 / 5` + actual count & source) visibly in `GoogleReviews.jsx` and keep `aggregateRating` updated, or remove stale hardcoded `reviewCount` if unmaintained. | Rich Results Test + manual visible-content parity check. |
| **P2** | `/gallery/`, `/fr/gallery/`, `/es/galería/`, `/photoshooting/` (+ FR/ES)<br>(`Container.jsx:17`, `Shooting.jsx:20`) | `ImageGallery` schema outputs **relative** image paths (`/images/...`) instead of absolute `https://purehousemarrakech.com/images/...`, omits `BreadcrumbList`, and `gallery/page/[pageNumber]` omits `ImageGallery` JSON-LD entirely. Also `Shooting.jsx` embeds 2 `.mp4` videos without `VideoObject` metadata (if video search discovery is desired, `VideoObject` requires stable accessible `contentUrl`, `thumbnailUrl`, `name`, `description`, `uploadDate`). | Prefix all `ImageGallery` `image` URLs with `https://purehousemarrakech.com`, add `BreadcrumbList` (`Home -> Gallery` / `Home -> Photoshooting`), and sanitize via `safeJsonLdReplacer`. Optionally add `VideoObject` on photoshooting videos once poster thumbnails and upload dates are supplied. | Schema Markup Validator — confirm all `image` values are valid absolute HTTPS URLs. |
| **P3** | `/blog/`, `/fr/blog/`, `/es/blog/`<br>(`src/lib/jsonLd.js:491–512`) | `getBlogIndexJsonLd` emits `BlogPosting` for `/blog/best-riads-in-marrakech/` with `inLanguage: "fr"` and `"es"` on `/fr/blog/` and `/es/blog/` even though the destination page is English. | Align `blogIndexData.js` articles so each locale hub lists only valid localized URLs (or accurately declares `inLanguage: "en"` if linking to an English post). | Schema Markup Validator on `/fr/blog/` and `/es/blog/`. |

---

### 5.2 Core Web Vitals & Performance Bottlenecks (Code-Evidenced Risks)

> **Measurement Guardrail:** Field Core Web Vitals (CrUX 75th percentile mobile & desktop for **LCP <= 2.5s**, **INP <= 200ms**, **CLS <= 0.1**) and lab traces (Lighthouse / Chrome DevTools) are **NOT measured** in this code-only audit and are marked **Untested**. Every item below is a confirmed code-level bottleneck that directly threatens LCP, INP, or CLS and must be validated with real browser traces before and after fixes.

| Priority | CWV Metric Threatened | Exact File Path & Line(s) | Confirmed Code Bottleneck | Concrete Implementation Fix | Verification |
| --- | --- | --- | --- | --- | --- |
| **P1** | **LCP & Bandwidth** | `src/components/Hero.jsx` (lines 51–104), `src/app/fr/components/Hero.jsx` (lines 51–104), `src/app/es/components/Hero.jsx` (lines 51–104) | **Double LCP image preloading + eager mount of all 9 slides:** Both `heroDesktop` (4 images inside `hidden lg:block`) AND `heroMobile` (5 images inside `block lg:hidden`) render simultaneously in the DOM, and **BOTH set `priority={index === 0}`**. Every mobile visitor preloads a full-size desktop hero image (`luxury-riad-marrakech.webp`) AND the mobile hero image (`riad-marrakech-with-private-chef.webp`), splitting early LCP bandwidth. | Use a responsive `<picture>` element (`<source media="(min-width: 1024px)" srcSet="...">` + `<img fetchPriority="high">`) for slide 0 so each viewport downloads **only one** LCP image, and lazy-mount slides `1..N` after hydration/first paint. | Chrome DevTools Network tab (Mobile 4G throttling): confirm only 1 hero image downloads on initial paint and LCP candidate has `fetchpriority="high"`. |
| **P1** | **LCP, UX & Mobile Intrusive Interstitial** | `src/components/Hero.jsx` (lines 27–29, 45–48), `src/app/fr/components/Hero.jsx` (lines 27–29), `src/app/es/components/Hero.jsx` (lines 27–29), `src/components/BookDirect.jsx` (line 52) | **2-second auto-popup modal (`setTimeout(..., 2000)`)** fires immediately on landing over the hero, bundling `swiper` + 6 popup images (with `priority={index === 0}` inside `BookDirect.jsx:52`!) right during initial page engagement. Intrusive dialogs degrade page experience on mobile and compete with primary content. | Remove the 2-second auto-trigger; trigger `BookDirect` only on explicit user click (e.g., `"Why Book Direct?"` badge/button) or after meaningful scroll/exit intent with session persistence (`sessionStorage`) so returning visitors aren't blocked. Dynamically import `BookDirect` (`next/dynamic`) so `swiper` isn't loaded on initial hero paint. | Mobile Lighthouse / Chrome trace: zero modal covering viewport during initial load; smaller initial JS bundle. |
| **P1** | **LCP & CLS** | `src/components/HotelRunnerSearch.jsx` (lines 8–24), `src/app/fr/components/HotelRunnerSearch.jsx` | **Two external CloudFront `<link rel="stylesheet">` tags rendered directly inside `<body>`** (`shared.booknow.css`, `search_widget.css`) block/delay rendering, and `<div id="hr_search_widget" />` has **no reserved `min-height`** before `search_widget.js` injects the booking bar (layout shift risk). | Reserve explicit container dimensions (`min-h-[72px] lg:min-h-[84px]`) around `#hr_search_widget`, add `<link rel="preconnect" href="https://d2uyahi4tkntqv.cloudfront.net">` and `pure-house-marrakech.hotelrunner.com`, and verify whether CSS can be loaded non-blocking or self-hosted/scoped. | Chrome DevTools Performance trace: verify CLS = `0` when widget initializes and no render-blocking body stylesheets. |
| **P1** | **LCP (Site-Wide Image Weight)** | `next.config.mjs` (lines 3–6) | `output: "export"` forces `images: { unoptimized: true }`. Consequently, `<Image sizes="...">` and `quality={75}` are **ignored**—every mobile and desktop device downloads the exact full-resolution `.webp` asset. | Pre-generate responsive image widths (e.g., `640w`, `1024w`, `1600w`) at build time (via `sharp` / `next-image-export-optimizer` or CDN image transforms like Cloudflare Images) and verify all local `/images/*.webp` files are compressed (<150–250 KB for heroes, <80 KB for thumbnails). *Note: `/public/images/` is not tracked in this repo—verify asset sizes directly on the production host/CDN.* | Check transfer sizes in DevTools Network tab on mobile (390px) vs. desktop (1440px). |
| **P2** | **LCP & CLS** | `src/app/gallery/components/Gallery.jsx` (lines 44–55), `src/app/fr/gallery/components/Gallery.jsx`, `src/app/es/galería/components/Gallery.jsx` | Above-the-fold gallery images (`isPriority = currentPage === 1 && index < 4`) are wrapped in Framer Motion `<motion.figure initial={{ opacity: 0, y: 35 }}>`, keeping them **invisible (`opacity: 0`)** in SSR HTML until JS hydrates and IntersectionObserver triggers—directly delaying LCP on `/gallery/`. Also note the copy-paste leak `"Le Salama Marrakech"` on line 31 of all 3 Gallery components. | Render the first 4 images (`index < 4`) as plain `<figure>` elements with `opacity: 1` (no `initial={{ opacity: 0 }}`), apply scroll reveal only to `index >= 4`, and replace `"Le Salama Marrakech"` with `"Pure House Marrakech"`. | Chrome trace on `/gallery/`: first-row images paint immediately on first render without waiting for Framer Motion hydration. |
| **P2** | **LCP & Bandwidth** | `src/app/photoshooting/components/Shooting.jsx` (lines 40–66), `fr/photoshooting`, `es/sesiones-fotograficas`; `src/app/adults-only/components/Hero.jsx` (lines 10–25); `src/app/blog/best-riads-in-marrakech/components/Hero.jsx` (lines 10–25) | 1. `Shooting.jsx` auto-plays **two MP4 videos simultaneously** on load without `poster` or `preload="none"`, and passes conflicting `priority={index < 4}` + `loading="eager"`.<br>2. `adults-only` & `best-riads` Hero images omit `priority` and render both desktop & mobile 1500x1500 images in the DOM. | 1. Add `preload="metadata"` + WebP `poster` thumbnails and IntersectionObserver play/pause on `<video>` elements; limit `priority` to first 1–2 above-the-fold images and remove redundant `loading` prop.<br>2. Switch `adults-only` & `best-riads` heroes to `<picture>` with `fetchPriority="high"`. | DevTools Network & Performance trace on `/photoshooting/` and `/adults-only/`. |
| **P2** | **CLS & Render-Blocking CSS / INP** | `src/app/globals.css` (lines 5–46), `src/app/layout.js` (line 64), `src/components/GoogleReviews.jsx` (lines 6–8, 195–211) | 1. `@import "swiper/css"` and `@import "swiper/css/navigation"` are imported **globally** in `globals.css` on every page (even pages without sliders) AND duplicated in `GoogleReviews.jsx`.<br>2. Five local font files (`NotoSerif` x4 weights + `Winthorpe`) use raw `@font-face` in CSS instead of `next/font/local` (missing automatic `size-adjust` fallback font metric adjustment to minimize CLS on font swap).<br>3. `<GoogleAnalytics gaId="G-THT4VYHKCK" />` is placed **outside `<body>`** (`layout.js:64`), which is invalid HTML.<br>4. `BlogIndexPage.jsx`, `NewYearBlogPost.jsx`, `WhereToStayBlogPost.jsx` are marked `"use client"` at the top page-wrapper level, shipping entire static article bodies and `react-icons` in the client JS bundle (elevating hydration & INP overhead). | 1. Remove global Swiper CSS imports from `globals.css`; load Swiper CSS only inside dynamically imported client carousel components.<br>2. Migrate local `.woff2` fonts to `next/font/local` in `src/app/layout.js` with `display: "swap"` and `adjustFontFallback: "Times New Roman"`.<br>3. Move `<GoogleAnalytics />` inside `<body>`.<br>4. Keep blog post wrappers as Server Components and isolate only interactive islands (TOC toggle, FAQ accordion, search/filter bar) into small `"use client"` leaf components. | Check Next.js build output First Load JS size per route; run Lighthouse/Chrome DevTools INP interaction trace and CLS check; validate HTML via W3C validator. |

---

## Execution Sequence & Measurement Plan

### Recommended Implementation Phases (Once Approved)
1. **Phase 1 — Immediate Technical Blockers (Days 1–3, P0/P1):**
   - Fix `src/app/layout.js` canonical leak + add `generateMetadata` on all 9 paginated gallery routes + clean `/booking/` canonicals + move `<GoogleAnalytics>` inside `<body>`.
   - Fix `/es/galería/` vs `/es/galeria/` canonical, hreflang, and Spanish Navbar `"Gleria"` 404 link.
   - Make `Navbar` crawlable in initial DOM (`unmount={false}` + semantic `<button>`), add `/blog/` links, and expand `Footer` with crawlable site navigation across EN/FR/ES.
   - Standardize hreflang (`en`/`fr`/`es`/`x-default`) across all routes, fix `BlogIndexPage` / `NewYearBlogPost` / `WhereToStayBlogPost` locale navbar/footer & room link bugs, and fix broken `"Blog"` breadcrumbs.
   - Clean `generate-image-sitemap.js` (remove deprecated tags & 404 `license.html`) and sync `sitemap.xml`.
2. **Phase 2 — On-Page Quick Wins, Schema & CWV Fixes (Days 4–7, P1/P2):**
   - Convert `<h3>` -> `<h1>` on all 6 EN/ES room `Intro.jsx` components; deploy revised single-pipe titles, meta descriptions, and H1s (after reviewing exported GSC Queries/Pages CSVs).
   - Fix all JSON-LD errors (`BoutiqueHotel` -> `Organization`/`Hotel` `@id`, remove 1-item homepage `BreadcrumbList`, unify `HotelRoom` + `offers`, fix relative `ImageGallery` URLs, reconcile Google Maps URL).
   - Fix CWV bottlenecks (single-image `<picture>` Hero LCP, remove 2s auto-popup modal, reserve `#hr_search_widget` height, remove `opacity: 0` on first-row gallery images, migrate fonts to `next/font/local`, remove `"Le Salama Marrakech"` leak).
3. **Phase 3 — Competitor & Itinerary Content Silo Launch (Weeks 2–4, P1):**
   - Gather verified facts from management (day-pass policies, airport transfer fees, NYE offer details, exact bed sizes, verified competitor day-pass details).
   - Upgrade `/blog/best-riads-in-marrakech/` (+ FR/ES translations).
   - Publish & interlink the 3 multilingual competitor/itinerary hubs (`Beldi Country Club`, `Fairmont Royal Palm`, `Agafay & Lake Takerkoust / Kasbah d'If`) across EN, FR, and ES, adding them to `sitemap.xml` and the homepage Journal strip.

### Monitoring & Before/After Acceptance Criteria
- **Immediate Technical Verification (Deployment Day):**
  - `npm run build` succeeds cleanly with zero static export warnings.
  - Live `GET` check on sampled EN/FR/ES home, room, gallery (`page/1`, `page/2`), blog, and booking URLs confirms `200 OK`, accurate self-canonicals, symmetric `hreflang`, crawlable nav/footer links in raw HTML, and zero 404s.
  - Google Rich Results Test & Schema Markup Validator pass on home, rooms, gallery, and blog templates.
  - Chrome DevTools mobile/desktop trace confirms single LCP hero fetch, `CLS <= 0.1`, and no auto-interstitial on load.
- **Organic Measurement Windows (Post-Deployment):**
  - **Baseline to capture now:** Export current 28-day and 90-day GSC Queries, Pages, Countries, Devices, and Page Indexing snapshots (and record exact deployment date).
  - **2–4 weeks post-deployment:** Verify GSC Page Indexing recognizes self-canonicalized gallery pages, drops any `/es/galeria/` 404 errors, and indexes new competitor/itinerary routes via URL Inspection.
  - **4–12 weeks post-deployment:** Compare segmented non-branded CTR and clicks on updated room/blog pages and track impressions/clicks for `Beldi Country Club`, `Fairmont Royal Palm`, and `Kasbah d'If` query clusters alongside direct HotelRunner booking referrals in GA4 (`G-THT4VYHKCK`).
  - **Field CWV (CrUX):** Re-evaluate 28-day rolling mobile/desktop CrUX scores in GSC Core Web Vitals report 28+ days after deploying Phase 2 performance fixes.
