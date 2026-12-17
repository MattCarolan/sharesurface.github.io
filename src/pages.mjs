import { readFile } from 'node:fs/promises';
import { features } from './features.mjs';
import { scenarios, comparisons, storage, faq } from './content.mjs';

const fragment = async name => (await readFile(new URL(name + '.html', import.meta.url), 'utf8')).replaceAll('\r\n', '\n');
const [hero, example] = await Promise.all(['hero', 'example'].map(fragment));
const access = '<a class="button" href="https://app.sharesurface.com/apply.html">Request access <span aria-hidden="true">→</span></a>';
const contact = '<a href="mailto:support@sharesurface.com">support@sharesurface.com</a>';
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

function video(name) {
  const tour = name === 'walkthrough';
  const title = tour ? 'From a search to a client handover' : 'How a live Surface changes';
  return `<figure class="movie">
    <video aria-label="${title}" width="${tour ? 1360 : 1600}" height="${tour ? 1020 : 900}" controls playsinline preload="none" poster="/media/${name}-poster.webp" src="/media/${name}.mp4">
      <track ${tour ? 'default ' : ''}kind="captions" src="/media/${name}.vtt" srclang="en" label="English">
      <a href="/media/${name}.mp4">Watch ${title}</a>
    </video>
    <figcaption>${title} · ${tour ? '30' : '22'} seconds · Sample files</figcaption>
    <details><summary>Read transcript</summary><p>${tour
    ? 'Search the contents of your files for “summer”. Select Project brief.txt to see the matching text. In Surfaces, open Acme Client. Four files match the Acme and Approved tags. Choose Share, enter the recipient’s email address and choose a link. Check the permissions and expiry. After email verification the client can return to the same link for the current files.'
    : 'The client sees only files tagged both Acme and Approved. Add Approved to Launch plan.docx. The client refreshes the same link and sees both approved files. Remove Approved from the plan. On refresh, only Project brief.pdf remains on the client’s list.'}</p></details>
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

const highlights = [
  ['surfaces','Live sharing','Share the link once.',
    'Share a Surface that matches cloud files tagged Approved. Give the next file that tag and your client sees it when they refresh the same link.',
    '/#how-it-works','Try it with sample files'],
  ['ai','AI access','Choose what AI can read.',
    'Connect a compatible AI assistant through MCP. Give it read-only access to selected text, check the list and revoke access when you like.',
    '/help/#ai-access','AI access FAQ'],
  ['search','Smart search','Forgot the filename?',
    'Search for “summer” to find a brief that mentions your summer launch. Discover looks inside supported files and recognises related words like “invoice” and “bill”.',
    '/guides/#watch','Watch a search'],
  ['sign','E-signatures','From PDF to signed copy.',
    'Place signature fields, invite signers and set a deadline. Keep the completed PDF with its certificate and verification evidence.',
    '/help/#signing','Signing FAQ']
];
const close = '<button type="button" class="dismiss" aria-label="Close"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><path d="m5 5 14 14M19 5 5 19"/></svg></button>';
const tour = `<dialog id="tour" class="popup film" aria-label="30 second workspace tour">${close}${video('walkthrough')}</dialog>`;
const tileArt = '<span class="tile-art" aria-hidden="true"></span>';
const plus = '<span class="plus" aria-hidden="true"></span>';
const tiles = `<div class="tiles">${join(highlights, ([key,label])=>
  `<a class="feature-tile ${key}" ${key === 'sign' ? 'id="docs" ' : ''}href="/features/${key}/" data-modal="detail-${key}">${tileArt}<span>${label}</span>${plus}</a>`)}</div>
  ${join(highlights, ([key,label,headline,body,url,action]) => `<dialog class="popup feature-info ${key}" id="detail-${key}" aria-labelledby="title-${key}">
    ${close}<div class="popup-art">${tileArt}</div>
    <div class="popup-copy"><p class="eyebrow">${label}</p><h2 id="title-${key}">${headline}</h2><p>${body}</p>
    <div class="related">${link('/features/'+key+'/', 'Explore '+features[key][0])}${link(url, action)}</div></div>
  </dialog>`)}`;
const storageChoices = `<div class="locations">${join(storage, ([heading, body], i) =>
  `<details><summary><span class="location-art" aria-hidden="true"></span>${heading}${plus}</summary>
  <p>${body}${i === 2 ? ' AWS charges apply to your account.' : ''}</p></details>`)}</div>`;
const headingRow = (heading, action) => `<div class="heading-row"><h2>${heading}</h2>${action}</div>`;
const categories = [
  ['Organise &amp; share', ['tags','workspaces','requests','embedding']],
  ['Create &amp; automate', ['docs','spreadsheets','receipts','automations']],
  ['Connect &amp; protect', ['sync','recovery','google-drive']]
];
const compareLinks = `<div class="directory">${join(Object.entries(comparisons), ([slug,[name]])=>link('/compare/'+slug+'/', 'ShareSurface vs '+name))}</div>`;
const call = `<section class="cta"><div class="shell"><div><h2>Get started with ShareSurface.</h2><p>We’re inviting new users selectively. Currently free, with no credit card required.</p></div>${access}</div></section>`;
const pages = new Map();
function page(slug, name, description, html, withCall = true) {
  const path = slug ? '/' + slug + '/' : '/';
  if (pages.has(path)) throw Error('Duplicate path ' + path);
  pages.set(path, { title: slug ? name + ' | ShareSurface' : name, description, body: html + (withCall ? call : '') });
}

page('', 'ShareSurface | File sharing, on your terms', 'Work with files on your computer, in your own Amazon S3 bucket or in ShareSurface-managed storage. Share live collections with people and control AI access.',

  hero + tour +
  band(headingRow('Explore ShareSurface',link('/features/','All '+Object.keys(features).length+' features')) + tiles, 'highlights', 'people-and-ai') +
  example +
  band(headingRow('Choose where files live.',link('/storage/', 'Compare storage')) + storageChoices, 'storage-band', 'deployment') +
  band(`<div class="split answers"><div><h2>Quick answers</h2>${link('/help/', 'Search all FAQs')}</div>${faqBlock([faq[1],faq[2],faq[3],faq[6]])}</div>`,'tint','get-started')
);

page('features','Features','Explore Surfaces, document editing, storage, collaboration, automation and controlled AI access.',
  `<section class="shell section catalogue"><div class="heading-row"><h1>Explore features</h1>${link('/guides/#watch','Watch the tour')}</div>
  ${tiles}<div class="feature-groups">${join(categories, ([heading, keys])=>
    `<section><h2 class="compact">${heading}</h2>${folds(keys.map(key => [features[key][0], features[key][1]+'<br>'+link('/features/'+key+'/', 'Learn more')]))}</section>`)}</div></section>`);
for (const [key, [name, blurb, image, details, related]] of Object.entries(features)) {
  const extra = key === 'surfaces' ? example + band(`<div class="split reverse">${shot('recipient','Client view with sample files')}${video('surfaces')}</div>`,'tint')
    : ['sync','recovery'].includes(key) ? '<div class="shell">' + link('/downloads/', 'Get the desktop app') + '</div>' : '';
  const art = image ? shot(image)
    : key === 'sign' ? `<div class="sign popup-art">${tileArt}</div>`
    : key === 'recovery' ? '<div class="protect-art" aria-hidden="true"></div>' : '';
  page('features/'+key, name, blurb,
    title('<a href="/features/">Features</a>',name,blurb) +
    band(art ? `<div class="split feature-body">${folds(details,true)}${art}</div>` : folds(details,true)) + extra +
    band(`<h2 class="compact">Related features</h2>${featureLinks(related)}`,'tint'));
}

page('use-cases','Use cases','See how to share project files, collect statements, maintain a press kit and connect an AI client.',
  title('Use cases','What’s on your list?','Choose a task to see how it works.') +
  band(`<div class="cases">${join(scenarios,([audience,heading,body,keys])=>`<details><summary><span><small class="eyebrow">${audience}</small>${heading}</span></summary><p>${body}</p>${featureLinks(keys)}</details>`)}</div>`));
page('compare','Compare file sharing services','Compare six file sharing workflows with ShareSurface using each provider’s own documentation.',
  title('Comparisons','Which sharing workflow fits?','Pick a service to compare how you share and collect files.') +
  band(compareLinks + '<p>Each guide covers a specific task. Sharing options can depend on the plan and administrator settings.</p>'));
for (const [slug, [name, task, other, ours, question, url, source, related]] of Object.entries(comparisons)) {
  const heading = 'ShareSurface vs '+name;
  page('compare/'+slug, heading, task + '. Compare how '+name+' and ShareSurface handle it.',
    title('<a href="/compare/">Comparisons</a>',heading,task) +
    band(`<div class="split compare"><div><h2>${name}</h2><p>${other}</p>${link(url, source)}</div><div><h2>ShareSurface</h2><p>${ours}</p>${featureLinks(related)}</div></div>`) +
    band(block('Choosing between them',question,'ShareSurface is currently free and requires no credit card. If you bring your own S3 bucket, your AWS costs still apply. Check the other provider’s current plan and administrator settings for your requirements.',link('/storage/','Compare storage choices')),'tint'));
}

export { storageChoices, folds, pages, page, title, band, block, list, access, contact, video, shot, link };
