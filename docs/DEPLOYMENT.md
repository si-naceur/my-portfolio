# Deployment Guide

## Target: Vercel (recommended)

This project is a static Vite + React SPA and is ready for Vercel.

## Verified local commands

```bash
npm install
npm run build
npm run preview
```

## Vercel settings

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Install command:** `npm install` (default)

These are also reflected in `vercel.json`.

## SPA routing

`vercel.json` includes a rewrite so project detail routes work on refresh/direct load:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

## Environment variables

No environment variables are required for the current version.

If you later connect a real contact form service (e.g. Formspree / Resend / custom API), add the required keys in Vercel Project Settings → Environment Variables (never commit secrets).

## Deploy steps (Vercel UI)

1. Push the `Portfolio` project to your own GitHub repository (only after you review it).
2. In Vercel, click **Add New Project**.
3. Import the repository.
4. Confirm:
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
5. Deploy.

## Deploy steps (Vercel CLI)

```bash
npm install -g vercel
vercel
vercel --prod
```

## Important Git note (read before pushing)

The current machine workspace is inside a **user-home-level git repository** (`C:/Users/Si_Naceur`) with remote `https://github.com/moetez-dev/enactus-ISIMG.git` and unrelated pending changes.  
**Do not push from this context.**

Recommended safe approach:
1. Create a new empty GitHub repo for the portfolio (e.g. `naceur-zidi-portfolio`).
2. Copy this `Portfolio` folder to a clean location (or initialize a new repo inside it).
3. Run:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin <YOUR_NEW_REPO_URL>
   git push -u origin main
   ```
4. Then import that repo into Vercel.

## Post-deploy checklist

- [ ] Home page loads on the Vercel URL
- [ ] Refresh on `/projects/pfa-dialyse` works (SPA rewrite)
- [ ] CV download works (`/Naceur-Zidi-CV.pdf`)
- [ ] GitHub and LinkedIn links open correctly
- [ ] Contact form opens mail client
- [ ] Mobile layout looks correct
- [ ] Update `sitemap.xml`/OG URLs with the final domain (optional but recommended)
