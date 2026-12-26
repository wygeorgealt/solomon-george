# Solomon George Portfolio

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## GitHub Pages deployment

The site exports to `out/`. Since GitHub Actions runners are blocked on this account, deployment uses a `gh-pages` branch instead:

1. In repository **Settings → Pages**, choose **Deploy from a branch**, then select `gh-pages` and `/(root)`.
2. The `gh-pages` branch contains the exported site and `.nojekyll`.

Project repositories use `/<repository>/`; `<owner>.github.io` repositories use the domain root. Internal links and public assets are built for the correct path. Updating the site requires building and publishing a fresh static export to `gh-pages`.
