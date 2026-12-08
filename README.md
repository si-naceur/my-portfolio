# Naceur Zidi — Portfolio

A professional, responsive portfolio website for **Naceur Zidi** (Information Systems Engineering Student — Edge AI, Computer Vision, Embedded Systems, IoT, Software Development).

Built as a real, production-ready single-page application with project case-study routes, smooth animations, and a clean content/data architecture.

## Highlights

- Premium dark visual identity with original art direction (no template copy)
- Responsive layout (desktop / laptop / tablet / mobile)
- Animated hero and scroll-reveal interactions (with `prefers-reduced-motion` support)
- Featured project case study: **PFA-Dialyse** (academic prototype)
- Dedicated project detail pages (`/projects/:slug`)
- Functional contact form with validation and a transparent `mailto:` fallback (no fake backend)
- SEO basics: meta tags, Open Graph/Twitter cards, favicon, `robots.txt`, `sitemap.xml`
- Vercel-ready SPA routing (`vercel.json`)

## Tech stack

- **React 18** + **Vite 6**
- **React Router** (project detail routes)
- **Tailwind CSS v4** (via `@tailwindcss/vite`) + custom CSS
- **Framer Motion** (animations)
- **Lucide React** (icons)

## Project structure

```text
.
├── public/
│   ├── images/
│   │   └── projects/pfa-dialyse/     # Real PFA-Dialyse project assets
│   ├── favicon.svg
│   ├── og-image.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── Naceur-Zidi-CV.pdf
├── src/
│   ├── components/
│   │   ├── layout/                   # Navbar, Footer
│   │   ├── sections/                 # Hero, About, Skills, Projects, Experience, Education, Contact
│   │   └── ui/                       # Reveal, SectionHeading
│   ├── data/                         # Content (single source of truth)
│   │   ├── site.js
│   │   ├── projects.js
│   │   ├── skills.js
│   │   ├── experience.js
│   │   └── education.js
│   ├── hooks/                        # useActiveSection, useReducedMotion
│   ├── pages/                        # HomePage, ProjectPage, NotFoundPage
│   ├── styles/                       # Section/page CSS
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── docs/                             # Audit, implementation, QA, deployment
├── index.html
├── vercel.json
├── vite.config.js
└── package.json
```

## Getting started

### Prerequisites
- Node.js 18+ (Node 20+ recommended)
- npm

### Install
```bash
npm install
```

### Run locally (development)
```bash
npm run dev
```
Then open the URL shown in the terminal (usually `http://localhost:5173`).

### Production build
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## Content editing

Most content is data-driven. Update these files:
- `src/data/site.js` — name, headline, contact, socials, availability
- `src/data/projects.js` — projects, case study details, gallery, links
- `src/data/skills.js` — skill groups
- `src/data/experience.js` — experience timeline
- `src/data/education.js` — education, certifications, languages

## Contact form

The contact form uses **client-side validation** and a **`mailto:` fallback** (opens the visitor's email app with a pre-filled message).  
There is **no fake backend**. To connect a real form service later, replace the submit handler in `src/components/sections/Contact.jsx` with your provider (e.g. Formspree) and store keys in environment variables.

## Deployment (Vercel)

See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for full steps.

Quick settings:
- **Build command:** `npm run build`
- **Output directory:** `dist`
- SPA rewrites are configured in `vercel.json`.

## Notes

- PFA-Dialyse is presented as an **academic prototype** (not clinically validated, not deployed in a clinical environment).
- No fake metrics, testimonials, or fabricated project claims are included.
- The GitHub link used on the site points to the verified public profile: `https://github.com/si-naceur`. The prompt-provided URL (`https://github.com/naceurzidi`) was not publicly accessible at build time and is documented in `docs/PROJECT_AUDIT.md`.
