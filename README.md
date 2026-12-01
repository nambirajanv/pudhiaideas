# Portfolio — Nambirajan V

A senior product designer portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS. Ships with placeholder content only — nothing here reflects real projects yet.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Making this yours

Everything content-related lives in one file: **`src/lib/data.ts`**.

- `profile` — name, role, bio, email, resume link, social links
- `stats`, `process` — hero numbers and "How I work" steps
- `skills` — focus areas and tools
- `experience` — work history timeline
- `projects` — case studies, each rendered at `/work/[slug]`

Swap in your real copy there and the site updates everywhere it's used (home page, about page, case study pages, metadata).

### Project covers

Each project's cover is an illustrated UI mockup (`src/components/project-cover.tsx`), chosen by `cover.variant` (`ledger`, `onboarding`, `triage`, `system`) and tinted by `cover.tone` (`violet`, `sage`, `peach`, `slate`; colors in `globals.css`). They adapt to light/dark automatically.

To use a real screenshot instead, add it to `public/` and swap `<ProjectCover />` for `<Image />` in `src/components/project-card.tsx` and `src/app/work/[slug]/page.tsx`.

### Other content

- `profile.headline` — hero headline in three parts; the middle word is set in accent italic
- `profile.availability` — the status pill above the headline
- `stats` — the four impact numbers under the hero
- `process` — the four "How I work" steps
- `project.metrics` — big headline numbers at the top of each case study

### Résumé

`profile.resumeUrl` points to `/resume.pdf`. Add a `resume.pdf` file to `public/` (or update the link) before deploying.

## Structure

```
src/app/            routes (home, about, /work/[slug])
src/components/      header, footer, project card, theme toggle
src/lib/data.ts       all editable content
src/lib/cn.ts          tiny classname helper
src/app/globals.css    color tokens (light/dark) + typography
```

## Design notes

- Typography pairs Fraunces (display/serif headings) with Inter (body/UI).
- Color tokens are defined as CSS variables in `globals.css` for light/dark, with a theme toggle in the header (persisted to `localStorage`).
- Case studies follow a fixed template: hero → meta → cover → overview → narrative sections → outcomes → next project.

## Deploy

Any Next.js host works. For Vercel:

```bash
npm run build
```

then connect the repo at [vercel.com/new](https://vercel.com/new).
