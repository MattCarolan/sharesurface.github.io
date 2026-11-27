import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const project = new URL('../', import.meta.url);
const source = new URL('src/', project);
const output = new URL('dist/', project);
const site = 'https://sharesurface.com';

const text = (name) => readFile(new URL(name, source), 'utf8');
const write = (name, content) => writeFile(new URL(name, output), content);

function escapeAttribute(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

const [head, header, hero, preview, benefits, sections, footer, baseCss, previewCss, sectionCss] = await Promise.all([
  'head.html', 'header.html', 'hero.html', 'preview.html', 'benefits.html', 'sections.html', 'footer.html',
  'base.css', 'preview.css', 'sections.css',
].map(text));

const stylesheet = [baseCss, previewCss, sectionCss].join('\n');
const styleRevision = createHash('sha256').update(stylesheet).digest('hex').slice(0, 12);

const home = {
  title: 'ShareSurface | File sharing, on your terms',
  description: 'A better way to work with files. ShareSurface is designed to help people and AI find, organize, and share content across the storage you choose.',
};

function renderPage({ title, description, body, isHome = false }) {
  const safeTitle = escapeAttribute(title);
  const safeDescription = escapeAttribute(description);
  const meta = isHome ? `<link rel="canonical" href="${site}/">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="ShareSurface">
  <meta property="og:title" content="${safeTitle}">
  <meta property="og:description" content="${safeDescription}">
  <meta property="og:url" content="${site}/">
  <meta property="og:image" content="${site}/images/social.jpg">
  <meta property="og:image:alt" content="A laptop user on a rocky ledge above a sunlit alpine valley">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${safeTitle}">
  <meta name="twitter:description" content="${safeDescription}">
  <meta name="twitter:image" content="${site}/images/social.jpg">
  <meta name="twitter:image:alt" content="A laptop user on a rocky ledge above a sunlit alpine valley">` : '<meta name="robots" content="noindex">';

  return `${head.replace('{{title}}', safeTitle).replace('{{description}}', safeDescription).replace('{{page-meta}}', meta).replace('{{stylesheet-url}}', `/site.css?v=${styleRevision}`)}
<body>
${header}
<main id="main-content" tabindex="-1">
${body}
</main>
${footer}
</body>
</html>
`;
}

const homePage = renderPage({
  ...home,
  isHome: true,
  body: `${hero.replace('{{preview}}', preview)}\n${benefits}\n${sections}`,
});

const notFoundPage = renderPage({
  title: 'Page not found | ShareSurface',
  description: 'Return to ShareSurface or learn how it works.',
  body: `<div class="not-found">
    <h1>Page not found</h1>
    <p>The page you were looking for may have moved. You can return to the homepage or explore how ShareSurface works.</p>
    <div class="hero-actions">
      <a class="button button-primary" href="/">Back to homepage</a>
      <a class="button button-secondary" href="/#how-it-works">See How It Works</a>
    </div>
  </div>`,
});

await mkdir(output, { recursive: true });
await cp(new URL('public/', project), output, { recursive: true });
await Promise.all([
  write('index.html', homePage),
  write('404.html', notFoundPage),
  write('site.css', stylesheet),
]);

const publicFiles = new URL('public/', project);
const generatedFiles = new Set(['site.css']);
await readFile(new URL('images/social.jpg', publicFiles));

for (const [page, html] of [['index.html', homePage], ['404.html', notFoundPage]]) {
  const unresolved = html.match(/\{\{[\w-]+\}\}/g);
  if (unresolved) throw new Error(`${page} contains unresolved content: ${unresolved.join(', ')}`);

  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  if (ids.length !== new Set(ids).size) throw new Error(`${page} contains duplicate IDs`);

  for (const [, url] of html.matchAll(/\b(?:href|src|srcset)="([^"]+)"/g)) {
    if (url.match(/^\/?#/)) {
      const target = url.split('#')[1];
      const targetHtml = url.startsWith('/#') ? homePage : html;
      if (!targetHtml.includes(`id="${target}"`)) throw new Error(`${page} links to missing target ${url}`);
    } else if (url.startsWith('/') && url !== '/') {
      const file = url.slice(1).split('?')[0];
      await readFile(new URL(file, generatedFiles.has(file) ? output : publicFiles));
    }
  }
}

if (process.argv.includes('--publish-output')) {
  const files = ['index.html', '404.html', 'site.css'];
  for (const file of files) await cp(new URL(file, output), new URL(file, project));
  await cp(publicFiles, project, { recursive: true });
  console.log('Build verified. Updated the Pages publishing files in the repository root.');
} else {
  console.log('Build verified. Static site is in dist/.');
}
