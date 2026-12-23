# ShareSurface marketing website

This repository publishes [sharesurface.com](https://sharesurface.com) on GitHub Pages. The apex domain is canonical. `www.sharesurface.com` is the alternate address configured for this Pages site.

## Local development

Use Node.js 22 or newer. There are no third-party runtime or build dependencies.

```sh
npm ci
npm test
npm run preview
```

Open `http://127.0.0.1:4321`. The build assembles the HTML and CSS in `dist/`, copies public assets, and checks local links, images, and section targets. The preview server serves the custom error page for missing paths.

## Editing the site

- Edit the homepage and feature pages in `src/pages.mjs`. The opening is in `src/hero.html`. The opening illustration shows three file locations. The storage illustration and platform logos are in `src/storage-story.mjs` and `src/storage-story.css`. The homepage links to the storage guide for direct connections and virtual machine hosting. The Cloudflare mark refers to website embeds on Cloudflare Pages. The AI and receipt examples use the `src/workflows.*` files. The five interactive examples share a single feature chooser in `src/showroom.*`. The gallery and built-in tools use the glass illustration and icon sheets in `public/images/` with positions defined in `src/gallery.css`. The shared file and branding example uses `src/surface-demo.mjs`, `src/surface-demo.css` and `src/surface-demo.js`. Its sample invitations are already live. Edit tags on a file, save and check the resulting recipient list. Recovery and policy examples use the corresponding `src/defence.*` files. The homepage sections, examples and feature directory use `src/showcase.mjs`, `src/showcase.css` and `src/showcase.js`. Add each new feature to one directory group. The directory works without JavaScript. Search, invitation settings and brand choices run locally using sample content.
- Edit the shared header and footer in `src/header.html` and `src/footer.html`.
- The overview and all six comparison pages use the same feature rows in `src/comparison.mjs`. Check the linked provider guides when updating a mark, plan label or explanation. The mobile controls and expandable rows use `src/comparison.js` and `src/comparison.css`.
- The product captures in `public/images/` and `public/media/` use the application with synthetic files. Use only non-customer data when replacing them. The tour transcript comes from the English captions in `public/media/walkthrough.vtt`. Use a separate cue paragraph for each caption and refresh the media version in `src/pages.mjs` when the film changes.
- The individual features, use cases, comparison sources and storage copy are in `src/features.mjs` and `src/content.mjs`. Update support, security and storage guides in `src/resources.mjs`, policy text in `src/legal.mjs` and layout in `src/base.css` and `src/visual.css`.
- Place source images in `public/images/`. The official icon and wordmark are separate brand assets. Preserve their aspect ratios and original lettering. The wordmark uses one color throughout. Keep the hero copy and interactive example legible on mobile. The feature and storage illustrations are two-by-two sprites with positions in `src/visual.css`.
- Edit the FAQ content in `src/faq.mjs` and `src/content.mjs`. Its styles and search logic are in `src/faq.css` and `src/faq.js`. The build combines these with the shared styles and `public/navigation.js`. The Manrope font and its licence are in `public/fonts/`.
- The build generates the sitemap and social metadata from each page’s path, title and description. The static output includes directory indexes for all content pages.
- Edit the Trust Center in `src/trust.mjs`. The same answers populate `/trust/security-questionnaire.csv`. Check statements with the product owner against the deployed app and the privacy policy before publishing. Only describe assurance reports, notification commitments and agreements that are available for the stated scope.
- Edit the six industry workflows and sample file sets in `src/industry-data.mjs`. Their pages use `src/industries.mjs` and the same data supplies the homepage industry links. Keep the examples synthetic. Test changing a tag and resetting the selection at desktop and phone widths.
- `scripts/discovery.mjs` creates JSON-LD and a plain-text public directory at `/llms.txt`. Treat the latter as a supplementary index. The standard links, sitemap and canonical URLs let readers and crawlers find the site without scripts. Add new top-level paths to its directory groups. `npm test` builds the site, walks ordinary links from home and checks the metadata, examples, region list and CSV.

### Security Center release

Keep the guide in `src/resources.mjs` and the questionnaire in `src/trust.mjs` aligned with the app release. Verify owner controls, administrator visibility, hold scope, export formats and limitations on alert delivery before updating the site.

### London release

Keep `londonLive` in `src/regions.mjs` off until London and multiple managed locations have passed production checks. Verify a second managed location in London, read and write with disposable files in each region, and confirm that changing the default leaves existing data and permissions intact. Set the flag to true, run `npm test` and check the storage list, FAQ, Trust Center and CSV. This change describes where managed files live. It gives no assurance of in-country processing for all data. Rebuild the static output as below.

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
