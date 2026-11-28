# ShareSurface marketing website

This repository publishes [sharesurface.com](https://sharesurface.com) on GitHub Pages. The apex domain is canonical. `www.sharesurface.com` is the alternate address configured for this Pages site.

## Local development

Use Node.js 22 or newer. There are no third-party runtime or build dependencies.

```sh
npm ci
npm run build
npm run preview
```

Open `http://127.0.0.1:4321`. The build assembles the HTML and CSS in `dist/`, copies public assets, and checks local links, images, and section targets. The preview server serves the custom error page for missing paths.

## Editing the site

- Edit the homepage content in `src/hero.html`, `src/benefits.html`, and `src/sections.html`.
- Edit the shared header and footer in `src/header.html` and `src/footer.html`.
- Edit the illustrative product UI in `src/preview.html` and `src/preview.css`. Keep the example data synthetic and distinguish planned features from verified product behavior.
- Place source images in `public/images/`. The official icon and wordmark are separate brand assets. Preserve their aspect ratios and original lettering. The wordmark uses one color throughout. Keep the mountain hero's mobile composition readable and preserve its description when replacing the photo.
- Edit page titles, descriptions, and social metadata in `scripts/build.mjs`. Update `public/sitemap.xml` when adding indexable routes.

## Deployment

GitHub Pages uses the existing `main` branch and repository root publishing source. To publish, rebuild the committed static output from the source files, then commit the edits and output together.

```sh
npm run build -- --publish-output
git status --short
```

Review and commit the generated HTML, stylesheet, script, images, and metadata files in the repository root. Pages deploys when the commit lands on `main`. Preserve the root `CNAME` and `public/CNAME` for the custom domain. Keep `.nojekyll` so Pages serves the prebuilt assets directly. Check the Pages deployment run and the apex and `www` addresses after publishing.

## Application and infrastructure

The private `sharesurface-app` repository contains application work for `https://app.sharesurface.com`. The marketing site links to the private preview application and app login. Before publishing these links, verify both entry points on the public app. The marketing website has no AWS runtime dependency.

For future AWS application work, apply the tag `Project=sharesurface` to every taggable ShareSurface resource. The planned managed-storage design uses one S3 bucket per customer account and lets that account choose its data region.
