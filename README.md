# Search Desk Co.

One-page credibility site for Search Desk Co. (`searchdeskhq.com`), an AI Search Visibility (GEO) audit studio for Northern Virginia and DMV med spas.

The page is meant for med spa owners who received a cold email from `tyson@searchdeskhq.com` and want to confirm the studio is real.

## Edit the page

Most copy lives in `index.html`. Colors, type, and spacing live in `src/styles.css`. The mobile menu is in `src/main.js`.

The sample report is labeled as example data. Do not replace it with a real prospect’s name or findings.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm install
npm run build
```

The static output is written to `dist/`.

### GitHub Pages

Pushes to `main` run `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. `public/CNAME` keeps the custom domain `searchdeskhq.com` on each rebuild. In the GitHub repo settings, set Pages to deploy from GitHub Actions.

### Cloudflare Pages / Vercel / Netlify

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22

## Contact

Tyson Thomas · tyson@searchdeskhq.com
