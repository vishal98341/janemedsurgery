/* JaneMED website build.
   Turns src/ (design + templates) and content/ (blog, gallery, surgeons, testimonials, founder)
   into a folder of real pages in dist/, with SEO tags, a sitemap, a blog feed and the /admin editor.
   Vercel runs this automatically on every change: `npm run build`. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import * as yaml from "js-yaml";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, "dist");
const env = process.env;

/* ---------- Settings (set in Vercel → Settings → Environment Variables; none are required) ---------- */
const SITE = (env.SITE_URL || "https://www.janemedsurgical.com").replace(/\/$/, "");
/* Search Console / Bing codes: the client pastes them in /admin → Website settings (content/settings.json); a Vercel env var wins if set.
   Accepts just the code or the whole <meta ...> tag. */
const SETTINGS = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, "content/settings.json"), "utf8")); } catch { return {}; } })();
const verifyCode = v => { v = String(v || "").trim(); const m = v.match(/content=["']([^"']+)["']/); return (m ? m[1] : v).replace(/[^\w\-]/g, ""); };
const GOOGLE_VERIFY = verifyCode(env.GOOGLE_SITE_VERIFICATION || SETTINGS.google_verification);
const BING_VERIFY = verifyCode(env.BING_SITE_VERIFICATION || SETTINGS.bing_verification);
const VERCEL_ANALYTICS = env.VERCEL_ANALYTICS === "1";            // turn on after enabling Web Analytics in Vercel
const CLARITY_ID = /^[a-z0-9]+$/i.test(env.CLARITY_ID || "") ? env.CLARITY_ID : "1008bwhqsxf"; // Microsoft Clarity project ID
const GA_ID = /^G-[A-Z0-9]+$/i.test(env.GA_MEASUREMENT_ID || "") ? env.GA_MEASUREMENT_ID.toUpperCase() : "G-G3KESCKB4J"; // Google Analytics 4 "Measurement ID" (G-XXXXXXX)
const CMS_REPO = env.CMS_REPO || (env.VERCEL_GIT_REPO_OWNER && env.VERCEL_GIT_REPO_SLUG ? `${env.VERCEL_GIT_REPO_OWNER}/${env.VERCEL_GIT_REPO_SLUG}` : "vishal98341/janemedsurgery");
const CMS_BRANCH = env.CMS_BRANCH || "main";
const DECAP_VERSION = "3.20.0";

/* ---------- Helpers ---------- */
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const readJSON = f => JSON.parse(read(f));
const write = (rel, content) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, content); };
const copyDir = (from, to) => { if (!fs.existsSync(from)) return; for (const e of fs.readdirSync(from, { withFileTypes: true })) { const a = path.join(from, e.name), b = path.join(to, e.name); if (e.isDirectory()) { fs.mkdirSync(b, { recursive: true }); copyDir(a, b); } else fs.copyFileSync(a, b); } };
const escHTML = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const strip = s => String(s ?? "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/&[a-z]+;/g, "").replace(/\s+/g, " ").trim();
const clip = (s, n = 158) => { s = strip(s); if (s.length <= n) return s; const cut = s.slice(0, n - 1); return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…"; };
const day = v => v instanceof Date ? v.toISOString().slice(0, 10) : v ? String(v).slice(0, 10) : "";
const abs = u => !u ? "" : /^https?:/.test(u) ? u : SITE + (u.startsWith("/") ? u : "/" + u);
const hash = s => crypto.createHash("md5").update(s).digest("hex").slice(0, 8);
const today = new Date().toISOString().slice(0, 10);

/* ---------- Content ---------- */
const surgeons = readJSON("content/surgeons.json").surgeons.map(s => ({ name: s.name || "", role: s.role || "", degrees: s.degrees || "", exp: s.experience || "", photo: s.photo || "" }));
const testimonials = readJSON("content/testimonials.json").testimonials.map(t => ({ n: t.name || "", c: t.country || "", img: t.photo || "", q: t.quote || "" }));
const gallery = readJSON("content/gallery.json").photos.filter(g => g.image);
const founder = readJSON("content/founder.json");

const blogDir = path.join(ROOT, "content/blog");
const slugify = s => String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const toList = v => (Array.isArray(v) ? v : String(v || "").split(",")).map(x => String(x || "").trim()).filter(Boolean);
const posts = fs.readdirSync(blogDir).filter(f => f.endsWith(".md")).map(f => {
  const raw = fs.readFileSync(path.join(blogDir, f), "utf8");
  const m = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/);
  if (!m) { console.warn("Skipping (no front matter):", f); return null; }
  const fm = yaml.load(m[1]) || {}, body = m[2] || "";
  if (fm.draft) return null;
  let html = marked.parse(body);
  html = html
    .replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>")
    .replace(/<img /g, '<img loading="lazy" ')
    .replace(/<a href="(https?:\/\/[^"]+)"/g, (a, u) => u.startsWith(SITE) ? a : `<a href="${u}" target="_blank" rel="noopener"`);
  const words = strip(html).split(" ").length;
  return {
    file: f.replace(/\.md$/, ""), slug: slugify(fm.url) || f.replace(/\.md$/, ""),
    title: String(fm.title || f), seo_title: String(fm.seo_title || "").trim(), description: String(fm.description || ""), tags: [...new Set(toList(fm.tags))],
    date: day(fm.date) || today, updated: day(fm.updated), cover: fm.cover || "", cover_alt: fm.cover_alt || "",
    category: fm.category || "Guides", author: fm.author || "JaneMED Team", reviewer: fm.reviewer || "",
    keyword: fm.keyword || "", procedure: fm.procedure || "", html, readMin: Math.max(1, Math.round(words / 220))
  };
}).filter(Boolean).sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
/* Two posts can't share an address: the second one keeps its file name. */
{ const used = new Set(); for (const p of posts) { if (used.has(p.slug)) { console.warn(`! Page address "${p.slug}" is used twice; ${p.file} keeps /blog/${p.file}/`); p.slug = p.file; } used.add(p.slug); } }

const webp = fs.readdirSync(path.join(ROOT, "public/assets")).filter(f => f.endsWith(".webp"));
const guideSlugs = [["guide-ffs", "ffs-procedures-explained-recovery-timeline"], ["guide-vaginoplasty", "vaginoplasty-techniques-compared"], ["guide-travel", "travelling-to-india-for-plastic-surgery"], ["guide-mumbai", "surgical-stay-in-mumbai-what-to-expect"], ["guide-consultations", "how-international-consultations-work"]];
guideSlugs.forEach(g => { const p = posts.find(x => x.file === g[1]); if (p) g[1] = p.slug; });
const DATA = { site: SITE, webp, surgeons, testimonials, founder, gallery, posts, guideSlugs };

/* ---------- Load the templates ---------- */
const coreSrc = read("src/core.js");
const ctx = vm.createContext({ __DATA: DATA, console, URLSearchParams });
const C = vm.runInContext(coreSrc + "\n;({P,PATHS,TITLES,fixLinks,allPages,CATS,PROCS,CAT_ORDER,COUNTRIES,FAQ,PROC_ALIAS,navHTML,megasHTML,drawerHTML,footerHTML,socialIcons,SOCIALS,GAL_CATS,FLAGS})", ctx, { filename: "core.js" });

/* ---------- Clean output, copy static files ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
copyDir(path.join(ROOT, "public"), OUT);

/* CSS + JS bundles (with version for caching) */
const css = ":root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}\n" + read("src/style.css") + "\n" + read("src/blog.css");
const browserData = { ...DATA, gallery: [], posts: posts.map(({ html, ...p }) => p) };
const dataJS = "window.__DATA=" + JSON.stringify(browserData).replace(/</g, "\\u003c") + ";";
const appJS = coreSrc + "\n" + read("src/runtime.js");
write("assets/site.css", css); write("assets/data.js", dataJS); write("assets/app.js", appJS);
const V = hash(css + dataJS + appJS);

/* ---------- Structured data (helps Google understand the business) ---------- */
const ORG = {
  "@type": "MedicalBusiness", "@id": SITE + "/#org", name: "JaneMED Surgical India", url: SITE + "/",
  logo: SITE + "/assets/logo.png", image: SITE + "/assets/og-default.jpg",
  description: "Medical travel facilitator in Navi Mumbai for gender-affirming, plastic, cosmetic and dental treatment, exclusively for international patients.",
  telephone: "+91 79001 70669", email: "info@janemedsurgical.com",
  address: { "@type": "PostalAddress", streetAddress: "E-109, APMC Market Yard, Vashi", addressLocality: "Navi Mumbai", postalCode: "400705", addressRegion: "Maharashtra", addressCountry: "IN" },
  sameAs: C.SOCIALS.map(s => s.url), areaServed: "Worldwide"
};
const crumbsLD = main => {
  const nav = (main.match(/<nav class="crumbs"[^>]*>([\s\S]*?)<\/nav>/) || [])[1]; if (!nav) return null;
  const items = []; nav.replace(/<a href="([^"]+)">([\s\S]*?)<\/a>|<span>((?!\/<)[\s\S]*?)<\/span>/g, (m, href, t, last) => { if (href) items.push([strip(t), abs(href)]); else if (last && strip(last) !== "/") items.push([strip(last), null]); return m; });
  return { "@type": "BreadcrumbList", itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, ...(item ? { item } : {}) })) };
};

/* ---------- Page titles and descriptions for Google ---------- */
const DESC = {
  legal: "Legal information for the JaneMED Surgical India website: privacy policy, terms of use and medical disclaimer.",
  testimonials: "What international patients say about their surgery and care with JaneMED Surgical India in Mumbai.",
  costs: "What shapes the cost of surgery in India, how your individual estimate works, and how to save 5% by booking 4 months ahead."
};
const brand = t => (t + " | JaneMED Surgical India").length <= 62 ? `${t} | JaneMED Surgical India` : (t + " | JaneMED Surgical").length <= 62 ? `${t} | JaneMED Surgical` : (t + " | JaneMED").length <= 66 ? `${t} | JaneMED` : t;
function meta(pg, main) {
  const k = pg.key;
  let title, desc, image, type = "website", ld = [];
  const lede = (main.match(/<p class="lede">([\s\S]*?)<\/p>/) || [])[1];
  const heroImg = (main.match(/<div class="ph-img"><img src="([^"]+)"/) || [])[1];
  if (k === "home") { title = "Surgery in India for International Patients | JaneMED Surgical"; desc = "Gender-affirming, facial, breast, body, hair and dental treatment in Mumbai, exclusively for international patients. No waiting lists. Book a free virtual consultation."; image = "/assets/og-default.jpg"; }
  else if (C.CATS[k]) { title = brand(`${C.CATS[k].long} in India`); desc = `${C.CATS[k].long} in Mumbai for international patients. ${C.CATS[k].blurb} Experienced surgeons, coordinated travel and a free virtual consultation.`; }
  else if (C.PROCS[k]) { const p = C.PROCS[k]; title = brand(`${p.name} in India`); desc = `${p.name} in Mumbai, India. ${p.short} Who it suits, how it works, recovery and risks, with a free virtual consultation.`;
    ld.push({ "@type": "MedicalProcedure", name: p.name, description: strip(p.how), url: SITE + pg.path, procedureType: "https://schema.org/SurgicalProcedure" }); }
  else if (k === "post") { const p = pg.post; title = p.seo_title || brand(p.title); desc = p.description; image = p.cover; type = "article";
    ld.push({ "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.updated || p.date, image: p.cover ? abs(p.cover) : SITE + "/assets/og-default.jpg", author: { "@type": "Organization", name: p.author || "JaneMED Team" }, ...(p.reviewer ? { reviewedBy: { "@type": "Person", name: p.reviewer } } : {}), publisher: { "@id": SITE + "/#org" }, mainEntityOfPage: SITE + pg.path, ...(p.keyword || p.tags.length ? { keywords: [p.keyword, ...p.tags].filter(Boolean).join(", ") } : {}) }); }
  else if (k === "blog") { title = "Blog: Guides for International Patients | JaneMED"; desc = "Practical guides on gender-affirming and plastic surgery in India: procedures, recovery, costs, e-Visa and travelling to Mumbai for treatment."; }
  else { title = brand(pg.title); }
  if (!desc) desc = DESC[k] || lede || (main.match(/<p[^>]*>([\s\S]*?)<\/p>/) || [])[1] || ORG.description;
  if (k === "faq") ld.push({ "@type": "FAQPage", mainEntity: C.FAQ.map(([q, a]) => ({ "@type": "Question", name: strip(q), acceptedAnswer: { "@type": "Answer", text: strip(a) } })) });
  if (k === "home") ld.push({ "@type": "WebSite", "@id": SITE + "/#website", url: SITE + "/", name: "JaneMED Surgical India", publisher: { "@id": SITE + "/#org" } });
  const bc = crumbsLD(main); if (bc) ld.push(bc);
  return { title, desc: clip(desc), image: abs(image || heroImg || "/assets/og-default.jpg"), type, ld: [ORG, ...ld] };
}

/* ---------- Page shell ---------- */
const layout = read("src/layout.html")
  .replace("{{SOCIALS}}", () => C.socialIcons()).replace("{{NAV}}", () => C.navHTML()).replace("{{MEGAS}}", () => C.megasHTML())
  .replace("{{DRAWER}}", () => C.drawerHTML()).replace("{{FOOTER}}", () => C.footerHTML());
const FONTS = "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,300;1,6..72,400&family=Figtree:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap";
function pageHTML({ key, path: p, main, m, noindex = false }) {
  const canonical = SITE + p;
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": m.ld }).replace(/</g, "\\u003c");
  const head = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${escHTML(m.title)}</title>
<meta name="description" content="${escHTML(m.desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<meta property="og:site_name" content="JaneMED Surgical India">
<meta property="og:type" content="${m.type}">
<meta property="og:title" content="${escHTML(m.title)}">
<meta property="og:description" content="${escHTML(m.desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${m.image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1D4A46">
<link rel="icon" href="/assets/favicon.png">
<link rel="apple-touch-icon" href="/assets/favicon.png">
<link rel="alternate" type="application/rss+xml" title="JaneMED blog" href="/blog/feed.xml">
${GOOGLE_VERIFY ? `<meta name="google-site-verification" content="${escHTML(GOOGLE_VERIFY)}">\n` : ""}${BING_VERIFY ? `<meta name="msvalidate.01" content="${escHTML(BING_VERIFY)}">\n` : ""}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="/assets/site.css?v=${V}">
${key === "home" ? '<link rel="preload" as="image" href="/assets/hero-ffs.webp">\n' : ""}<script type="application/ld+json">${ld}</script>
<script defer src="/assets/data.js?v=${V}"></script>
<script defer src="/assets/app.js?v=${V}"></script>
${VERCEL_ANALYTICS ? '<script defer src="/_vercel/insights/script.js"></script>\n' : ""}${GA_ID ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}var jmc;try{jmc=localStorage.getItem("jm_consent")}catch(e){}gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:jmc==="granted"?"granted":"denied"});gtag("js",new Date());gtag("config","${GA_ID}");</script>
` : ""}${CLARITY_ID ? `<!-- Clarity tracking code for https://www.janemedsurgical.com/ -->
<script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");var jmcc;try{jmcc=localStorage.getItem("jm_consent")}catch(e){}clarity("consentv2",{ad_Storage:"denied",analytics_Storage:jmcc==="granted"?"granted":"denied"});</script>
` : ""}</head>
<body data-page="${key}">
`;
  return C.fixLinks(head + layout.replace("{{MAIN}}", () => main) + "\n</body>\n</html>\n");
}

/* ---------- Client-written titles and descriptions (/admin → Page titles & descriptions → content/seo.json) ----------
   An empty field means "use the automatic text". Run `SEO_INIT=1 npm run build` to add any new pages to the file. */
const SEO_FILE = path.join(ROOT, "content/seo.json");
const seoFile = fs.existsSync(SEO_FILE) ? JSON.parse(fs.readFileSync(SEO_FILE, "utf8")) : { pages: [] };
const SEO = new Map((seoFile.pages || []).filter(e => e && e.path).map(e => [e.path, e]));
const seoNew = [];

/* ---------- Build every page ---------- */
const pages = C.allPages();
const seen = new Set();
const titlesUsed = new Map();
for (const pg of pages) {
  if (seen.has(pg.path)) continue; seen.add(pg.path);
  const main = C.fixLinks(pg.html());
  const m = meta(pg, main);
  if (pg.key !== "post") {
    const o = SEO.get(pg.path);
    if (o) { if (strip(o.title)) m.title = strip(o.title); if (strip(o.description)) m.desc = strip(o.description); }
    else seoNew.push({ page: strip(pg.title), path: pg.path, title: m.title, description: m.desc });
  }
  if (titlesUsed.has(m.title)) console.warn(`! Same Google title on ${titlesUsed.get(m.title)} and ${pg.path}: "${m.title}"`); else titlesUsed.set(m.title, pg.path);
  if (m.title.length > 65) console.warn(`! Long Google title (${m.title.length} characters) on ${pg.path}`);
  write(path.join(pg.path, "index.html"), pageHTML({ key: pg.key, path: pg.path, main, m }));
}
{ const main = C.fixLinks(C.P.notfound()); write("404.html", pageHTML({ key: "notfound", path: "/404.html", main, m: { title: "Page not found | JaneMED Surgical India", desc: "This page may have moved.", image: abs("/assets/og-default.jpg"), type: "website", ld: [ORG] }, noindex: true })); }

/* A post whose address was changed in /admin: its old address forwards to the new one */
for (const p of posts) if (p.slug !== p.file && !seen.has(`/blog/${p.file}/`)) {
  const to = `/blog/${p.slug}/`;
  write(`blog/${p.file}/index.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escHTML(p.title)}</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p>This article has moved: <a href="${to}">${escHTML(p.title)}</a></p></body></html>\n`);
}

if (seoNew.length && env.SEO_INIT === "1") {
  seoFile.pages = [...(seoFile.pages || []), ...seoNew];
  fs.writeFileSync(SEO_FILE, JSON.stringify(seoFile, null, 2) + "\n");
  console.log(`Added ${seoNew.length} pages to content/seo.json`);
} else if (seoNew.length) console.log(`Note: ${seoNew.length} pages use automatic Google text (not in content/seo.json). Run SEO_INIT=1 npm run build to add them.`);

/* ---------- Sitemap, robots, blog feed ---------- */
const urls = [...seen].map(p => { const post = posts.find(x => "/blog/" + x.slug + "/" === p); return `<url><loc>${SITE}${p}</loc><lastmod>${post ? (post.updated || post.date) : today}</lastmod></url>`; });
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`);
const rssDate = d => new Date(d + "T09:00:00Z").toUTCString();
write("blog/feed.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>JaneMED Surgical India blog</title><link>${SITE}/blog/</link><description>Guides for international patients</description><language>en</language>\n${posts.map(p => `<item><title>${escHTML(p.title)}</title><link>${SITE}/blog/${p.slug}/</link><guid>${SITE}/blog/${p.slug}/</guid><pubDate>${rssDate(p.date)}</pubDate><description>${escHTML(p.description)}</description></item>`).join("\n")}\n</channel></rss>\n`);

/* ---------- Blog editor at /admin (Decap CMS) ---------- */
const procOptions = [
  ...C.CAT_ORDER.map(k => ({ label: C.CATS[k].long, value: k })),
  ...Object.entries(C.PROCS).map(([k, p]) => ({ label: `${C.CATS[p.cat].short}: ${p.name}`, value: k })),
  { label: "Mommy Makeover", value: "mommy-makeover" }, { label: "Dentistry", value: "dentistry" }, { label: "Laser Eye Surgery", value: "laser-eye" },
  { label: "e-Visa", value: "visa" }, { label: "Travel India", value: "travelindia" }, { label: "Your Journey", value: "journey" }
];
const countryOptions = Object.entries(C.FLAGS).map(([code, f]) => ({ label: f[0], value: code }));
const dateField = (label, name, required = true, hint) => ({ label, name, widget: "datetime", format: "YYYY-MM-DD", date_format: "DD MMM YYYY", time_format: false, picker_utc: true, required, ...(hint ? { hint } : {}) });
const cms = {
  load_config_file: false,
  backend: { name: "github", repo: CMS_REPO, branch: CMS_BRANCH, auth_endpoint: "api/auth",
    commit_messages: { create: 'Add {{collection}} "{{slug}}"', update: 'Update {{collection}} "{{slug}}"', delete: 'Delete {{collection}} "{{slug}}"', uploadMedia: 'Upload "{{path}}"', deleteMedia: 'Delete "{{path}}"' } },
  site_url: SITE, display_url: SITE, logo_url: "/assets/logo.png",
  media_folder: "public/assets/uploads", public_folder: "/assets/uploads",
  slug: { encoding: "ascii", clean_accents: true, sanitize_replacement: "-" },
  collections: [
    { name: "blog", label: "Blog posts", label_singular: "Blog post", folder: "content/blog", create: true, slug: "{{slug}}", extension: "md", format: "frontmatter",
      description: "Each post becomes its own page at www.janemedsurgical.com/blog/post-name/ about a minute after you publish.",
      preview_path: "blog/{{slug}}/", sortable_fields: ["date", "title", "category"], summary: "{{title}}  ·  {{date}}",
      fields: [
        { label: "Title", name: "title", widget: "string", hint: "The headline, also shown in Google. Aim for 40 to 60 characters and include the phrase people search for, for example: PPV Vaginoplasty in India: Recovery Week by Week." },
        { label: "SEO title", name: "seo_title", widget: "string", required: false, hint: "The blue headline in Google, if you want it different from the article title above. Aim for 50 to 60 characters, focus keyword near the start. Leave empty to use: Article title | JaneMED Surgical India.", pattern: ["^.{0,65}$", "Please keep the SEO title to 65 characters or fewer, or Google will cut it off."] },
        { label: "Page address (slug)", name: "url", widget: "string", required: false, hint: "The end of the web address: www.janemedsurgical.com/blog/THIS-PART/. Short, lowercase words joined by hyphens, with your focus keyword, for example: ffs-recovery-timeline. Leave empty to keep the address made from the title. If you change it later, the old address forwards to the new one automatically.", pattern: ["^[a-z0-9]+(-[a-z0-9]+)*$|^$", "Use only lowercase letters, numbers and hyphens, for example: ffs-recovery-timeline"] },
        { label: "Google description", name: "description", widget: "text", hint: "The 1 to 2 lines shown under your title in Google results. Aim for 120 to 160 characters and say what the reader will learn.", pattern: ["^[\\s\\S]{70,170}$", "Please write between 70 and 170 characters."] },
        { label: "Main search phrase (focus keyword)", name: "keyword", widget: "string", required: false, hint: "What would a patient type into Google to find this article? For example: ffs surgery india. Use it in the title, the first paragraph and one heading." },
        dateField("Publish date", "date"),
        { label: "Category", name: "category", widget: "relation", collection: "blogsetup", file: "categories", search_fields: ["categories.*.name"], value_field: "categories.*.name", display_fields: ["categories.*.name"], options_length: 100, hint: "To add a new category, go to Blog setup → Blog categories." },
        { label: "Tags", name: "tags", widget: "list", required: false, hint: "A few topics this article covers, separated by commas, for example: recovery, FFS, travel tips. Shown at the end of the article and read by Google." },
        { label: "Cover photo", name: "cover", widget: "image", required: false, hint: "A landscape photo works best. Use photos you have permission to publish." },
        { label: "Cover photo alt text", name: "cover_alt", widget: "string", required: false, hint: "Describe the photo in a few words, for Google Images and visitors using screen readers. For example: Surgeon marking a patient before facial surgery. For photos inside the article, the alt text box appears when you add the image (+ → Image)." },
        { label: "Related treatment page", name: "procedure", widget: "select", required: false, options: procOptions, hint: "Adds a link box to this treatment page next to the article. Linking articles to treatment pages helps both rank in Google." },
        { label: "Author", name: "author", widget: "string", default: "JaneMED Team" },
        { label: "Medically reviewed by", name: "reviewer", widget: "string", required: false, hint: "Name and title of the surgeon who checked this article, for example: Dr A. Sharma, Plastic Surgeon. Google trusts medical articles more when a qualified doctor has reviewed them." },
        { label: "Article", name: "body", widget: "markdown", hint: "Use 'Heading 2' for main sections. Keep paragraphs short. Link to related treatment pages, for example /vaginoplasty/. To add a photo: click + then Image, choose the photo and fill in 'Alt Text'. The SEO checklist on the right updates as you type." },
        dateField("Last updated", "updated", false, "Set this when you make a big change to an older article."),
        { label: "Save as draft (hide from website)", name: "draft", widget: "boolean", default: false, required: false }
      ] },
    { name: "blogsetup", label: "Blog setup", editor: { preview: false }, files: [
      { label: "Blog categories", name: "categories", file: "content/categories.json", description: "The categories you can choose for a blog post. Visitors can filter the blog by category. If you rename a category here, also update the posts that use the old name.",
        fields: [{ label: "Categories", name: "categories", widget: "list", summary: "{{fields.name}}", add_to_top: false, fields: [
          { label: "Category name", name: "name", widget: "string", hint: "Short and clear, for example: Breast & body" }] }] }
    ] },
    { name: "seo", label: "Google: titles & settings", files: [
      { label: "Page titles & descriptions", name: "pages", file: "content/seo.json",
        description: "What Google shows for each page: the blue title and the 1 to 2 lines under it. Blog posts have their own title and description inside each post. Changes appear on the website about a minute after you publish; Google updates its results over the following days or weeks.",
        fields: [{ label: "Pages", name: "pages", widget: "list", allow_add: false, allow_remove: false, allow_reorder: false, collapsed: true, summary: "{{fields.page}}   {{fields.path}}", fields: [
          { label: "Page", name: "page", widget: "hidden" },
          { label: "Page address", name: "path", widget: "hidden" },
          { label: "Google title (meta title)", name: "title", widget: "string", required: false,
            hint: "The blue headline in Google and the browser tab. Aim for 50 to 60 characters. Put the treatment or topic first and end with | JaneMED Surgical. Every page needs a different title. Leave empty to use the automatic title.",
            pattern: ["^.{0,65}$", "Please keep the title to 65 characters or fewer, or Google will cut it off."] },
          { label: "Google description (meta description)", name: "description", widget: "text", required: false,
            hint: "The 1 to 2 lines under the title in Google. Aim for 120 to 160 characters: what the page offers, who it is for, and a reason to click (for example: free virtual consultation). Leave empty to use the automatic description.",
            pattern: ["^([\\s\\S]{70,170})?$", "Please write between 70 and 170 characters, or leave it empty."] }] }] },
      { label: "Website settings (Search Console)", name: "settings", file: "content/settings.json",
        description: "Codes that prove to Google and Bing that you own this website.",
        fields: [
          { label: "Google Search Console code", name: "google_verification", widget: "string", required: false,
            hint: "In Google Search Console choose 'URL prefix', enter https://www.janemedsurgical.com/, pick the 'HTML tag' method and paste the whole tag here (or just the code inside content=\"...\"). Publish, wait 2 minutes, then click Verify in Search Console." },
          { label: "Bing Webmaster Tools code", name: "bing_verification", widget: "string", required: false,
            hint: "Optional. In Bing Webmaster Tools pick the 'HTML Meta Tag' method and paste the tag here." }] }
    ] },
    { name: "site", label: "Website content", editor: { preview: false }, files: [
      { label: "Gallery photos", name: "gallery", file: "content/gallery.json", description: "Photos on the Gallery page. New photos at the top appear first.",
        fields: [{ label: "Photos", name: "photos", widget: "list", add_to_top: true, summary: "{{fields.caption}}", fields: [
          { label: "Photo", name: "image", widget: "image" },
          { label: "Caption (also the photo's alt text)", name: "caption", widget: "string", hint: "A short description of the photo. It is shown under the photo and used as the alt text for Google Images and screen readers." },
          { label: "Category", name: "category", widget: "select", options: C.GAL_CATS.filter(c => c !== "All"), default: "Patient care" }] }] },
      { label: "Surgeons", name: "surgeons", file: "content/surgeons.json", description: "Surgeon cards on the Surgeons, Who We Are, home and Dentistry pages.",
        fields: [{ label: "Surgeons", name: "surgeons", widget: "list", summary: "{{fields.name}} {{fields.role}}", fields: [
          { label: "Name", name: "name", widget: "string", required: false, hint: "For example: Dr Anil Sharma" },
          { label: "Designation", name: "role", widget: "string", hint: "For example: Plastic Surgeon" },
          { label: "Degrees", name: "degrees", widget: "string" },
          { label: "Experience", name: "experience", widget: "string", required: false, hint: "For example: 26 years' experience, 18 as a specialist" },
          { label: "Photo", name: "photo", widget: "image" }] }] },
      { label: "Testimonials", name: "testimonials", file: "content/testimonials.json", description: "Patient quotes on the home, Patient Stories and Testimonials pages. The country shows as a flag.",
        fields: [{ label: "Testimonials", name: "testimonials", widget: "list", summary: "{{fields.name}}", fields: [
          { label: "Patient name", name: "name", widget: "string" },
          { label: "Country", name: "country", widget: "select", required: false, options: countryOptions },
          { label: "Photo", name: "photo", widget: "image", required: false },
          { label: "Quote", name: "quote", widget: "text" }] }] },
      { label: "Founder (Who We Are page)", name: "founder", file: "content/founder.json", description: "The founder section on the Who We Are page.",
        fields: [
          { label: "Show on website", name: "show", widget: "boolean", default: false },
          { label: "Name", name: "name", widget: "string" },
          { label: "Role", name: "role", widget: "string" },
          { label: "Photo", name: "photo", widget: "image", required: false },
          { label: "Background", name: "bio", widget: "text", hint: "Leave an empty line between paragraphs." }] }
    ] }
  ]
};
write("admin/index.html", `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>JaneMED website editor</title><link rel="icon" href="/assets/favicon.png"></head>
<body>
<script>window.CMS_MANUAL_INIT = true;</script>
<script src="https://unpkg.com/decap-cms@${DECAP_VERSION}/dist/decap-cms.js"></script>
<script>
var config = ${JSON.stringify(cms)};
config.backend.base_url = location.origin;
CMS.registerPreviewStyle("/assets/site.css?v=${V}");
CMS.registerPreviewStyle("${FONTS}");
{{ADMIN_PREVIEW}}
CMS.init({ config: config });
</script>
</body></html>
`.replace("{{ADMIN_PREVIEW}}", () => read("src/admin-preview.js")));

console.log(`Built ${seen.size} pages + 404, ${posts.length} blog posts, sitemap with ${urls.length} URLs. CMS repo: ${CMS_REPO}`);
