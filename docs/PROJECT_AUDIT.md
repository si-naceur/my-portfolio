# Project Audit

**Date:** 2026-12-06  
**Workspace:** `C:\Users\Si_Naceur\OneDrive - Ministere de l'Enseignement Superieur et de la Recherche Scientifique\Desktop\Portfolio`  
**Auditor:** OpenCode (automated build agent)

## 1. Workspace inspection

### Portfolio workspace (`Desktop/Portfolio`)
- **Initial state:** Empty directory (no source files, no package.json, no git repo).
- **Implication:** The portfolio had to be built from scratch.

### Parent Git context (important)
- `git rev-parse --show-toplevel` from the workspace resolved to `C:/Users/Si_Naceur` (the user home), **not** the Portfolio folder.
- The home-level git repo is on branch `main` with remote `https://github.com/moetez-dev/enactus-ISIMG.git` and contains many unrelated deleted/staged changes outside this project.
- **Decision:** Do **not** touch the parent git repo. Do **not** commit/push. All work was confined to `Desktop/Portfolio`.

## 2. Relevant local assets discovered (outside workspace)

- `Desktop/cvnaceur.pdf` and `Desktop/cvnaceurr.pdf` — CV PDFs (used as source/reference; `cvnaceurr.pdf` copied into `public/Naceur-Zidi-CV.pdf`).
- `Desktop/stage dialyse/PFA-Dialyse-main/` — PFA-Dialyse project repository containing:
  - `portfolio/` — an existing earlier portfolio attempt (Vite + React + Tailwind + Framer Motion, JS).
  - Real project images: `ecran_machine.jpeg`, `frame.jpg`, `received_frame.jpg`, `test_preprocessed.jpg`, `test_camera.jpg`.
  - README/docs and source code for the PFA-Dialyse system.
- `Desktop/stage dialyse/Rapport_PFA.pdf` and related docs (available as references; not modified).

## 3. Existing portfolio implementation (reused selectively)

Location: `Desktop/stage dialyse/PFA-Dialyse-main/portfolio/`

**What was useful:**
- Content structure ideas (separating data from components, project case study concept).
- Confirmation of stack fit: React + Vite + Tailwind + Framer Motion.
- PFA-Dialyse technical description baseline (cross-checked against the prompt).

**Issues / why it was not used as-is:**
- Outdated/inaccurate identity details vs. the master prompt (headline, contact framing, GitHub handle confusion).
- Included sections/claims not requested (e.g., "AI Lab" experiments, "Cyber lab" as a showcased project in a way not grounded in prompt, extra profile/engineering sections) and some generic filler.
- Visual design did not meet the requested "Dhia-portfolio-level" premium/animated/art-directed bar.
- Placeholder-heavy project imagery and some weak copy.
- Not located in the target workspace.

**Decision:** Build a fresh, production-quality site in `Desktop/Portfolio`, reuse verified content/assets, and keep structure clean.

## 4. External profile checks

- **GitHub (prompt):** `https://github.com/naceurzidi` — **not publicly accessible** at build time (404).
- **GitHub (verified):** `https://github.com/si-naceur` — accessible; shows public repo `PFA-Dialyse` (Python) and profile exists. Used as the working GitHub link on the site.
- **LinkedIn:** `https://www.linkedin.com/in/naceur-zidi-2694b239b/` — used as provided (public page content not fully scrapable via simple fetch, but URL is the official one from the prompt/CV).
- **Reference portfolio:** `https://www.dhia-portfolio.com/` — used as visual/quality inspiration only (no code/content copied).

## 5. Assets used

Copied into `public/images/projects/pfa-dialyse/` (real project assets):
- `ecran_machine.jpeg` (dialysis machine display capture)
- `frame.jpg` (captured frame)
- `test_preprocessed.jpg` (preprocessed frame)
- `received_frame.jpg` (received frame)
- `test_camera.jpg` (available)

Copied CV:
- `Desktop/cvnaceurr.pdf` -> `public/Naceur-Zidi-CV.pdf`

## 6. Gaps / constraints identified

- No custom domain provided (sitemap/OG use relative URLs/placeholders).
- No backend/email service configured (contact form uses validated `mailto:` fallback).
- No real screenshots for non-PFA projects (clean placeholders/visual treatment used; no fake screenshots).
- LinkedIn public content not deeply verifiable via automated fetch; profile link used as provided.
- The prompt-provided GitHub URL (`naceurzidi`) differs from the accessible public profile (`si-naceur`); documented and handled transparently.

## 7. Key decisions

- Fresh Vite + React + Tailwind + Framer Motion project in the empty target workspace.
- Data-driven content in `src/data/*` for easy maintenance.
- Real PFA-Dialyse assets used; no fabricated metrics or fake media.
- PFA-Dialyse clearly labeled as an academic prototype (not clinically validated/deployed).
- SPA routing configured for Vercel (`vercel.json` rewrite).
- No secrets committed; no push/deploy performed.
