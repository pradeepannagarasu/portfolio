# Pradeepan Nagarasu — Founder Portfolio

Personal portfolio website for **Pradeepan Nagarasu**, Founder and CEO of [VoxyDocs](https://voxydocs.com). Live at [pradeepan.dev](https://pradeepan.dev).

The site presents the founder journey, VoxyDocs healthtech platform, milestones, content channels, press recognition, and contact information for investors, care-home pilots, speaking, and media.

## About

**Pradeepan Nagarasu** is a Tamil founder based in London building the emergency medical information layer for UK care homes through VoxyDocs — a live platform giving paramedics and care workers instant access to emergency medical profiles via QR code and NFC sticker. No login. No app. Under 30 seconds.

- **Company:** VoxyDocs (trading name of GEN2Z Ltd, Company No. 16287519)
- **ICO Registration:** ZC143492
- **Location:** London, United Kingdom
- **Contact:** pradeepan@voxydocs.com

## Features

- Founder-focused single-page portfolio with story-led sections
- VoxyDocs product, compliance, and pilot information
- Founder journey timeline and milestones
- Content and social proof (Instagram, YouTube)
- Press and recognition highlights
- FAQ section optimised for SEO and AEO (answer engines)
- JSON-LD schema markup (Person, Organization, WebSite, FAQPage)
- Scroll animations with Framer Motion
- Mobile-first responsive design
- Static export for fast deployment on Cloudflare Pages / Vercel

## Brand Colours

| Colour | Hex       | Usage              |
|--------|-----------|--------------------|
| Navy   | `#002387` | Primary brand      |
| Orange | `#FD7700` | CTAs and accents   |
| Teal   | `#00D4A8` | Highlights         |

## Tech Stack

- **Next.js 14** (App Router, static export)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
```

Static output is generated in the `out/` directory (configured via `output: 'export'` in `next.config.mjs`).

## Project Structure

```
├── app/
│   ├── architecture/       # Legacy route (redirects to homepage focus)
│   ├── globals.css         # Global styles and design tokens
│   ├── layout.tsx          # Root layout, metadata, SEO
│   └── page.tsx            # Homepage (all sections)
├── components/
│   ├── Footer.tsx
│   ├── MotionPrimitives.tsx
│   └── Navigation.tsx
├── public/
│   ├── founder.jpeg        # Founder photo
│   └── _redirects          # Cloudflare redirects
├── next.config.mjs
├── tailwind.config.ts
└── package.json
```

## Site Sections

| Section        | ID            | Description                                      |
|----------------|---------------|--------------------------------------------------|
| Hero           | —             | Name, tagline, CTAs, key metrics                 |
| About          | `#about`      | Founder background and origin story              |
| Founder story  | —             | Care home moment, product decision, journey      |
| VoxyDocs       | `#voxydocs`   | Product facts, compliance, pilot, tech stack     |
| Milestones     | `#milestones` | Founder journey timeline                         |
| Content        | `#content`    | Instagram and YouTube audience                   |
| Ventures       | `#ventures`   | Webloom Network and memoir                       |
| Recognition    | `#recognition`| Press, grants, accelerators, clinical endorsement|
| FAQ            | `#faq`        | SEO/AEO answers                                  |
| Contact        | `#contact`    | Email, LinkedIn, VoxyDocs                        |

## Deployment

### Cloudflare Pages

1. Connect the GitHub repository in Cloudflare Pages.
2. Build command: `npm run build`
3. Build output directory: `out`
4. Ensure `_redirects` in `public/` is included in the build output.

### Vercel

1. Import the repository at [vercel.com](https://vercel.com).
2. Vercel auto-detects Next.js; for static export, output directory is `out`.

## SEO

- **Title:** Pradeepan Nagarasu, Founder and CEO of VoxyDocs
- **Canonical:** https://pradeepan.dev
- **Keywords:** Pradeepan Nagarasu, VoxyDocs, healthtech founder London, emergency medical records QR code, care home technology UK, GEN2Z Ltd
- Schema.org Person, Organization, WebSite, and FAQPage markup included in the homepage

## Links

| Platform   | URL                                              |
|------------|--------------------------------------------------|
| Website    | https://pradeepan.dev                            |
| VoxyDocs   | https://voxydocs.com                             |
| LinkedIn   | https://www.linkedin.com/in/pradeepan-nagarasu   |
| YouTube    | https://www.youtube.com/@iampradeepan            |
| Instagram  | https://www.instagram.com/iampradeepan_/         |
| Webloom    | https://webloom.network                          |

## License

© Pradeepan Nagarasu. All rights reserved.
