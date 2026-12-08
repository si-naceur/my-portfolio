# QA Report

**Date:** 2026-12-06  
**Project:** Naceur Zidi Portfolio (`Desktop/Portfolio`)

## Environment

- OS: Windows (win32)
- Node: v24.13.0
- npm: 11.8.0
- Project: Vite 6 + React 18

## Commands executed (actual)

| Command | Result |
|---|---|
| `npm install` | ✅ Passed (89 packages added, 0 vulnerabilities reported by npm audit summary) |
| `npm run build` | ✅ Passed (`vite build` completed; 1974 modules transformed) |
| `npx vite preview --port 4173 --strictPort` | ✅ Started successfully (preview served on `http://localhost:4173`) |
| `Invoke-WebRequest http://localhost:4173` (smoke) | ✅ HTTP 200; HTML contained `Naceur Zidi`, `Edge AI`, and root mount |
| `Invoke-WebRequest http://localhost:4173/projects/pfa-dialyse` (smoke) | ✅ HTTP 200 (SPA shell served) |
| Dist asset existence checks (index.html referenced JS/CSS, favicon, robots, sitemap, og-image, CV, PFA images) | ✅ All referenced/expected files present in `dist/` |

## Build output (from actual build)

- `dist/index.html` — 2.23 kB (gzip 0.75 kB)
- `dist/assets/index-D4JRmdR1.css` — 43.28 kB (gzip 9.40 kB)
- `dist/assets/react-DxeGZvvP.js` — 180.52 kB (gzip 59.46 kB)
- `dist/assets/motion-C8L1T_iL.js` — 112.58 kB (gzip 37.21 kB)
- `dist/assets/HomePage-COz1Zcal.js` — 33.87 kB (gzip 9.46 kB)
- `dist/assets/ProjectPage-BpI5r8pR.js` — 8.41 kB (gzip 2.08 kB)

## Checks performed

- [x] Dependencies install
- [x] Production build succeeds
- [x] Preview server runs
- [x] Home route serves
- [x] Project detail route serves (SPA)
- [x] Built asset references resolve
- [x] Public assets copied to dist (favicon, CV, PFA images, robots, sitemap, og-image)
- [x] SPA Vercel rewrite config present (`vercel.json`)
- [x] No secrets/.env committed (no secrets created)
- [x] Content reviewed for factual alignment with prompt (no fake metrics/testimonials/clinical claims)

## Issues found & fixed during QA

1. **UTF-8 BOM in `package.json` broke Vite/PostCSS config parse**  
   - Symptom: build failed with `Unexpected token '﻿' ... not valid JSON` during CSS/PostCSS load.  
   - Cause: `package.json` was written via PowerShell `Set-Content -Encoding utf8` (BOM on Windows PowerShell 5.1).  
   - Fix: Rewrote `package.json` as UTF-8 without BOM.  
   - Result: Build passed.

2. **`npm create vite` interactive scaffold cancelled**  
   - Fix: Scaffolded project manually (equivalent structure/config).  
   - Result: Install/build succeeded.

## Limitations / not fully automated

- **No real browser/Playwright visual run in this session.** I validated by successful build, preview HTTP smokes, and dist asset checks, but did not capture screenshots or run automated DOM interaction tests in a headless browser.
- **Mobile/responsive behavior** was implemented with responsive CSS and breakpoints but not visually verified in a real browser/device emulator.
- **Form submit** uses `mailto:` fallback by design (no backend). Manual verification in a real OS/browser mail client is recommended.
- **LinkedIn public page content** could not be fully scraped by simple fetch; the provided URL was used.
- **Prompt-provided GitHub URL (`github.com/naceurzidi`)** returns 404 publicly; site uses verified `github.com/si-naceur`.

## Recommended manual smoke test (2 minutes)

1. `npm run dev`
2. Open home page, scroll through all sections.
3. Click nav links + mobile menu.
4. Open a project card and the PFA case study.
5. Test GitHub/LinkedIn/email links.
6. Submit contact form with invalid/valid data (confirm mail client opens).
7. Test on narrow viewport (~390px).
8. `npm run build && npm run preview`.
