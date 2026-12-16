# Anuj Yadav — Portfolio

Personal portfolio site. Next.js 14 (App Router), React 18, TypeScript and Tailwind CSS. No database, no API keys.

Live: https://anuj-yadav-portfolio.vercel.app

## Run locally

```bash
npm install
npm run dev        # http://localhost:4960
npm run build      # production build
```

## Edit content

All text (profile, experience, projects, skills, education) is in `lib/content.ts`.

- A project with `image` shows a screenshot from `public/projects/`.
- A project with `visual` (`commerce`, `analytics`, `chat`, `cms`, `jobs`) shows a drawn UI preview (`components/ProjectVisual.tsx`).
- `live` and `github` are optional; buttons only appear when they are set.
- The résumé download is `public/Anuj-Yadav-Resume.pdf`.

## Deploy

Import the folder into Vercel (framework: Next.js) or run `npx vercel deploy --prod`.
Optionally set `NEXT_PUBLIC_SITE_URL` to the final domain for social-share links.
