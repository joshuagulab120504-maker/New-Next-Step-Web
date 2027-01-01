# Next Step Guyana website

A plain HTML/CSS/JavaScript site. There's no build step and no database. Open `index.html` in a browser to see it.

## What to edit

| To change… | Edit this file |
|---|---|
| Mentors (add, remove, update, contact details) | `data/mentors.js` |
| Q&A events (announce, add join or register links, add recordings) | `data/sessions.js` |
| News articles on the About page | `data/news.js` |
| Community counter on the home page | `community` at the top of `js/site.js` |
| "What’s your next step?" links on the home page | the `feats` list in `index.html` |
| Videos and handbooks (PDFs go in `/handbooks`) | `data/resources.js` (after adding a video, run `node tools/build-video-pages.js`). The helpful links in that file aren't shown on the site right now. |
| Event brochure page (images and PDF in `/brochure`) | `brochure.html` |
| Explore careers (in Navi) | the career's own file in `data/careers/`, then rebuild (see below) |
| Explore careers stream subject lists | `STREAM_SUBJECTS` near the top of `js/navi.js` |
| Email, WhatsApp, Instagram, TikTok links | top of `js/site.js` |
| Pre-form before a mentor chat (Tally/Google Form link) | `mentorForm` at the top of `js/site.js` |
| Opportunities page (scholarships, competitions, awards and their deadlines; past ones hide themselves) | `data/opportunities.js`: change `UPDATED` to today, then add blocks. See the steps at the top of the file. |
| About / FAQ wording | `about.html`, `faq.html` |
| Menu (which pages appear, in what order) | `PAGES` near the top of `js/site.js` |
| Colours and fonts | top of `css/style.css` |

Each data file has instructions at the top. Copy an existing `{ ... }` block, paste it below, and change the details. Watch the commas: every block ends with `},` except it's fine on the last one too.

**Events sort themselves.** Anything dated today or later shows as Upcoming, and past events move down to "Past events" automatically. Add a `recording` link after an event and it gets a "Watch recording" button.

## Navi

`navi.html` opens on the **Welcome to Navi!** card with three options:

- **Explore careers** opens the career search on the same page. Students search a career or pick a CSEC stream to see the subjects and steps to get there.
- **Subject reviews** shows "Coming January 2027" until the Subject Explorer launches.
- **Resources** goes to `resources.html` (videos and handbooks).

Resources keeps "Navi" highlighted in the menu (see `here` near the top of `js/site.js`). Career links look like `navi#career-doctor`.

### Explore careers data

The Career Pathways Guide lives in `data/careers/`, one file per career (for example `data/careers/teacher.md`). `data/careers/README.md` holds the guide's introduction, subject rules and checklist.

To fix or add a career:

1. Edit its file in `data/careers/` (or copy one to add a new career; the `id:` at the top must be `career-` plus the file name).
2. Rebuild Navi's data:

```
python3 tools/build-navi.py
```

This rewrites `data/navi.js` (a small index of names, groups and streams) and `data/career-pages/` (one small file per career, loaded only when a student opens it). Commit everything and the site updates. Don't edit those generated files by hand; the next rebuild would overwrite them. GitHub checks every change and tells you if you forgot to rebuild.

Which careers fit each stream is worked out from the CSEC subjects each career recommends.

**Two career formats.** Most careers still use the original format (labelled lines such as `**Forms 1–3:**`). Careers being rewritten use the new format, marked `format: 2` at the top: key facts (`**What they do:**`, `**Where you'd work:**`, `**Expected pay:**`, `**Years of study:**`), then six stops (`### Forms 1–3`, `### Forms 4–5 · CSEC`, `### Form 6 · CAPE (optional)`, `### After school · Training`, `### University (step up)`, `### First job`). Under each stop, the first **bold** line is the short summary and the paragraph after it is the full detail. Copy `data/careers/teacher.md` as a template. Pay and years end with `Source: [label](https://...)`, or say `Not confirmed yet.` and the page asks students to help.

**The whole guide as one file** (to print or share): `python3 tools/build-navi.py --guide guide.md`

**Link checks.** Every Monday GitHub opens every link in the careers and opportunities and emails you if any break (Actions → Weekly link check; you can also run it by hand there).

## Photos

- **Mentor photos** go in `/photos`, named as listed in `data/mentors.js` (e.g. `photos/joshua-gulab.jpg`). Square-ish JPGs, at least 400px wide. If a photo is missing, the card shows the mentor's initials instead.
- **The home page hero** is the starry-night students artwork in `assets/hero.*`.
- **Every other page header** uses `assets/page-head*`, a banner-sized crop of the night-sky art. The Navi welcome card uses the full image, `assets/navi-sky.*`.

## Putting it online

The site runs on **Cloudflare Workers** (static assets), connected to this GitHub repository. Any change saved to `main` (for example, edit a file on github.com and click **Commit changes**) is deployed automatically by Cloudflare's **Workers Builds** within a minute or two. You can watch it under **Workers & Pages → new-next-step-web → Deployments**.

**If a deploy fails at the last step** ("unknown error" on the deployments step, even though the files uploaded): open **Deployments**, find the newest version at the top, open its **⋯** menu and choose **Promote version**. That makes it live.

## Checks

`tools/check-site.js` checks for the mistakes that would quietly break a page:

- a missing comma in a data file
- an opportunity with a badly written date
- a mentor topic that isn't in `TOPICS`
- a link to a file that doesn't exist
- mismatched `?v=` tags

GitHub runs it on every change (`.github/workflows/checks.yml`) and emails you if it fails. You'll also see a ✗ next to the commit. To run it yourself:

```
node tools/check-site.js
```

## Making bigger changes

Small data edits (a new opportunity, mentor or event) can go straight to `main`. For design or code changes, work on a branch and open a pull request. The checks run on the pull request, and nothing goes live until it's merged. Merged branches are deleted automatically.

## Old links keep working

The `_redirects` file sends your old Google Sites addresses (like `/home`, `/view-our-mentors/...` and `/about-us`) to the matching new pages, so links people already shared still work. Cloudflare reads this file automatically.

## Using nextstepgy.org

In Cloudflare, add `nextstepgy.org` as a domain and switch its nameservers (at the company where the domain was bought) to the two Cloudflare gives you. Once it is active, open the Worker (**Workers & Pages → new-next-step-web → Settings → Domains & Routes**) and add both `nextstepgy.org` and `www.nextstepgy.org`.

## Video share links

Each video's **Share** button sends a link like `nextstepgy.org/v/VIDEOID`. That small page gives WhatsApp, Instagram and iMessage the video's own thumbnail and title for the link preview, then sends people to the video on Resources.

After adding or changing a video in `data/resources.js`, rebuild those pages and commit the `v/` folder:

```
node tools/build-video-pages.js
```

If you forget, the link still works (it opens the video), but the preview shows the site's default picture.

## Security settings

- `_headers` adds security headers to every page (HTTPS-only, no framing by other sites, a content policy that only allows this site, YouTube, the Tally mentor form and Cloudflare's visitor stats). If you ever add something that loads from another website, add that site to the `Content-Security-Policy` line or it will be blocked.
- `wrangler.jsonc` tells Cloudflare to show `404.html` for addresses that don't exist.
- `.assetsignore` keeps behind-the-scenes files (this README, `tools/`, `.github/`, editor notes) off the public website.

## Search engines

- `sitemap.xml` lists every page for Google and Bing; `robots.txt` points them to it. If you add a new page, add a `<url>` line for it in `sitemap.xml` and a `<link rel="canonical">` in its `<head>` (copy from another page).
- Each page names its official address with `<link rel="canonical">` (the www.nextstepgy.org version), so the site isn't treated as duplicates at nextstepgy.org and the workers.dev address.
- The home page carries the organisation's name, logo and social links for Google in an `application/ld+json` block.
- To get listed faster: submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Making sure visitors see updates

Each page loads its style and script files with a version tag, e.g. `css/style.css?v=20261217b`.
After changing any file in `css/`, `js/` or `data/`, change that tag on every page (any new value works,
such as today's date) so browsers fetch the new copy instead of an old saved one.
