# JaneMED Surgical India — website

Live site: https://www.janemedsurgical.com (Vercel, auto-deploys from `main` of vishal98341/janemedsurgery).
Client: JaneMED Surgical India, Navi Mumbai medical-travel facilitator (gender-affirming, plastic, cosmetic, dental, laser eye) — **exclusively for international patients**. Agency: Wolfixx (Vishal).

## Working with Vishal
- Vishal is a UI/UX designer, not a developer. Explain technical steps plainly, step by step.
- Pushing to `main` publishes to the live site within ~1 minute. Build and check locally before pushing.

## How the site is built
- Static site generator in plain Node: `npm install`, then `npm run build` → writes `dist/` (`npm run preview` to view locally).
- `build.mjs` loads `src/core.js` in `node:vm` (with `__DATA` injected), renders every route to `dist/<path>/index.html`, and writes `assets/site.css`, `assets/app.js`, `assets/data.js`, `sitemap.xml`, `robots.txt`, `blog/feed.xml`, `404.html`, `admin/index.html`.
- `src/core.js` — all page data and template functions (`P.<key>`), `PATHS` (page key → real URL), `fixLinks()` (rewrites `href="#key"` to real paths), nav/menus/footer.
- `src/runtime.js` — browser behaviour: menus, drawer, gallery/results filters, lightbox, consult form (posts to `/api/enquiry/`, `?estimate=1`), start-up pop-up, chat assistant, and redirect of old `/#key` links to real URLs.
- `src/layout.html` shell; `src/style.css`, `src/blog.css` styles.
- `content/blog/*.md` — blog posts (front matter: title, description, keyword, date, category, cover, cover_alt, procedure, author, reviewer, draft).
- `content/*.json` — gallery, surgeons, testimonials, founder (edited by the client via the CMS).
- `content/seo.json` — client-written Google title + description per page (CMS: "Google: titles & settings"); empty = automatic text from `meta()`. After adding a new page run `SEO_INIT=1 npm run build` to append it, and commit the file.
- Blog front matter also takes optional `seo_title` (Google title; else `Title | JaneMED…`), `url` (custom slug; the old file-name address gets a forwarding page) and `tags` (shown at the end of the post, added to JSON-LD keywords).
- `content/categories.json` — blog categories the client manages (CMS: "Blog setup → Blog categories"); the post's Category field is a relation to it.
- `src/admin-preview.js` — inlined into `/admin`: live Google preview + Yoast-style SEO/readability checklist for blog posts, and Google previews for "Page titles & descriptions".
- `content/settings.json` — Search Console / Bing verification codes pasted by the client (a Vercel env var overrides).
- `public/` — copied as-is (images in `public/assets/`, WebP preferred; uploads in `public/assets/uploads/`).
- `api/auth.js`, `api/callback.js` — GitHub OAuth for the Decap CMS editor at `/admin`.
- `api/enquiry.js` — emails the consultation form to info@janemedsurgical.com over SMTP.
- `vercel.json` — build settings, `trailingSlash: true`, redirects from old `.php` pages.

## Rules
- URLs must stay clean (no `#` routing). New pages: add a template in `P`, a path in `PATHS`, a title in `TITLES`; link internally with `href="#key"` and let `fixLinks` convert.
- Every page needs a unique title (≤ 62 chars) and description; keep JSON-LD, canonical and sitemap working.
- Design: white background, teal `#2F6F6A` / deep `#1D4A46`, clay accent `#C8775A`; fonts Newsreader, Figtree, IBM Plex Mono; arch-shaped image motif; mobile-first (breakpoints 640 / 768 / 1220).
- Hospitals: JaneMED is only *affiliated* with hospitals, and works with its own surgeons — keep that wording.
- Don't add patient names, surgeon names or countries that the client hasn't supplied.

## Env vars (Vercel)
`OAUTH_GITHUB_CLIENT_ID`, `OAUTH_GITHUB_CLIENT_SECRET` (CMS login), `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, optional `SMTP_PORT` / `ENQUIRY_TO` (consultation form email; the form cannot send without them), `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`, `VERCEL_ANALYTICS=1`, `GA_MEASUREMENT_ID` (Google Analytics 4, defaults to `G-G3KESCKB4J` in build.mjs; WhatsApp/email/phone taps sent as `generate_lead`), `CLARITY_ID` (Microsoft Clarity, defaults to `1008bwhqsxf`; told the visitor's cookie choice via `consentv2`), optional `SITE_URL`, `CMS_REPO`, `CMS_BRANCH`.
