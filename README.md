# Portfolio — Nambirajan

A senior product designer portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS. Content: Volkswagen (CARIAD) service booking and Sam's Club Mexico order tracking & returns case studies.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

Everything content-related lives in one file: **`src/lib/data.ts`**.

- `profile`: name, headline, intro, bio, portrait, email, plus optional `linkedinUrl` and `resumeUrl`. Buttons and links for these appear automatically once set.
- `stats`, `lessons`, `community`: home page sections
- `experience`, `education`, `beyondWork`: About page
- `projects`: case studies, each rendered at `/work/[slug]`. Sections can include `images` with captions.

Images live in `public/images/` (WebP, ~1600px wide). To add one, drop the file there and reference it with its `width` and `height`.

### Résumé and LinkedIn

Add `resume.pdf` to `public/` and set `profile.resumeUrl = "/resume.pdf"`. Set `profile.linkedinUrl` to your profile URL.

## Structure

```
src/app/            routes (home, about, /work/[slug])
src/components/      header, footer, project card, theme toggle
src/lib/data.ts       all editable content
src/lib/cn.ts          tiny classname helper
src/app/globals.css    color tokens (light/dark) + typography
```

## Design notes

- On Vercel, `metadataBase` uses `VERCEL_PROJECT_PRODUCTION_URL` automatically.
- Typography pairs Fraunces (display/serif headings) with Inter (body/UI).
- Color tokens are defined as CSS variables in `globals.css` for light/dark, with a theme toggle in the header (persisted to `localStorage`).
- Case studies follow a fixed template: hero → meta → cover → overview → narrative sections → outcomes → next project.

## Deploy

Any Next.js host works. For Vercel:

```bash
npm run build
```

then connect the repo at [vercel.com/new](https://vercel.com/new).
