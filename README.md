
# Healthcare Tips (Eleventy + Netlify CMS)

Simple blog with admin panel.

## Deploy (Netlify)
1. Push to GitHub (branch `main`).
2. Netlify → New site from Git → pick repo.
3. Build command: `npm run build`
   Publish directory: `_site`
4. Enable **Identity** and **Git Gateway** for `/admin` login (invite your email).

## Local dev
```bash
npm install
npm run dev
# open the served URL Eleventy prints (usually http://localhost:8080)
```
