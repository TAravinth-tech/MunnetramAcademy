# Munnetram Academy website
React + Vite + React Router, one CSS file. Every route is pre-rendered to static HTML at build time.

- Run: `npm install` then `npm run dev`
- Build: `npm run build` (output in `dist/`, includes sitemap.xml, robots.txt, 404.html)
- Preview: `npm run preview`
- Deploy: upload `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, Nginx). Each page is `dist/<route>/index.html`; serve `404.html` for unknown URLs.
- Change domain: edit `SITE` in `src/data.js`, then rebuild (updates canonical, Open Graph, JSON-LD, sitemap, robots).
- Edit courses / contact details: `src/data.js`. Logo: `public/logo.png`.
