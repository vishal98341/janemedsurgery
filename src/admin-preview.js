/* /admin editor: live Google preview + SEO and readability checklist (like Yoast), shown beside the blog editor.
   Runs inside the Decap CMS page, which provides the globals h() and createClass(). Plain ES5-style on purpose. */
(function () {
  var SITE_NAME = "JaneMED Surgical India", HOST = "www.janemedsurgical.com";
  var GREEN = "#1a7f37", AMBER = "#b7791f", RED = "#c0392b";

  function brand(t) {
    if ((t + " | JaneMED Surgical India").length <= 62) return t + " | JaneMED Surgical India";
    if ((t + " | JaneMED Surgical").length <= 62) return t + " | JaneMED Surgical";
    if ((t + " | JaneMED").length <= 66) return t + " | JaneMED";
    return t;
  }
  function slugify(s) { return String(s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }
  function norm(s) { return " " + String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " "; }
  function words(s) { var w = String(s || "").trim().split(/\s+/); return w[0] ? w : []; }
  function plain(md) {
    return String(md || "")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/<[^>]+>/g, " ").replace(/^#{1,6}\s+/gm, "").replace(/^\s*[-*+]\s+|^\s*\d+\.\s+/gm, "")
      .replace(/[*_`>|]/g, " ");
  }
  /* The keyword "counts" when the whole phrase is there, or every word of it (in any order). */
  function has(text, kw) {
    var t = norm(text), k = norm(kw).trim();
    if (!k) return false;
    if (t.indexOf(" " + k + " ") >= 0) return true;
    var parts = k.split(" ").filter(function (w) { return w.length > 2; });
    return parts.length > 0 && parts.every(function (w) { return t.indexOf(" " + w) >= 0; });
  }
  function clip(s, n) { s = String(s || ""); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + " …" : s; }

  function analyse(d, slug) {
    var title = String(d.title || ""), seoTitle = String(d.seo_title || "").trim() || (title ? brand(title) : "");
    var desc = String(d.description || ""), kw = String(d.keyword || "").trim(), body = String(d.body || "");
    var blocks = body.split(/\n\s*\n/).map(function (b) { return b.trim(); }).filter(Boolean);
    var heads = body.split("\n").filter(function (l) { return /^#{2,6}\s+/.test(l); }).map(function (l) { return l.replace(/^#+\s+/, ""); });
    var paras = blocks.filter(function (b) { return !/^(#|!\[|\||<)/.test(b); });
    var first = paras[0] || "";
    var text = plain(body), wc = words(text).length;
    var imgs = [], m, re = /!\[([^\]]*)\]\(([^)\s]*)[^)]*\)/g;
    while ((m = re.exec(body))) imgs.push({ alt: m[1].trim(), src: m[2] });
    var internal = /\]\((\/[^)]*|https?:\/\/(www\.)?janemedsurgical\.com[^)]*)\)/.test(body);
    var sentences = text.split(/[.!?]+(\s|$)/).map(function (s) { return words(s).length; }).filter(function (n) { return n > 2; });
    var longSent = sentences.filter(function (n) { return n > 20; }).length;
    var longShare = sentences.length ? Math.round(100 * longSent / sentences.length) : 0;
    var longParas = paras.filter(function (p) { return words(plain(p)).length > 150; }).length;
    var tl = seoTitle.length, dl = desc.length;

    var seo = [], read = [];
    function add(list, ok, text) { list.push({ s: ok, t: text }); }
    if (!kw) add(seo, "bad", "Add a focus keyword (Main search phrase), so the checks below can look for it.");
    else {
      add(seo, has(seoTitle, kw) ? "good" : "bad", has(seoTitle, kw) ? "Focus keyword is in the SEO title." : "Put the focus keyword in the SEO title, ideally near the start.");
      add(seo, has(desc, kw) ? "good" : "bad", has(desc, kw) ? "Focus keyword is in the Google description." : "Use the focus keyword in the Google description.");
      add(seo, has(first, kw) ? "good" : "bad", has(first, kw) ? "Focus keyword is in the first paragraph." : "Use the focus keyword in the first paragraph of the article.");
      add(seo, heads.some(function (x) { return has(x, kw); }) ? "good" : "ok", heads.some(function (x) { return has(x, kw); }) ? "Focus keyword is in a heading." : "Use the focus keyword in at least one heading.");
      add(seo, has(slug.replace(/-/g, " "), kw) ? "good" : "ok", has(slug.replace(/-/g, " "), kw) ? "Focus keyword is in the page address." : "Put the focus keyword in the page address (slug).");
    }
    add(seo, tl >= 30 && tl <= 60 ? "good" : tl && tl <= 65 ? "ok" : "bad", "SEO title is " + tl + " characters" + (tl > 65 ? ": too long, Google will cut it off. Aim for 50 to 60." : tl < 30 ? ": too short. Aim for 50 to 60." : tl > 60 ? ". A little long; aim for 50 to 60." : ". Good length."));
    add(seo, dl >= 120 && dl <= 160 ? "good" : dl >= 70 && dl <= 170 ? "ok" : "bad", "Google description is " + dl + " characters" + (dl > 170 ? ": too long. Aim for 120 to 160." : dl < 70 ? ": too short. Aim for 120 to 160." : dl < 120 || dl > 160 ? ". Aim for 120 to 160." : ". Good length."));
    add(seo, wc >= 600 ? "good" : wc >= 300 ? "ok" : "bad", "The article has " + wc + " words" + (wc >= 600 ? ". Good length." : ". Aim for 600 or more; longer guides usually rank better."));
    add(seo, internal ? "good" : "bad", internal ? "Links to other pages of the website." : "Add a link to a related page of the website, for example /vaginoplasty/ or /book-consultation/.");
    add(seo, d.cover ? (String(d.cover_alt || "").trim() ? "good" : "bad") : "ok", !d.cover ? "Add a cover photo; it shows in the blog list and when the article is shared." : String(d.cover_alt || "").trim() ? "Cover photo has alt text." : "Add alt text for the cover photo.");
    if (imgs.length) { var noAlt = imgs.filter(function (i) { return !i.alt; }).length;
      add(seo, noAlt ? "bad" : "good", noAlt ? noAlt + " photo(s) in the article have no alt text. Click the photo and fill in 'Alt Text'." : "All photos in the article have alt text."); }

    var needHeads = Math.floor(wc / 350);
    add(read, heads.length >= needHeads && (heads.length || wc < 300) ? "good" : "ok", heads.length ? "Uses " + heads.length + " heading(s)" + (heads.length >= needHeads ? "." : ". Add more headings: about one every 300 words.") : (wc < 300 ? "Short article; headings are optional." : "Break the article up with 'Heading 2' headings, about one every 300 words."));
    add(read, longShare <= 25 ? "good" : longShare <= 35 ? "ok" : "bad", longShare + "% of sentences are longer than 20 words" + (longShare <= 25 ? ". Good." : ". Try to keep this under 25%: split long sentences."));
    add(read, longParas ? "ok" : "good", longParas ? longParas + " paragraph(s) are longer than 150 words. Split them into shorter paragraphs." : "Paragraphs are a comfortable length.");
    return { seo: seo, read: read, seoTitle: seoTitle, desc: desc, slug: slug };
  }

  function score(list) { return list.some(function (x) { return x.s === "bad"; }) ? ["Needs work", RED] : list.some(function (x) { return x.s === "ok"; }) ? ["OK", AMBER] : ["Good", GREEN]; }
  function dot(c) { return h("span", { style: { display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: c, flex: "none", marginTop: 6 } }); }
  function snippet(title, desc, crumbs) {
    return h("div", { style: { background: "#fff", border: "1px solid #dfe1e5", borderRadius: 12, padding: "16px 18px", fontFamily: "Arial, sans-serif", maxWidth: 600 } },
      h("div", { style: { display: "flex", alignItems: "center", gap: 10 } },
        h("img", { src: "/assets/favicon.png", alt: "", style: { width: 26, height: 26, borderRadius: "50%", border: "1px solid #eee", background: "#fff" } }),
        h("div", { style: { lineHeight: 1.3 } }, h("div", { style: { fontSize: 14, color: "#202124" } }, SITE_NAME), h("div", { style: { fontSize: 12, color: "#4d5156" } }, crumbs))),
      h("div", { style: { fontSize: 20, lineHeight: 1.3, color: "#1a0dab", margin: "8px 0 4px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, title || "Your SEO title appears here"),
      h("div", { style: { fontSize: 14, lineHeight: 1.58, color: "#4d5156" } }, clip(desc || "Write a Google description: it appears here, under the title.", 160)));
  }
  function checklist(label, list) {
    var sc = score(list);
    return h("div", { style: { marginTop: 18 } },
      h("div", { style: { display: "flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 15, marginBottom: 8 } }, dot(sc[1]), label + ": ", h("span", { style: { color: sc[1] } }, sc[0])),
      h("ul", { style: { listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 6 } },
        list.map(function (x, i) { return h("li", { key: i, style: { display: "flex", gap: 10, fontSize: 14, lineHeight: 1.45, color: "#333" } }, dot(x.s === "good" ? GREEN : x.s === "ok" ? AMBER : RED), h("span", null, x.t)); })));
  }
  var panelStyle = { background: "#f6f8f8", border: "1px solid #dde5e4", borderRadius: 16, padding: "20px 22px", margin: "0 0 32px", fontFamily: "Figtree, system-ui, sans-serif" };

  var PostPreview = createClass({ render: function () {
    var e = this.props.entry, d = (e.get("data") && e.get("data").toJS()) || {};
    var slug = String(d.url || "").trim() || (!e.get("newRecord") && e.get("slug")) || slugify(d.title) || "your-article";
    var a = analyse(d, slug);
    var tags = Array.isArray(d.tags) ? d.tags.filter(Boolean) : [];
    return h("div", { className: "wrap", style: { padding: "28px 20px" } },
      h("div", { style: panelStyle },
        h("div", { style: { fontWeight: 700, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "#1D4A46", marginBottom: 12 } }, "Google preview"),
        snippet(a.seoTitle, a.desc, HOST + " › blog › " + slug),
        h("div", { style: { fontSize: 13, color: "#555", marginTop: 8 } }, "Address: https://" + HOST + "/blog/" + slug + "/"),
        checklist("SEO", a.seo),
        checklist("Readability", a.read),
        h("div", { style: { fontSize: 12, color: "#777", marginTop: 14 } }, "Green is good, orange could be better, red needs fixing. These are guides, not rules: write for patients first.")),
      h("span", { className: "eyebrow" }, d.category || ""),
      h("h1", { style: { margin: "12px 0" } }, d.title || ""),
      h("p", { className: "lede" }, d.description || ""),
      h("div", { className: "prose post-body", style: { marginTop: "28px" } }, this.props.widgetFor("body"),
        tags.length ? h("ul", { className: "post-tags" }, tags.map(function (t, i) { return h("li", { key: i }, t); })) : null));
  } });

  /* "Google: titles & settings → Page titles & descriptions": a Google preview for every page */
  var PagesPreview = createClass({ render: function () {
    var d = (this.props.entry.get("data") && this.props.entry.get("data").toJS()) || {};
    var pages = d.pages || [], seenT = {};
    pages.forEach(function (p) { var t = String(p.title || "").trim(); if (t) seenT[t] = (seenT[t] || 0) + 1; });
    return h("div", { style: { padding: "24px 20px", fontFamily: "Figtree, system-ui, sans-serif", display: "grid", gap: 22 } },
      h("p", { style: { margin: 0, color: "#555", fontSize: 14 } }, "How each page can look in Google. Empty fields use the automatic text, which is not shown here."),
      pages.map(function (p, i) {
        var t = String(p.title || "").trim(), ds = String(p.description || "").trim(), tl = t.length, dl = ds.length;
        var notes = [];
        if (t) notes.push([tl <= 60 ? GREEN : tl <= 65 ? AMBER : RED, "Title " + tl + " characters"]);
        if (ds) notes.push([dl >= 120 && dl <= 160 ? GREEN : dl >= 70 && dl <= 170 ? AMBER : RED, "Description " + dl + " characters"]);
        if (t && seenT[t] > 1) notes.push([RED, "Same title as another page"]);
        return h("div", { key: i },
          h("div", { style: { fontWeight: 600, fontSize: 14, marginBottom: 6 } }, (p.page || "") + "  ", h("span", { style: { fontWeight: 400, color: "#777" } }, p.path || "")),
          snippet(t || "(automatic title)", ds || "(automatic description)", HOST + (p.path && p.path !== "/" ? " › " + p.path.replace(/^\/|\/$/g, "").split("/").join(" › ") : "")),
          h("div", { style: { display: "flex", gap: 16, flexWrap: "wrap", marginTop: 6, fontSize: 13 } }, notes.map(function (n, j) { return h("span", { key: j, style: { display: "flex", gap: 6 } }, dot(n[0]), n[1]); })));
      }));
  } });

  CMS.registerPreviewTemplate("blog", PostPreview);
  CMS.registerPreviewTemplate("pages", PagesPreview);
})();
