# Solomon George Portfolio

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## GitHub Pages deployment

The site is exported as static files into `out/`. The GitHub Actions workflow deploys that folder to GitHub Pages whenever changes are pushed to `main`.

1. Push the repository to GitHub.
2. In the repository settings, open **Pages** and set the source to **GitHub Actions**.
3. Push to `main` or run the **Deploy portfolio to GitHub Pages** workflow manually.

Project repositories are deployed under `/<repository>/`; a `<owner>.github.io` repository is deployed at the domain root. The build adjusts internal links and public asset URLs for either location.
