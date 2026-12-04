# JaneMED Surgical India website

Every page is a real HTML page with its own address, title, description and Google structured data. Blog posts and other content are edited at **/admin**, and Vercel rebuilds the site about a minute after each change.

## What's in this folder

| Folder / file | What it is |
|---|---|
| `content/blog/` | Blog posts (one `.md` file per post). Edited at /admin. |
| `content/gallery.json`, `surgeons.json`, `testimonials.json`, `founder.json` | Gallery, surgeons, testimonials and founder section. Edited at /admin. |
| `public/assets/` | Images. Photos uploaded in /admin go to `public/assets/uploads/`. |
| `src/core.js` | Page templates and fixed site text (procedures, countries, FAQ, menus). |
| `src/runtime.js` | Browser behaviour: menus, chat assistant, pop-up, filters, form. |
| `src/style.css`, `src/blog.css` | Design. |
| `src/layout.html` | Header, footer and chat shell shared by every page. |
| `build.mjs` | Builds `dist/`: all pages, sitemap.xml, robots.txt, blog feed, /admin editor. |
| `api/auth.js`, `api/callback.js` | GitHub login for the /admin editor. |
| `vercel.json` | Build settings and redirects from the old website's addresses. |

## Settings (Vercel → Project → Settings → Environment Variables)

| Name | Required | Value |
|---|---|---|
| `OAUTH_GITHUB_CLIENT_ID` | For /admin login | From the GitHub OAuth App |
| `OAUTH_GITHUB_CLIENT_SECRET` | For /admin login | From the GitHub OAuth App |
| `SITE_URL` | No (default `https://www.janemedsurgical.com`) | The live address, without a slash at the end |
| `GOOGLE_SITE_VERIFICATION` | No | The `content` value from Google Search Console's "HTML tag" method |
| `BING_SITE_VERIFICATION` | No | The `content` value from Bing Webmaster Tools' meta tag |
| `VERCEL_ANALYTICS` | No | `1` after turning on Web Analytics in the Vercel project |
| `CMS_REPO` | No (detected on Vercel) | `owner/repository` |

Redeploy after changing a setting (Vercel → Deployments → ⋯ → Redeploy).

## Working on it locally

```
npm install
npm run build      # creates dist/
npm run preview    # builds and serves dist/ at http://localhost:3000
```

The old one-page site's `#links` (for example `/#vaginoplasty`) redirect to the new page addresses automatically.
