#!/usr/bin/env node
/* =====================================================================
   Site checks. Runs automatically on GitHub for every change (see
   .github/workflows/checks.yml), and you can run it yourself:

     node tools/check-site.js

   It catches the mistakes that would quietly break a page:
   - a missing comma or bracket in any js/ or data/ file
   - an opportunity with a badly written date, type or link
   - a mentor with a topic that isn't in TOPICS, or a missing photo
   - a page that points at a file that doesn't exist
   - the same file loaded with different ?v= tags on different pages
   - a sitemap entry for a page that doesn't exist
   No packages needed: plain Node 18 or newer.
   ===================================================================== */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const errors = [];
const broken = new Set(); /* files that don't parse; their contents aren't checked further */
const fail = (file, msg) => errors.push(`${file}: ${msg}`);
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));
const list = (dir, ext) =>
  fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith(ext)).map((f) => (dir === "." ? f : `${dir}/${f}`));

/* 1. Every script parses */
const scripts = [...list("js", ".js"), ...list("data", ".js"), ...list("tools", ".js")];
for (const file of scripts) {
  try {
    new vm.Script(read(file), { filename: file });
  } catch (e) {
    fail(file, `won't run: ${e.message} (check for a missing comma, quote or bracket)`);
    broken.add(file);
  }
}

/* 2. Load the data files the way a browser would, into one window */
const sandbox = { window: {} };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);
for (const file of list("data", ".js")) {
  try {
    vm.runInContext(read(file), sandbox, { filename: file });
  } catch (e) {
    /* a parse error was already reported above */
  }
}
const W = sandbox.window;

/* 3. Opportunities */
const isDate = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ""));
  if (!m) return false;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
};
const TYPES = ["Scholarship", "Competition", "Award", "Programme", "Event", "Study", "Exams"];
if (!broken.has("data/opportunities.js") && !isDate(W.OPPORTUNITIES_UPDATED)) {
  fail("data/opportunities.js", `UPDATED should be a date like "2027-01-31", not "${W.OPPORTUNITIES_UPDATED}"`);
}
(W.OPPORTUNITIES || []).forEach((o, i) => {
  const at = `opportunity ${i + 1} ("${o.title || "no title"}")`;
  if (!isDate(o.date)) fail("data/opportunities.js", `${at}: date should look like "2027-01-31", not "${o.date}"`);
  if (!o.title) fail("data/opportunities.js", `${at}: needs a title`);
  if (!o.what) fail("data/opportunities.js", `${at}: needs a "what" line`);
  if (!TYPES.includes(o.type)) fail("data/opportunities.js", `${at}: type must be one of ${TYPES.join(", ")}`);
  if (!/^https:\/\//.test(o.link || "")) fail("data/opportunities.js", `${at}: link should start with https://`);
});

/* 4. Mentors */
const topics = W.TOPICS || [];
(W.MENTORS || []).forEach((m, i) => {
  const at = `mentor ${i + 1} ("${m.name || "no name"}")`;
  if (!m.name) fail("data/mentors.js", `${at}: needs a name`);
  (m.topics || []).forEach((t) => {
    if (!topics.includes(t)) fail("data/mentors.js", `${at}: topic "${t}" isn't in the TOPICS list at the bottom`);
  });
  if (m.photo && !exists(m.photo)) fail("data/mentors.js", `${at}: photo "${m.photo}" isn't in the repo`);
});

/* 5. Pages: local files exist, and each file has one ?v= tag across the site */
const pages = [...list(".", ".html"), ...list("v", ".html")];
const versions = {}; /* file -> { tag: [pages] } */
for (const page of pages) {
  /* Ignore code inside <script> blocks; only real attributes count */
  const html = read(page).replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/g, "$1</script>");
  const refs = [...html.matchAll(/\b(?:src|href)="([^"#]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:|\/\/|#)/.test(ref)) continue;
    const [file, query] = ref.split("?");
    let rel = file.replace(/^\//, "");
    if (!rel) continue;
    const base = path.dirname(page) === "." ? "" : path.dirname(page) + "/";
    if (!ref.startsWith("/")) rel = path.normalize(base + rel);
    /* Cloudflare serves /about as about.html */
    if (!exists(rel) && !exists(rel + ".html") && !exists(path.join(rel, "index.html"))) {
      fail(page, `points at "${ref}", which doesn't exist`);
    }
    const v = /(?:^|&)v=([^&]+)/.exec(query || "");
    if (v && /\.(css|js)$/.test(rel)) {
      ((versions[rel] = versions[rel] || {})[v[1]] = versions[rel][v[1]] || []).push(page);
    }
  }
}
for (const [file, tags] of Object.entries(versions)) {
  if (Object.keys(tags).length > 1) {
    const detail = Object.entries(tags).map(([t, p]) => `?v=${t} on ${p.join(", ")}`).join("; ");
    fail(file, `loaded with different version tags (${detail}). Use the same tag on every page.`);
  }
}

/* 6. Sitemap */
if (exists("sitemap.xml")) {
  for (const m of read("sitemap.xml").matchAll(/<loc>https:\/\/www\.nextstepgy\.org\/([^<]*)<\/loc>/g)) {
    const p = m[1].replace(/\/$/, "") || "index";
    if (!exists(p + ".html") && !exists(p)) fail("sitemap.xml", `lists "/${m[1]}", but there's no ${p}.html`);
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem${errors.length > 1 ? "s" : ""} found:\n`);
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}
console.log(`✓ All checks passed (${scripts.length} scripts, ${pages.length} pages, ` +
  `${(W.OPPORTUNITIES || []).length} opportunities, ${(W.MENTORS || []).length} mentors).`);
