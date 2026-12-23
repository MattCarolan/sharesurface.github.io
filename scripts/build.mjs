import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { pages } from '../src/pages.mjs';
import '../src/resources.mjs';
import '../src/industries.mjs';
import { questionnaire } from '../src/trust.mjs';
import { pageIndex, structuredData } from './discovery.mjs';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const domain = 'https://sharesurface.com';
const read = async path => (await readFile(new URL(path, root), 'utf8')).replaceAll('\r\n', '\n');
const [head, header, footer, base, visual, faqStyles, comparisonStyles, organisationStyles, navigation, faqScript, comparisonScript] = await Promise.all([
  'src/head.html','src/header.html','src/footer.html','src/base.css','src/visual.css','src/faq.css','src/comparison.css','src/organisations.css','public/navigation.js','src/faq.js','src/comparison.js'
].map(read));
const css = [base, visual, faqStyles, comparisonStyles, organisationStyles, await read('src/showcase.css'), await read('src/surface-demo.css'), await read('src/defence.css'), await read('src/storage-story.css'), await read('src/workflows.css'), await read('src/gallery.css'), await read('src/showroom.css')].join('\n');
const script = [navigation, faqScript, comparisonScript, await read('src/showcase.js'), await read('src/surface-demo.js'), await read('src/defence.js'), await read('src/workflows.js'), await read('src/showroom.js')].join('\n');
const rev = value => createHash('sha256').update(value).digest('hex').slice(0,12);
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const output = new Map([['site.css', css],['navigation.js', script],questionnaire(domain),['llms.txt',pageIndex(domain,pages)]]);
const routes = new Map();

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...pages.keys()].map(path => `  <url><loc>${domain}${path}</loc></url>`).join('\n')}
</urlset>
`;
output.set('sitemap.xml', sitemap);
pages.set('/404.html', {
  title: 'Page not found | ShareSurface', description:'Find your way back to ShareSurface.',
  body:'<section class="shell section"><h1>Page not found</h1><p>We couldn’t find that page. <a href="/">Return home</a> or <a href="/help/">visit the help centre</a>.</p></section>'
});

for (const [path, page] of pages) {
  const title = escape(page.title), description = escape(page.description);
  const meta = path === '/404.html' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${domain}${path}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="ShareSurface">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${domain}${path}">
  <meta property="og:image" content="${domain}/images/social.jpg">
  <meta property="og:image:alt" content="A laptop user above a sunlit alpine valley">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${domain}/images/social.jpg">
  ${structuredData(domain,pages,path)}`;
  const top = head.replace('{{title}}',title).replace('{{description}}',description).replace('{{page-meta}}',meta)
    .replace('{{stylesheet-url}}','/site.css?v='+rev(css)).replace('{{script-url}}','/navigation.js?v='+rev(script));
  const html = `${top}
<body>
${path === '/' ? header : header.replace('href="'+path+'"','href="'+path+'" aria-current="page"')}
<main id="main-content" tabindex="-1">
${page.body}
</main>
${footer}
</body>
</html>
`;
  const file = path.substring(1) + (path.endsWith('/') ? 'index.html' : '');
  routes.set(path,html);
  output.set(file,html);
}

// Validate only this build's routes and source assets, never stale dist files.
const assets = new Set(['images/social.jpg', ...Array.from(css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g), m => m[1])]);
for (const [path, html] of routes) {
  if (/\{\{|\u2014|&(?:mdash|#8212|#x2014);|\b(?:beta|demo|preview|coming\s+soon)\b/i.test(html)) throw Error('Review public copy on ' + path);
  if (/\b(?:by invitation|invitation.only|request an invitation|provider fees)\b/i.test(html)) throw Error('Review access and pricing copy on ' + path);
  if ((html.match(/<h1\b/g) || []).length !== 1) throw Error('Check page title on ' + path);
  if (/mailto:|[\w.+%-]+@[\w.-]+\.[a-z]{2,}/i.test(html)) throw Error('Public email address on ' + path);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  if (ids.length !== new Set(ids).size) throw Error('Duplicate ID on ' + path);
  for (const [, dest] of html.matchAll(/\b(?:href|src|srcset|poster)="([^"]+)"/g)) {
    const url = new URL(dest,domain + path);
    if (url.origin !== domain) continue;
    if (routes.has(url.pathname)) {
      if (url.hash && !routes.get(url.pathname).includes('id="'+url.hash.slice(1)+'"')) throw Error('Missing anchor '+dest+' on '+path);
    } else if (!output.has(url.pathname.slice(1))) {
      if (url.pathname.endsWith('/')) throw Error('Missing page '+dest+' on '+path);
      assets.add(url.pathname.slice(1));
    }
  }
}
await Promise.all([...assets].map(file=>readFile(new URL('public/'+file, root))));
for (const target of process.argv.includes('--publish-output') ? [dist,root] : [dist]) {
  await mkdir(target,{recursive:true});
  await cp(new URL('public/',root),target,{recursive:true});
  for (const [file,data] of output) {
    const dest = new URL(file,target);
    await mkdir(new URL('.',dest),{recursive:true});
    await writeFile(dest,data);
  }
}
console.log(`Verified ${routes.size} pages including the 404 page, ${assets.size} assets and all internal links.`);
