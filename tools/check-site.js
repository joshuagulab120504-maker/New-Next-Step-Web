#!/usr/bin/env node
/* =====================================================================
   Site checks. Runs automatically on GitHub for every change (see
   .github/workflows/checks.yml), and you can run it yourself:

     node tools/check-site.js

   It catches the mistakes that would quietly break a page:
   - a missing comma or bracket in any js/ or data/ file
   - an opportunity with a badly written date, type or link
   - a mentor with a topic or area that isn't in MENTOR_TOPICS / MENTOR_AREAS, or a missing photo
   - a page that points at a file that doesn't exist
   - the same file loaded with different ?v= tags on different pages
   - a sitemap entry for a page that doesn't exist
   - a career file (data/careers/) with a wrong id, a broken link to
     another career, a non-https link or a missing part, or career data
     that wasn't rebuilt after an edit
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
const topicIds = (W.MENTOR_TOPICS || []).map((t) => t.id), areaIds = (W.MENTOR_AREAS || []).map((a) => a.id);
if (!topicIds.length) fail("data/mentors.js", "MENTOR_TOPICS list at the bottom is missing");
(W.MENTORS || []).forEach((m, i) => {
  const at = `mentor ${i + 1} ("${m.name || "no name"}")`;
  if (!m.name) fail("data/mentors.js", `${at}: needs a name`);
  if (!(m.help || []).length) fail("data/mentors.js", `${at}: needs at least one topic in help`);
  (m.help || []).forEach((t) => { if (!topicIds.includes(t)) fail("data/mentors.js", `${at}: topic "${t}" isn't in MENTOR_TOPICS (${topicIds.join(", ")})`); });
  if (m.whatsapp && !/^\d{10,15}$/.test(String(m.whatsapp))) fail("data/mentors.js", `${at}: whatsapp should be digits only with the country code, e.g. "5926001234"`);
  (m.area || []).forEach((a) => { const A = (W.MENTOR_AREAS || []).find((x) => x.id === a); if (A && A.topic && !(m.help || []).includes(A.topic)) fail("data/mentors.js", `${at}: area "${a}" only goes with the "${A.topic}" topic`); });
  (m.area || []).forEach((a) => { if (!areaIds.includes(a)) fail("data/mentors.js", `${at}: area "${a}" isn't in MENTOR_AREAS (${areaIds.join(", ")})`); });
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

/* 7. Careers: one file per career in data/careers/, built into data/navi.js
   and data/career-pages/ by tools/build-navi.py */
const warnings = [];
const careerFiles = list("data/careers", ".md").filter((f) => !f.endsWith("README.md"));
const careerIds = new Map();
/* The careers number on the About page matches Navi */
{ const m = read("about.html").match(/data-careers="(\d+)"[^>]*>(\d+)</);
  if (m && (+m[1] !== careerFiles.length || +m[2] !== careerFiles.length)) fail("about.html", `says ${m[2]} careers but Navi has ${careerFiles.length}: update the number (and data-careers) in the numbers strip`); }
const STOPS = ["Forms 1–3", "Forms 4–5", "Form 6", "After school", "University", "First job"];
for (const file of careerFiles) {
  const text = read(file);
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!fm) { fail(file, "is missing the --- id: ... --- block at the top"); continue; }
  const meta = Object.fromEntries([...fm[1].matchAll(/^(\w+):\s*(.*)$/gm)].map((m) => [m[1], m[2].trim()]));
  const want = "career-" + path.basename(file, ".md");
  if (meta.id !== want) fail(file, `id should be "${want}" to match the file name (it says "${meta.id || "nothing"}")`);
  if (careerIds.has(meta.id)) fail(file, `has the same id as ${careerIds.get(meta.id)}`);
  careerIds.set(meta.id, file);
  if (!/^## .+/m.test(text)) fail(file, "needs a \"## Career name\" heading");
  for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const url = m[1];
    if (!/^(https:\/\/|#career-|#bucket-)/.test(url)) fail(file, `link "${url}" should start with https://`);
  }
  if (meta.format === "2") {
    for (const label of ["What they do", "Where you'd work", "Expected pay", "Years of study"])
      if (!new RegExp(`^\\*\\*${label}:\\*\\*`, "m").test(text)) fail(file, `is missing the "**${label}:**" line`);
    for (const stop of STOPS)
      if (!new RegExp(`^### ${stop}`, "m").test(text)) fail(file, `is missing the "### ${stop}" stop`);
    for (const label of ["Expected pay", "Years of study"]) {
      const line = (new RegExp(`^\\*\\*${label}:\\*\\*(.*)$`, "m").exec(text) || [])[1] || "";
      if (line && !/not confirmed/i.test(line) && !/Source:\s*\[[^\]]+\]\(https:\/\/[^)]+\)\s*$/.test(line))
        fail(file, `"${label}" needs "Source: [label](https://...)" at the end, or "Not confirmed yet."`);
    }
    const checked = Date.parse(meta.checked || "");
    if (!checked) fail(file, `needs a "checked:" date at the top, like "checked: 19 December 2026"`);
    else if (Date.now() - checked > 365 * 864e5) warnings.push(`${file}: last checked ${meta.checked}, over a year ago. Time to recheck its sources.`);
  }
}
for (const file of careerFiles)
  for (const m of read(file).matchAll(/\]\(#(career-[^)]+)\)/g))
    if (!careerIds.has(m[1])) fail(file, `links to #${m[1]}, but there's no career with that id`);
if (W.NAVI && W.NAVI.profiles) {
  const built = new Set(W.NAVI.profiles.map((p) => p.id));
  const missing = [...careerIds.keys()].filter((id) => !built.has(id));
  const extra = [...built].filter((id) => !careerIds.has(id));
  if (missing.length || extra.length)
    fail("data/navi.js", `is out of date with data/careers/ (run: python3 tools/build-navi.py)`);
  for (const id of built)
    if (!exists(`data/career-pages/${id.slice(7)}.json`)) fail("data/career-pages", `has no file for ${id} (run: python3 tools/build-navi.py)`);
}

/* 6. Sitemap */
if (exists("sitemap.xml")) {
  for (const m of read("sitemap.xml").matchAll(/<loc>https:\/\/www\.nextstepgy\.org\/([^<]*)<\/loc>/g)) {
    const p = m[1].replace(/\/$/, "") || "index";
    if (!exists(p + ".html") && !exists(p)) fail("sitemap.xml", `lists "/${m[1]}", but there's no ${p}.html`);
  }
}

warnings.forEach((w) => console.log("! " + w));
if (errors.length) {
  console.error(`✗ ${errors.length} problem${errors.length > 1 ? "s" : ""} found:\n`);
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}
console.log(`✓ All checks passed (${scripts.length} scripts, ${pages.length} pages, ` +
  `${(W.OPPORTUNITIES || []).length} opportunities, ${(W.MENTORS || []).length} mentors, ${careerFiles.length} careers).`);
