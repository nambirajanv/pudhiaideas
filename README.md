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
- `skills` — focus areas and tools
- `experience` — work history timeline
- `projects` — case studies, each rendered at `/work/[slug]`

Swap in your real copy there and the site updates everywhere it's used (home page, about page, case study pages, metadata).

### Project cover images

Each project currently uses a CSS gradient (`cover.className`) as an image placeholder instead of a real screenshot. To use a real image:

1. Add the image to `public/`
2. Replace the gradient `<div>` in `src/components/project-card.tsx` and `src/app/work/[slug]/page.tsx` with an `<Image />` pointing at it, or add an `image` field to the `Project` type in `data.ts` and swap it in.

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
