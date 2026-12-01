# GIBS Brand &amp; Content Style Guide

A living, in-browser reference for the GIBS Digital Education team: voice and tone, writing rules, capitalisation, numbers and currency, colour and type, components, Aspire conventions, accessibility (UDL 3.0 and WCAG 2.2 AA), AI in courses, and a working Toolkit.

**Live:** https://gibs-de-styleguide.netlify.app
**Version:** 2.0, 1 December 2026, aligned with the GIBS Interactive Build Checklist v6 and SOPs 15 and 16.

---

## Where this guide sits

| Document | Governs |
|----------|---------|
| This style guide | Voice, writing, brand application, Aspire naming, template copy |
| Interactive Build Checklist v6 | How every HTML interactive is built. **Where the two differ on a build question, the checklist governs.** |
| SOP 00 | The SOP register, versioning and the June and December review |
| SOP 15 + AI Learning Bot Build Standard v1.1 | AI learning bots and course mentors |
| SOP 16 (draft, awaiting sign-off) | AI-generated images in any course material |
| FAC-G001 and the LLM assessment policy | Learner use of AI in assessments |

The guide's **Standards &amp; Governance** tab carries the full table, the order of precedence, roles and the version history. Keep rules in one place: if a rule belongs to the checklist or an SOP, the guide points to it rather than copying it.

---

## What's in here

| Path | What it is |
|------|------------|
| `index.html` | The style guide. **This is the deployed site.** Edit this. |
| `assets/styles.css` | All styling (design tokens, type, components, tools). |
| `assets/guide.js` | Side navigation (ARIA tabs, roving tabindex), mobile menu, reveal cards, accordion and tab demos. |
| `assets/tools.js` | Toolkit: spelling and dash checker, approved-word register, reword, idea generator, AI build prompt, team notes. |
| `standalone.html` | A self-contained single-file copy (everything inlined) for offline use or emailing. Regenerate it after any change (see below). |
| `netlify/functions/reword.mjs` | Serverless function that powers **Reword with AI**. |
| `netlify/functions/notes.mjs` | Serverless function for **per-tab team notes**. |
| `package.json` | Declares the `@netlify/blobs` dependency used by the notes function. |
| `netlify.toml` | Netlify config (publish folder and functions directory). |

> **Editing tip:** `index.html` loads the three files in `assets/`. Make your changes there, commit and push; Netlify redeploys automatically. No build step. Any change to a rule needs a version note in the Standards &amp; Governance tab and, for new or changed rules, Digital Education Manager sign-off.

### Regenerating `standalone.html`

```bash
python3 tools/build_standalone.py
```

The script inlines `assets/styles.css`, `assets/guide.js` and `assets/tools.js` into a copy of `index.html`. Reword and Team notes need the Netlify functions, so they show their "not connected" state offline; everything else works.

---

## House rules this guide's own code follows

The guide models the checklist it points to, so its own code follows the same rules: two-layer teal focus rings, 8px buttons with 44px targets, real `<button>` elements, roving tabindex with arrow, Home and End keys, a skip link to one `<main>`, `prefers-reduced-motion` respected, no text below 4.5:1 contrast, and no em or en dashes in any copy or comment.

---

## The Toolkit

- **UK/SA spelling and dash checker:** flags US spellings, every em and en dash, jargon and AI-tells. Runs in the browser.
- **GIBS approved words:** house-style register (for example *self-reflection*). Saved in the browser; export the JSON and send it to the Standards Owner to add a word for everyone.
- **Reword with AI:** rewrites a paragraph to GIBS conventions *(requires the Netlify function)*. Sends text to the Anthropic API, so it is for course copy only: never learner names, marks, submissions or personal information.
- **HTML interactive idea generator:** suggests a UDL and WCAG 2.2 aligned interaction with its save-and-print tier, plus a ready-to-paste AI build prompt written against Checklist v6.

---

## Deploying

Netlify serves the repo root (`publish = "."`) and runs functions from `netlify/functions/`. Connect the repo (Site, Build &amp; deploy, Link repository), leave the build command blank and set the publish directory to `.`. Every push to the main branch redeploys.

## Enabling "Reword with AI"

The reword tool calls `/.netlify/functions/reword`, which talks to the Anthropic API server-side so the key is never exposed in the page.

1. **Add the key:** Netlify, Site configuration, Environment variables:
   - `ANTHROPIC_API_KEY` = your Anthropic API key *(mark as Secret)*
   - *(optional)* `CLAUDE_MODEL` = a model id to override the default (`claude-sonnet-5-5`). The v1 default, `claude-3-5-sonnet-latest`, has been retired.
2. **Deploy:** push to the repo (or Deploys, Trigger deploy).
3. **Test:** open the site, Toolkit, Reword with AI, paste a passive sentence, choose Make active, then Reword.

Until the function and key are in place, the Reword tool shows a "not connected yet" message and everything else keeps working.

## Enabling "Team notes"

The notes drawer lets the team leave questions and suggestions on each tab. **Reading is open to everyone; posting, resolving and deleting need a shared passcode.** Notes are stored in Netlify Blobs via `netlify/functions/notes.mjs`.

1. **Add the passcode:** `NOTES_PASSCODE` = your team passcode *(mark as Secret)*.
2. **Blobs:** enabled automatically; `@netlify/blobs` is declared in `package.json`.
3. **Deploy**, then open the site: a **Notes** button appears bottom right.

> **v2.0 fix:** in v1 every note was saved against the Overview tab, whichever tab you were on, because the notes code looked for the old top-bar tabs. Notes now attach to the tab you're on. Notes posted before v2.0 still show under Overview.

### Local development (optional)

```bash
npm i -g netlify-cli
netlify dev
```

Set `ANTHROPIC_API_KEY` in a local `.env` (do **not** commit it). `.env` and any secrets should be git-ignored. Never put the API key in `index.html` or any committed file.

---

## House conventions (summary)

- **Spelling:** UK / South African English (organise, programme, colour, centre).
- **Dashes:** no em or en dashes anywhere. Use a comma, full stop, colon or "and"; write "to" for ranges (16 to 24px).
- **Capitalisation:** Title Case for course, module and page titles; sentence case for in-page headings and body. Never ALL CAPS.
- **Numbers:** words for one to nine, numerals for 10 and above; numerals for marks, %, times, dates, steps and money. Rand uses a space: **R100 000**.
- **LMS name:** Aspire (the GIBS name for Blackboard Ultra). Blackboard Ally keeps its product name.
- **Voice:** warm, human, plain, credible. No jargon or AI-tells.

## Notes

- Fonts: the guide uses **Arial** as the on-screen fallback for the licensed **Jubilat** (display) and **Metric** (body). HTML interactives use Arial, Helvetica, sans-serif only (Checklist v6).
- Accessibility is the baseline, not an extra: WCAG 2.2 AA contrast, alt text and visible captions, keyboard operability, captions on video.
