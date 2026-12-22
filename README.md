# Pradeepan Nagarasu — Engineering Portfolio

Personal portfolio for **Pradeepan Nagarasu**, a London-based software engineer and product builder. Live at [pradeepan.dev](https://pradeepan.dev).

## Identity

**Software Engineer | Applied AI & Automation | Cloud & Product Engineering**

- Location: London, United Kingdom
- Email: pradeepan@voxydocs.com
- Flagship product: [VoxyDocs](https://voxydocs.com)

## Site structure

- `/` — homepage with about, stack, work, lab, experience, volunteering, education and contact
- `/work/[slug]/` — case studies for VoxyDocs, VoxyNotes, ReliefRelay, Webloom, YouTube workflows and blog publishing
- `/cv/` — public professional CV with print/save PDF
- `/writing/` — upcoming engineering notes
- `/architecture/` — retained route that points to writing

## Features

- Editorial dark interface with restrained lime accent
- Founder portrait and engineering ecosystem diagram
- Interactive stack filters, lab workflows and engineering stages
- Case studies with live product screenshots and accuracy notes
- Contact form with validation that opens email
- SEO metadata, Open Graph, Person/WebSite schema, sitemap and robots

## Tech stack

- Next.js 14 App Router with static export
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide icons

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
```

Static output is written to `out/`.

## Deployment

Cloudflare Pages:

1. Build command: `npm run build`
2. Output directory: `out`
3. Keep `public/google472fad71b1026154.html` for Search Console verification

## Accuracy

The site uses the December 2026 technical CV and live product pages as source material. It avoids unverified employment, fabricated articles, NHS adoption claims and inflated automation language. Conflicting project-count figures are not published as a single number.

## License

© Pradeepan Nagarasu. All rights reserved.
