# MAINTENANCE & LONGEVITY GUIDE

This portfolio and living CV are built as a zero-backend static site powered by **Astro + TypeScript + Tailwind CSS v4**. Every piece of personal content lives in `src/content/` and is validated at build time via Zod schemas in `src/content.config.ts`. You should never need to edit UI components to update your work, CV, or writing.

---

## 1. Local Development & Verification Commands

```powershell
# Start local dev server (http://localhost:4321)
npm run dev

# Run strict TypeScript + Zod schema validation + production build
npm run build

# Preview the production static output locally
npm run preview
```

Always run `npm run build` before deploying—Zod will fail fast if any frontmatter field or JSON property is malformed.

---

## 2. First-Time Setup: Filling `[TODO]` Placeholders

Search the `src/content/` folder for `[TODO` to find every unverified placeholder:
1. **`src/content/profile/main.json`** — Add your contact `email`, `github` URL, and optional `linkedin` URL.
2. **`astro.config.mjs`** — Update `site` if you connect a custom domain (e.g., `https://yourdomain.com`). This automatically updates canonical URLs, OpenGraph URLs, `/sitemap-index.xml`, `/robots.txt`, and `/rss.xml`.
3. **`src/content/projects/*.mdx`** — Add repository URLs, verified dates, and measured benchmark numbers when ready.
4. **`src/content/trajectory/entries.json`** & **`src/content/honors/entries.json`** — Fill in exact years or competition placements.

---

## 3. Adding a New Project or Engineering Case Study (< 2 Minutes)

Create a new `.mdx` file inside `src/content/projects/`, for example `src/content/projects/my-new-system.mdx`:

```markdown
---
title: "System Name"
tagline: "One-line technical description"
summary: "2–3 sentence technical overview shown on cards and RSS."
status: "Active" # Active | Shipped | Research | Experiment | Concept
period: "2027 — Present"
role: "Architect & Engineer"
domains:
  - "Local AI"
  - "Systems Engineering"
stack:
  - "C++"
  - "CUDA"
  - "Python"
featured: true       # true = featured card on homepage; false = compact index
order: 1             # Lower numbers appear first
showOnCv: true       # Automatically includes this entry on /cv
cvOrder: 1           # Optional custom ordering on /cv
cvBullets:
  - "Concise single-line engineering outcome for the printable CV."
  - "Second measurable architecture or performance bullet."
architectureLayers:
  - layer: "Core Engine"
    detail: "What this layer does."
metrics:
  - "Verified latency or throughput measurement."
links:
  - label: "GitHub"
    url: "https://github.com/..."
---

## Problem
...

## System Architecture
...

## Technical Trade-offs
...

## Outcomes & Artifacts
...
```

Saving the file automatically updates `/`, `/projects`, `/projects/my-new-system`, `/cv`, `/rss.xml`, and the `Cmd+K` command palette.

---

## 4. Publishing a Technical Note or Writeup (Obsidian-Compatible)

Drop any `.md` or `.mdx` file into `src/content/writing/` with standard YAML frontmatter:

```markdown
---
title: "Benchmarking Quantized GGUF Models on Consumer Hardware"
date: 2027-01-15
summary: "Methodology and measurements comparing Q4_K_M vs Q8_0 throughput in llama-server."
tags:
  - "local-ai"
  - "benchmarks"
draft: false
---

Write your note in standard Markdown. Set `draft: true` while editing to hide it from builds.
```

---

## 5. Updating Trajectory, Honors, Stack, Publications, or `/now`

| What You Want to Update | File to Edit |
| :--- | :--- |
| **Education, Internships, Research Roles, Leadership** | `src/content/trajectory/entries.json` (set `kind` to `"Education"`, `"Leadership"`, `"Research"`, or `"Experience"`) |
| **Olympiads, Hackathons, Fellowships, Awards, Languages** | `src/content/honors/entries.json` |
| **Technical Stack Groups** | `src/content/skills/groups.json` |
| **Research Papers, Preprints, Talks** | `src/content/publications/entries.json` (section auto-appears on `/` and `/cv` once non-empty) |
| **Current Focus (`/now`)** | `src/content/now/current.md` |

---

## 6. Exporting a Fresh ATS-Friendly PDF CV

Because `/cv` renders directly from `src/content/*`, your resume never drifts from your portfolio:
1. Open `/cv` in Chrome, Edge, or Firefox (locally via `npm run preview` or on your live site).
2. Click **Print / Save PDF** (or press `Ctrl+P` / `Cmd+P`).
3. Choose **Destination: Save as PDF**, Paper size **A4** (or Letter), Margins **Default**, and uncheck **Headers and footers**.
4. Save the resulting monochrome, single-column, text-selectable PDF.

---

## 7. Deployment (Zero-Maintenance Static Hosting)

The production build outputs pure static files into `dist/`.

- **GitHub Pages (current setup — `gh-pages` branch):** This site deploys static output from `dist/` (including `public/.nojekyll`) to the `gh-pages` branch and serves `https://navdeesh-official.github.io`. To redeploy after editing content:
  ```powershell
  npm run build
  # Commit and push dist/ contents to the gh-pages branch
  ```
- **Optional GitHub Actions auto-deploy:** If your GitHub token has the `workflow` scope (`gh auth refresh -s workflow`), add `.github/workflows/deploy.yml` using `actions/checkout@v4`, `actions/setup-node@v4` (Node 22), `npm ci`, `npm run build`, `actions/upload-pages-artifact@v3` (`./dist`), and `actions/deploy-pages@v4`, then switch **Settings → Pages → Source** to **GitHub Actions**.
- **Cloudflare Pages / Vercel / Netlify:** Connect the repository with build command `npm run build` and output directory `dist`. Zero server configuration required.
