# navdeesh-official.github.io

Personal engineering portfolio and single-source-of-truth living CV for **Navdeesh**, built as a zero-backend static site with **Astro 5**, **TypeScript**, **Tailwind CSS v4**, and **Zod**-validated content collections.

- **Live site:** [https://navdeesh-official.github.io](https://navdeesh-official.github.io)
- **Living CV / PDF:** [https://navdeesh-official.github.io/cv](https://navdeesh-official.github.io/cv)
- **Now:** [https://navdeesh-official.github.io/now](https://navdeesh-official.github.io/now)
- **RSS:** [https://navdeesh-official.github.io/rss.xml](https://navdeesh-official.github.io/rss.xml)

## Local Development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check && astro build -> dist/
npm run preview   # Preview production output locally
```

## Updating Content

All personal data lives under `src/content/` and is validated at build time via `src/content.config.ts`:

- `src/content/profile/main.json` — identity, stage, email, links
- `src/content/projects/*.mdx` — engineering case studies (automatically reflected on `/`, `/projects`, `/cv`, `/rss.xml`, and `Cmd+K`)
- `src/content/trajectory/entries.json` — education and leadership
- `src/content/honors/entries.json` — verified CTFs, hackathons, and awards
- `src/content/skills/groups.json` — technical stack groups
- `src/content/now/current.md` — current focus (`/now`)
- `src/content/writing/*.md` — Markdown/MDX technical notes (`/writing` and `/rss.xml`)

See [MAINTENANCE.md](./MAINTENANCE.md) for detailed instructions and PDF export tips.
