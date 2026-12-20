# omarreda.dev

Portfolio of **Omar Reda**, senior full stack developer (React, Node.js, TypeScript) in Cairo, open to relocating to Germany, the Netherlands or Portugal.

Before software I worked as an architectural site engineer, so the site is laid out like a set of construction drawings: each section is a numbered sheet, and the footer carries a title block.

Live: https://omarreda.dev

## Pages

- `/` — home: hero, selected work, practice, about, contact
- `/work/jira-templates` — case study of Epic & Issue Templates, Recurring Tasks for Jira (Cloud Fortified Atlassian Marketplace app)
- `/cv` — printable CV, built from the same content as the site (use "Save as PDF")

## Stack

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- `next/og` for the link preview image, plus `sitemap.ts` and `robots.ts`
- Deployed on Vercel

## Editing content

All text lives in `src/content/profile.ts`: jobs, projects, the case study, skills and education. The CV page and the home page both read from it, so a change there updates both.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploying

Vercel builds every push. The custom domain `omarreda.dev` is added under the Vercel project's Settings → Domains, with the DNS records Vercel shows set at the registrar.
