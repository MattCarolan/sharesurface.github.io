import { readFile } from 'node:fs/promises';
import { comparison } from './comparison.mjs';
import { clientSharing, migration, workflow, directory, sharingSample } from './showcase.mjs';
import { storageExample, locations } from './storage-story.mjs';
import { workflowDemo } from './workflows.mjs';
import { defence, recovery } from './defence.mjs';
import { industries } from './industry-data.mjs';
import { surfaceDemo } from './surface-demo.mjs';
import { features } from './features.mjs';
import { scenarios, comparisons, storage, faq } from './content.mjs';

const fragment = async name => (await readFile(new URL(name + '.html', import.meta.url), 'utf8')).replaceAll('\r\n', '\n');
const accounting = industries.find(item => item.slug === 'accounting');
const creative = industries.find(item => item.slug === 'creative-agencies');
const hero = (await fragment('hero')).replace('{{storageExample}}', storageExample);
const access = '<a class="button" href="https://app.sharesurface.com/apply.html">Request free access <span aria-hidden="true">→</span></a>';
const contact = '<a href="/contact/">submit a support ticket</a>';
const link = (url, label) => `<a class="arrow" href="${url}">${label}</a>`;
const join = (rows, render) => rows.map(render).join('\n');
const pictures = {
  docs: ['A design review document with a campaign brief and a table in the Docs editor', 2240,1636],
  spreadsheets: ['A campaign budget workbook with the total formula selected',1896,1332],
  files: ['Files with a design brief and campaign budget in the Client files location', 2480,1800],
  discover: ['Discover showing a content match for summer in a project brief', 2480,2048],
  ai: ['An approved research assistant with read-only access to Project brief.txt', 2480,1874],
  surfaces: ['Surfaces for a client, a design studio and planning, with different tag rules', 2480,1528],
  acme: ['Four matching files tagged Acme and Approved in the same Surface', 2480,1408],
  'tags-panel': ['Tag filters showing the documents that match both selected tags',1876,1278],
  recipient: ['The four matching Acme files as seen by an invited recipient',2000,1536]
};
function shot(name, label = 'ShareSurface workspace with sample files') {
  const [alt, width, height] = pictures[name];
  return `<figure class="product-shot"><a class="enlarge" href="/images/${name}.webp" aria-label="Enlarge screenshot of ${alt}">
  <img loading="lazy" decoding="async" src="/images/${name}.webp" alt="${alt}" width="${width}" height="${height}"><span aria-hidden="true">⤢</span></a>
  <figcaption>${label}</figcaption></figure>`;
}

const tourScript = (await readFile(new URL('../public/media/walkthrough.vtt', import.meta.url), 'utf8'))
  .replaceAll('\r\n','\n').trim().split(/\n\n+/).slice(1)
  .map(cue=>cue.split('\n').slice(1).join(' ')).join(' ');

function video() {
  return `<figure class="movie">
    <video aria-label="From connected storage to a shared client portal" width="1440" height="1080" controls playsinline preload="none" poster="/media/walkthrough-poster.webp?v=harbour" src="/media/walkthrough.mp4?v=harbour">
      <track default kind="captions" src="/media/walkthrough.vtt?v=harbour" srclang="en" label="English">
      <a href="/media/walkthrough.mp4?v=harbour">Watch the 30-second ShareSurface tour</a>
    </video>
    <figcaption>From storage to a client portal · 30 seconds · Sample files</figcaption>
    <details><summary>Read transcript</summary><p>${tourScript}</p></details>
  </figure>`;
}

const block = (name, headline, text, links = '') => `<div class="intro"><p class="eyebrow">${name}</p><h2>${headline}</h2><p>${text}</p>${links}</div>`;
const band = (contents, style = '', id = '') => `<section class="band ${style}"${id ? ` id="${id}"` : ''}><div class="shell section">${contents}</div></section>`;
const title = (category, headline, text, actions = '') => `<div class="page-title"><div class="shell"><p class="eyebrow">${category}</p><h1>${headline}</h1><p class="lead">${text}</p>${actions}</div></div>`;
const faqBlock = rows => `<div class="questions">${join(rows, ([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`)}</div>`;
const list = rows => `<div class="reading">${join(rows, ([heading, body, id])=>`<section${id ? ` id="${id}"` : ''}><h2>${heading}</h2><p>${body}</p></section>`)}</div>`;
const featureLink = slug => link('/features/' + slug + '/', features[slug][0]);
const featureLinks = keys => `<div class="related">${join(keys.split(' '), featureLink)}</div>`;

const folds = (rows, firstOpen = false) => `<div class="folds">${join(rows, ([heading, body, id], i) =>
  `<details${id ? ` id="${id}"` : ''}${firstOpen && i === 0 ? ' open' : ''}><summary>${heading}</summary><p>${body}</p></details>`)}</div>`;

const close = '<button type="button" class="dismiss" aria-label="Close"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><path d="m5 5 14 14M19 5 5 19"/></svg></button>';
const tour = `<dialog id="tour" class="popup film" aria-label="30 second workspace tour">${close}${video()}</dialog>`;
const tileArt = '<span class="tile-art" aria-hidden="true"></span>';
const plus = '<span class="plus" aria-hidden="true"></span>';
const storageChoices = `<div class="locations">${join(storage, ([heading, body]) =>
  `<details><summary><span class="location-art" aria-hidden="true"></span>${heading}${plus}</summary>
  <p>${body}</p></details>`)}</div>`;
const headingRow = (heading, action) => `<div class="heading-row"><h2>${heading}</h2>${action}</div>`;
const compareLinks = `<div class="directory">${join(Object.entries(comparisons), ([slug,[name]])=>link('/compare/'+slug+'/', 'ShareSurface vs '+name))}</div>`;
const call = `<section class="cta"><div class="shell"><div><h2>Bring your files together.</h2><p>Limited access by approval. Currently free. No credit card required.</p></div>${access}</div></section>`;
const pages = new Map();
function page(slug, name, description, html, withCall = true) {
  const path = slug ? '/' + slug + '/' : '/';
  if (pages.has(path)) throw Error('Duplicate path ' + path);
  pages.set(path, { title: slug ? name + ' | ShareSurface' : name, description, body: html + (withCall ? call : '') });
}

const toolbox = [
  ['docs','Document editor','Write a proposal together and export it as a PDF.'],
  ['spreadsheets','Spreadsheet editor','Build a budget with formulas, filters and charts.'],
  ['images','Image editor','Crop, rotate or resize artwork for a client.'],
  ['sign','ShareSurface Sign','Request signatures and verify the signed PDF.']
];
const cropArt = `<span class="crop-art"><img loading="lazy" decoding="async" src="/images/hero.webp" alt="" width="1800" height="800"><i></i></span>`;
const everyday = `${headingRow('Edit and sign right in ShareSurface.',link('/features/','Explore all '+Object.keys(features).length+' features'))}
  <p>ShareSurface has its own document, spreadsheet and image editors, plus built-in electronic signatures. No third-party plugins or extensions required.</p>
  <div class="tools-row">${join(toolbox,([key,name,body])=>`<a href="/features/${key}/" class="${key}"><span class="tool-art" aria-hidden="true">${pictures[key] ? `<img loading="lazy" decoding="async" src="/images/${key}.webp" alt="" width="${pictures[key][1]}" height="${pictures[key][2]}">` : key === 'images' ? cropArt : tileArt}</span>
    <strong>${name}</strong><span>${body}</span></a>`)}</div>
  ${link('/features/search/','Find files by their contents with Discover')}`;

const industryPaths = {
  accounting:'M5 2h14v20H5z M8 6h8 M9 11h.1 M12 11h.1 M15 11h.1 M9 15h.1 M12 15h.1 M15 15v3 M9 18h3',
  'law-firms':'M12 3v17 M6 21h12 M3 6h18 M5 6l-4 9a5 5 0 0 0 8 0L5 6 M19 6l-4 9a5 5 0 0 0 8 0l-4-9 M1 15h8 M15 15h8',
  'financial-advisors':'M3 3v18h18 M6 15l5-5 3 3 7-8 M15 5h6v6',
  'architecture-engineering':'M3 21h18L3 3v18Z M8 16h3l-3-3z M3 10h2 M3 15h2 M14 4l6 6 M18 2l4 4-6 6-4-4z',
  consulting:'M2 7h20v14H2z M8 7V3h8v4 M2 12q10 4 20 0 M12 12v4',
  'creative-agencies':'M3 4h18v16H3z M3 17l6-6 6 6 3-3 3 3 M14 9a2 2 0 1 0 4 0 2 2 0 1 0-4 0'
};
const audiences = `<section id="how-it-works" class="audience-story" data-highlight="surfaces">
  <div class="shell section">
    <div>
      <p class="eyebrow">Live Surfaces</p>
      <h2>One file.<br>Different audiences.</h2>
      <p>A Surface brings files together by tag. Use one as a client portal, a team library or a place to review work. One original can appear in all three.</p>
      <p>Oak Ledger has shared its monthly reports Surface with Harbour. Try adding the Reports tag to Cash flow.pdf. Harbour sees it on refresh, at the same link.</p>
      ${link('/features/surfaces/','Explore live Surfaces')}
    </div>
    ${surfaceDemo(accounting)}
  </div>
</section>`;

const sectors = `<section class="sectors" id="industries"><div class="shell section">
  ${headingRow('How does your industry share files?',link('/industries/','Explore industries'))}
  <div class="sector-list">${join(industries,({slug,audience,task})=>`<a href="/industries/${slug}/">
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${industryPaths[slug]}"/></svg>
    <span><strong>${audience}</strong><span>${task}</span></span>
  </a>`)}</div>
  <div class="mid-access"><div><h3>Try ShareSurface with your own files.</h3><p>Currently free. No credit card required. Access by approval.</p></div>${access}</div>
</div></section>`;

page('', 'ShareSurface | Store files anywhere. Work in one place.', 'Manage and share files across computers, servers, Amazon S3, Azure Blob Storage and ShareSurface managed storage. Choose where your files live.',
  hero + tour + locations + audiences + sectors + clientSharing + workflow + defence +
  band(everyday + migration, 'everyday', 'docs') +
  band(`<div class="split answers"><div><h2>Quick answers</h2>${link('/help/', 'Search all FAQs')}</div>${faqBlock([faq[1],faq[2],faq[3],faq[6]])}</div>`,'tint','get-started')
);

page('features','Features','Explore live Surfaces, branded portals, storage, migration, secure sharing, editing, automation, AI and ransomware protection.',
  title('ShareSurface','Explore features','Find the tools to organise your files, work with clients and keep control of access.',link('/guides/#watch','Watch the tour')) + directory);

const featureActions = {
  protection: link('/security/center/#dlp','Set up data loss prevention'),
  workspaces: link('/security/center/','Explore the Security Center'),
  ransomware: link('/security/center/#ransomware','Open the recovery guide'),
  'cloud-storage': link('/storage/','Compare storage options'),
  'google-drive': link('/storage/#migration','Choose a destination'),
  onedrive: link('/storage/#migration','Choose a destination'),
  portals: link('#how-it-works','Try a brand colour'),
  surfaces: link('#how-it-works','Try a live Surface')
};
for (const [key, [name, blurb, image, details, related]] of Object.entries(features)) {
  const extra = key === 'surfaces' || key === 'portals' ? band(`<div class="industry-intro">
      <h2>${key === 'surfaces' ? 'See how a shared Surface works' : 'Give your client a branded view'}</h2>
      <p>${key === 'surfaces' ? 'Oak Ledger has shared its monthly reports Surface with Harbour. Change the tags on a file to see what Harbour can open on the next visit.' : 'North Studio has already shared its brand library with Solstice. Try a brand colour, then add the Brand assets tag to the guidelines.'}</p>
    </div>${surfaceDemo(key === 'surfaces' ? accounting : creative, {freeze:key === 'surfaces'})}
    ${link('/features/sharing/','Explore secure sharing')}`,'tint','how-it-works')
    : ['sync','recovery'].includes(key) ? '<div class="shell">' + link('/downloads/', 'Get the desktop app') + '</div>' : '';
  const art = ['ai','automations'].includes(key) ? workflowDemo(key) : key === 'sharing' ? sharingSample : key === 'ransomware' ? recovery : key === 'portals' ? '' : image ? shot(image)
    : key === 'sign' ? `<div class="sign popup-art">${tileArt}</div>`
    : ['protection','recovery'].includes(key) ? '<div class="protect-art" aria-hidden="true"></div>' : '';
  page('features/'+key, name, blurb,
    title('<a href="/features/">Features</a>',name,blurb,featureActions[key] || '') +
    band(art ? `<div class="split feature-body">${folds(details,true)}${art}</div>` : '<div class="feature-steps">'+folds(details,true)+'</div>') + extra +
    (key === 'ai' ? band(`<div class="split">${block('AI connections','Check the files in reach.','Open View accessible files to see the supported files your assistant can read. Review that list whenever your sharing needs change.')}${shot('ai')}</div>`) : '') +
    band(`<h2 class="compact">Related features</h2>${featureLinks(related)}`,'tint'));
}

page('use-cases','Use cases','See how to deliver reports, collect statements, maintain a press kit and connect an AI client.',
  title('Use cases','What’s on your list?','Choose a task to see how it works.',link('/industries/','Browse by industry')) +
  band(`<div class="cases">${join(scenarios,([audience,heading,body,keys])=>`<details><summary><span><small class="eyebrow">${audience}</small>${heading}</span></summary><p>${body}</p>${featureLinks(keys)}</details>`)}</div>`));
page('compare','Compare file sharing services','Compare six file sharing workflows with ShareSurface using each provider’s own documentation.',
  comparison() + band('<h2 class="compact">Compare one on one</h2>' + compareLinks));
for (const [slug, [name, task, other, ours, question, url, source, related]] of Object.entries(comparisons)) {
  const heading = 'ShareSurface vs '+name;
  page('compare/'+slug, heading, task + '. Compare how '+name+' and ShareSurface handle it.',
    comparison(slug) +
    band(`<h2 class="comparison-task">${task}</h2><div class="split compare"><div><h3>${name}</h3><p>${other}</p>${link(url, source)}</div><div><h3>ShareSurface</h3><p>${ours}</p>${featureLinks(related)}</div></div>`) +
    band(block('Choosing between them',question,'ShareSurface is currently free and requires no credit card. Check the other provider’s current plan and administrator settings for your requirements.',link('/storage/','Compare storage choices')),'tint'));
}

export { storageChoices, folds, pages, page, title, band, block, list, access, contact, video, shot, link, featureLinks };
