/* eslint-disable */
/**
 * HQ blog feed -> src/data/blogPostsHq.js
 *
 * Runs first in `prebuild` (before generate-sitemap.js). Pulls the posts HQ
 * has published for this site and writes them, mapped to the same shape as
 * the hand-written posts in src/data/blogPosts*.js (HTML `content`, long-form
 * `date`), to an import-free module that blogPostsData.js merges like any
 * other batch file. From there they get the /blog/<slug> route, the /blog
 * card, related posts, breadcrumbs, five FAQs, sitemap entry, prerendered HTML
 * and BlogPosting / FAQPage JSON-LD exactly like every other post.
 *
 * Feed: `${HQ_BLOG_FEED_URL || DEFAULT_FEED_BASE}/msy` (env override for local
 * testing). On failure a production build (VERCEL_ENV=production) exits
 * non-zero so Vercel keeps the previous deployment live and already-published
 * posts never disappear; any other build warns and keeps the file on disk
 * (the committed placeholder is an empty array).
 *
 * Run: node scripts/fetchHqBlogPosts.js
 */
const fs = require("fs");
const path = require("path");
const Module = require("module");

const SITE_KEY = "msy";
const DEFAULT_FEED_BASE = "https://hq-indol-sigma.vercel.app/api/blog/feed";
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");
const OUT_PATH = path.join(SRC, "data", "blogPostsHq.js");
const ATTEMPTS = 3;
const TIMEOUT_MS = 15000;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

// Images the hand-written posts already use (all exist under public/). Fixed
// list, so a post keeps its image when new hand-written posts are added.
const IMAGES = [
  "/images/blog/airport-dropoff.webp",
  "/images/blog/airport-terminal-glass.webp",
  "/images/blog/fleet-7series-1.webp",
  "/images/blog/fleet-7series-2.webp",
  "/images/blog/fleet-escalade-1.webp",
  "/images/blog/fleet-escalade-2.webp",
  "/images/blog/fleet-sclass-1.webp",
  "/images/blog/fleet-sclass-2.webp",
  "/images/blog/fleet-sprinter-1.webp",
  "/images/blog/fleet-sprinter-2.webp",
  "/images/blog/landmark-nola-1.webp",
  "/images/blog/landmark-nola-2.webp",
  "/images/blog/landmark-nola-streetcar-1.webp",
  "/images/blog/landmark-nola-streetcar-2.webp",
  "/images/blog/scenario-airport-pickup-1.webp",
  "/images/blog/scenario-airport-pickup-2.webp",
  "/images/blog/scenario-corporate-1.webp",
  "/images/blog/scenario-corporate-2.webp",
  "/images/blog/scenario-corporate-rain.webp",
  "/images/blog/scenario-doorman.webp",
  "/images/blog/scenario-group-boarding.webp",
  "/images/blog/scenario-group-shuttle.webp",
  "/images/blog/scenario-wedding-1.webp",
  "/images/blog/scenario-wedding-2.webp",
  "/images/blog/scenario-wedding-3.webp",
].filter((src) => fs.existsSync(path.join(ROOT, "public", src)));

const log = (...a) => console.log("[hq-blog]", ...a);
const warn = (...a) => console.warn("[hq-blog]", ...a);

// FNV-1a: stable across Node versions and machines.
function hash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

const text = (v) => (typeof v === "string" ? v.trim() : "");
const texts = (v) => (Array.isArray(v) ? v.map(text).filter(Boolean) : []);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// "2026-12-04" -> "December 4, 2026" (the long form every post here uses).
const longDate = (iso) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}, ${iso.slice(0, 4)}`;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const paras = (list, indent) => list.map((t) => `${indent}<p>${esc(t)}</p>\n`).join("");
const bullets = (list, indent) =>
  list.length ? `${indent}<ul>\n${list.map((t) => `${indent}  <li>${esc(t)}</li>\n`).join("")}${indent}</ul>\n` : "";

// Feed text is plain text: escape it and lay it out with the same tags the
// hand-written posts use (<p>, <h2>, <h3>, <ul><li>).
function toHtml(intro, sections) {
  const I = "      ";
  let html = "\n" + paras(intro, I);
  for (const s of sections) {
    html += `\n${I}<h2>${esc(text(s.heading))}</h2>\n` + paras(texts(s.paragraphs), I) + bullets(texts(s.list), I);
    for (const sub of Array.isArray(s.subsections) ? s.subsections : []) {
      if (!sub || !text(sub.heading)) continue;
      html += `${I}<h3>${esc(text(sub.heading))}</h3>\n` + paras(texts(sub.paragraphs), I) + bullets(texts(sub.list), I);
    }
  }
  return html + "    ";
}

function mapPost(p) {
  const sections = (Array.isArray(p.sections) ? p.sections : []).filter((s) => s && text(s.heading));
  const date = DATE_RE.test(text(p.date)) ? text(p.date) : text(p.publishedAt).slice(0, 10);
  const post = {
    slug: p.slug,
    title: text(p.title),
    metaTitle: text(p.metaTitle) || text(p.title),
    metaDescription: text(p.metaDescription) || text(p.excerpt),
    category: text(p.category) || "Travel",
    author: "MSY Limo Team",
    date: DATE_RE.test(date) ? longDate(date) : "",
    readTime: text(p.readTime) || "5 min read",
    excerpt: text(p.excerpt) || text(p.metaDescription),
    image: IMAGES[hash(p.slug) % IMAGES.length],
    content: sections.length ? toHtml(texts(p.intro), sections) : "",
  };
  const relatedLinks = (Array.isArray(p.relatedLinks) ? p.relatedLinks : [])
    .filter((l) => l && text(l.label) && /^\/(?!\/)/.test(text(l.to)))
    .map((l) => ({ to: text(l.to), label: text(l.label) }));
  if (relatedLinks.length) post.relatedLinks = relatedLinks;
  post.faqs = (Array.isArray(p.faqs) ? p.faqs : [])
    .filter((f) => f && text(f.q) && text(f.a))
    // hq: true keeps ensureFiveFaqs from appending policy answers (cancellation times) to HQ posts.
    .map((f) => ({ q: text(f.q), a: text(f.a), hq: true }));
  return post;
}

// Every slug already taken by a hand-written post (live or scheduled), the
// inline posts on /blog, a guide or a root-level page, loaded from the real
// data modules with the same babel require hook generate-sitemap.js uses. HQ
// posts currently on disk are subtracted by count, so a hand-written post
// that reuses an HQ slug still counts as taken.
function takenSlugs() {
  const babel = require("@babel/core");
  const opts = {
    babelrc: false,
    configFile: false,
    plugins: [require.resolve("@babel/plugin-transform-modules-commonjs")],
  };
  const origJs = Module._extensions[".js"];
  const origResolve = Module._resolveFilename;
  Module._extensions[".js"] = (module, filename) =>
    filename.startsWith(SRC + path.sep)
      ? module._compile(babel.transformSync(fs.readFileSync(filename, "utf8"), { ...opts, filename }).code, filename)
      : origJs(module, filename);
  Module._resolveFilename = function (request, ...rest) {
    if (request.startsWith("@/")) request = path.join(SRC, request.slice(2));
    return origResolve.call(this, request, ...rest);
  };
  try {
    const data = (f) => require(path.join(SRC, "data", f));
    const counts = new Map();
    const bump = (slug, n) => counts.set(slug, (counts.get(slug) || 0) + n);
    for (const p of data("blogPostsData.js").ALL_BLOG_POSTS) bump(p.slug, 1);
    for (const p of data("blogPostsHq.js").BLOG_POSTS_HQ || []) bump(p.slug, -1);
    const taken = new Set([...counts].filter(([, n]) => n > 0).map(([s]) => s));
    for (const g of data("guides.js").GUIDES) taken.add(g.slug);
    for (const p of data("marylandPages.js").MARYLAND_PAGES) taken.add(p.slug);
    for (const s of data("routesData.js").ROUTE_SLUGS) taken.add(s);
    for (const s of data("venuesData.js").VENUE_SLUGS) taken.add(s);
    // Older posts written inline in the /blog page component.
    const inline = fs.readFileSync(path.join(SRC, "pages", "BlogsPage.jsx"), "utf8");
    for (const m of inline.matchAll(/\bslug:\s*"([^"]+)"/g)) taken.add(m[1]);
    for (const s of ["blog", "blogs", "about", "contact", "fleet", "faq", "service-areas", "services", "book", "booking", "api"])
      taken.add(s);
    return taken;
  } finally {
    Module._extensions[".js"] = origJs;
    Module._resolveFilename = origResolve;
  }
}

async function fetchFeed(url) {
  let lastErr;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      const r = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const body = await r.json();
      if (!body || !Array.isArray(body.posts)) throw new Error("response has no posts array");
      return body;
    } catch (e) {
      lastErr = e;
      warn(`attempt ${attempt}/${ATTEMPTS} failed: ${e && e.message}`);
      if (attempt < ATTEMPTS) await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
  throw lastErr;
}

function render(posts, generatedAt) {
  return (
    "// GENERATED by scripts/fetchHqBlogPosts.js from the HQ blog feed — do not edit.\n" +
    "// Import-free on purpose (loaded by build scripts). Same shape as seoBlogPosts\n" +
    "// in blogPostsData.js, which merges it like the other batch files.\n" +
    "// The committed version is an empty placeholder; production builds refill it.\n" +
    `// Feed generatedAt: ${generatedAt || "n/a"}\n` +
    `export const BLOG_POSTS_HQ = ${JSON.stringify(posts, null, 2)};\n`
  );
}

async function main() {
  const base = (process.env.HQ_BLOG_FEED_URL || DEFAULT_FEED_BASE).replace(/\/+$/, "");
  const url = `${base}/${SITE_KEY}`;
  let feed;
  try {
    feed = await fetchFeed(url);
  } catch (e) {
    if (process.env.VERCEL_ENV === "production") {
      console.error(`[hq-blog] ERROR: could not load ${url} (${e && e.message}). Failing the production build so the live deployment stays up.`);
      process.exit(1);
    }
    warn(`could not load ${url} (${e && e.message}); keeping ${path.relative(ROOT, OUT_PATH)} as it is.`);
    return;
  }

  const taken = takenSlugs();
  const seen = new Set();
  const posts = [];
  for (const p of feed.posts) {
    const slug = p && typeof p.slug === "string" ? p.slug : "";
    if (!p || !SLUG_RE.test(slug) || !text(p.title) || !Array.isArray(p.sections) || !p.sections.length) {
      warn(`skipped invalid post ${JSON.stringify(slug || (p && p.id) || null)} (needs slug, title, sections)`);
      continue;
    }
    if (taken.has(slug) || seen.has(slug)) {
      warn(`skipped "${slug}": slug collides with an existing post, page or route`);
      continue;
    }
    const post = mapPost(p);
    if (!post.date || !post.content) {
      warn(`skipped "${slug}": missing date or usable sections`);
      continue;
    }
    seen.add(slug);
    posts.push(post);
  }
  // Oldest first, like the batch files are appended in blogPostsData.js.
  const iso = (p) => new Date(`${p.date} 12:00 UTC`).toISOString();
  posts.sort((a, b) => (iso(a) < iso(b) ? -1 : iso(a) > iso(b) ? 1 : 0));
  fs.writeFileSync(OUT_PATH, render(posts, feed.generatedAt), "utf8");
  log(`wrote ${posts.length} post(s) from ${url} to ${path.relative(ROOT, OUT_PATH)}`);
}

main().catch((e) => {
  console.error("[hq-blog] ERROR:", e && e.stack ? e.stack : e);
  if (process.env.VERCEL_ENV === "production") process.exit(1);
});
