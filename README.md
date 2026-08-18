# Robert Sanchez — Ultra Modern 3D Portfolio

React + TypeScript + Vite portfolio with:
- Three.js / React Three Fiber 3D hero
- Interactive 3D architecture scene
- Framer Motion transitions and scroll animations
- Glassmorphism / premium dark UI
- Animated project cards
- Project case-study modal
- Scroll progress indicator
- Responsive mobile navigation
- Resume link

## Run

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

The real resume is already included at `public/resume.pdf`.

## Before publishing

- Replace `YOUR-GITHUB-USERNAME` and `YOUR-LINKEDIN-HANDLE` in `src/App.tsx` (Contact section) with the real profile URLs.
- Verify the email, phone, location and project descriptions before publishing.

## Publishing to GitHub Pages (optional)

1. In `vite.config.ts`, add `base: "/REPO-NAME/"` (replace `REPO-NAME` with the GitHub repository name).
2. Run `npm run build` — this creates a `dist/` folder with the production site.
3. Push the repository to GitHub, then enable GitHub Pages to serve the `dist/` folder (e.g. via GitHub Actions or the `gh-pages` branch).

## Handing this off

This folder is a plain project folder (not yet a git repository). To publish it:

1. Copy this entire folder to the target machine.
2. Open a terminal in the folder and run:
   ```bash
   git init
   git add .
   git commit -m "Add Robert Sanchez portfolio site"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
3. Run `npm install` then `npm run dev` to preview locally, or `npm run build` for production.
