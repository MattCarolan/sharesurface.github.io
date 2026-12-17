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

- Edit the homepage and feature pages in `src/pages.mjs`. The opening and interactive file example are in `src/hero.html` and `src/example.html`.
- Edit the shared header and footer in `src/header.html` and `src/footer.html`.
- The overview and all six comparison pages use the same feature rows in `src/comparison.mjs`. Check the linked provider guides when updating a mark, plan label or explanation. The mobile controls and expandable rows use `src/comparison.js` and `src/comparison.css`.
- The product captures in `public/images/` and `public/media/` use the application with synthetic files. Use only non-customer data when replacing them. Keep captions and transcripts in sync.
- The individual features, use cases, comparison sources and storage copy are in `src/features.mjs` and `src/content.mjs`. Update support, security and storage guides in `src/resources.mjs`, policy text in `src/legal.mjs` and layout in `src/base.css` and `src/visual.css`.
- Place source images in `public/images/`. The official icon and wordmark are separate brand assets. Preserve their aspect ratios and original lettering. The wordmark uses one color throughout. Keep the landscape's mobile crop readable. The feature and storage illustrations are two-by-two sprites with positions in `src/visual.css`.
- Edit the FAQ content in `src/faq.mjs` and `src/content.mjs`. Its styles and search logic are in `src/faq.css` and `src/faq.js`. The build combines these with the shared styles and `public/navigation.js`. The Manrope font and its licence are in `public/fonts/`.
- The build generates the sitemap and social metadata from each page’s path, title and description. The static output includes directory indexes for all content pages.

## Deployment

GitHub Pages uses the existing `main` branch and repository root publishing source. To publish, rebuild the committed static output from the source files, then commit the edits and output together.

```sh
npm run build -- --publish-output
git status --short
```

Review and commit the generated HTML, stylesheet, script, images, and metadata files in the repository root. Pages deploys when the commit lands on `main`. Preserve the root `CNAME` and `public/CNAME` for the custom domain. Keep `.nojekyll` so Pages serves the prebuilt assets directly. Check the Pages deployment run and the apex and `www` addresses after publishing.

## Application and infrastructure

The private `sharesurface-app` repository contains the app for `https://app.sharesurface.com`. Check the request form, login redirect and status page when publishing a coordinated release. The marketing website has no AWS runtime dependency.

For future AWS application work, apply the tag `Project=sharesurface` to every taggable ShareSurface resource. Verify available managed regions, desktop compatibility and feature limits against the current app release before changing public claims.
