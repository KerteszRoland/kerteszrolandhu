# Roland Kertesz Portfolio

One-page multilingual portfolio built with TanStack Start, Tailwind CSS v4, and shadcn/ui.

## Features

- Locale routes: `/en` and `/hu`
- Root redirect from `/` to `/en`
- Reusable shadcn/ui components
- Structured bilingual content model
- Vercel-ready build setup

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
```

## Key Files

- App shell: `src/routes/__root.tsx`
- Locale page: `src/routes/$locale.index.tsx`
- i18n config: `src/lib/i18n/config.ts`
- Dictionaries: `src/lib/i18n/dictionaries/en.ts`, `src/lib/i18n/dictionaries/hu.ts`
- Portfolio content: `src/content/portfolio.ts`
- Sections: `src/components/portfolio/*`

## Content Updates

- Update EN/HU text in dictionary files.
- Update personal and project data in `src/content/portfolio.ts`.
- Replace CV link in `src/content/portfolio.ts` (`cvLink`) with your real file URL.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the project in Vercel.
3. Framework preset: `Vite`.
4. Build command: `npm run build`.
5. Output directory: `dist/client`.

No environment variables are required for the current version.
