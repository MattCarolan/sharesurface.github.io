import { readFile } from 'node:fs/promises';
import { comparison } from './comparison.mjs';
import { audiences, portals, portalSample, locations, workflow, defence, directory, sharingSample, recoverySteps } from './showcase.mjs';
import { features } from './features.mjs';
import { scenarios, comparisons, storage, faq } from './content.mjs';

const fragment = async name => (await readFile(new URL(name + '.html', import.meta.url), 'utf8')).replaceAll('\r\n', '\n');
const [hero, exampleMarkup] = await Promise.all(['hero', 'example'].map(fragment));
const example = action => exampleMarkup.replace('{{learn-more}}', action);
const access = '<a class="button" href="https://app.sharesurface.com/apply.html">Request access <span aria-hidden="true">→</span></a>';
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

const close = '<button type="button" class="dismiss" aria-label="Close"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><path d="m5 5 14 14M19 5 5 19"/></svg></button>';
const tour = `<dialog id="tour" class="popup film" aria-label="30 second workspace tour">${close}${video('walkthrough')}</dialog>`;
const tileArt = '<span class="tile-art" aria-hidden="true"></span>';
const plus = '<span class="plus" aria-hidden="true"></span>';
const storageChoices = `<div class="locations">${join(storage, ([heading, body]) =>
  `<details><summary><span class="location-art" aria-hidden="true"></span>${heading}${plus}</summary>
  <p>${body}</p></details>`)}</div>`;
const headingRow = (heading, action) => `<div class="heading-row"><h2>${heading}</h2>${action}</div>`;
const compareLinks = `<div class="directory">${join(Object.entries(comparisons), ([slug,[name]])=>link('/compare/'+slug+'/', 'ShareSurface vs '+name))}</div>`;
const call = `<section class="cta"><div class="shell"><div><h2>Get started with ShareSurface.</h2><p>Limited access by approval. Currently free. No credit card required.</p></div>${access}</div></section>`;
const pages = new Map();
function page(slug, name, description, html, withCall = true) {
  const path = slug ? '/' + slug + '/' : '/';
  if (pages.has(path)) throw Error('Duplicate path ' + path);
  pages.set(path, { title: slug ? name + ' | ShareSurface' : name, description, body: html + (withCall ? call : '') });
}

const toolbox = [
  ['search','Discover','Find a brief by a phrase inside it.'],
  ['docs','Docs','Write and edit a proposal together.'],
  ['spreadsheets','Spreadsheets','Build the project budget as a team.'],
  ['sign','ShareSurface Sign','Collect signatures and verify the PDF.']
];
const everyday = `${headingRow('Work together in one place.',link('/features/','Explore all '+Object.keys(features).length+' features'))}
  <div class="tools-row">${join(toolbox,([key,name,body])=>`<a href="/features/${key}/" class="${key}"><span class="tool-art" aria-hidden="true">${pictures[key] && key !== 'search' ? `<img loading="lazy" decoding="async" src="/images/${key}.webp" alt="" width="${pictures[key][1]}" height="${pictures[key][2]}">` : tileArt}</span>
    <strong>${name}</strong><span>${body}</span></a>`)}</div>
  <div class="industry-links">
    <div><h3>See how other teams share files.</h3>${link('/industries/','Explore all industries')}</div>
    <div>${link('/industries/accounting/','Collect client statements')}
${link('/industries/architecture-engineering/','Issue updated drawings')}
${link('/industries/creative-agencies/','Publish a press kit')}</div>
  </div>`;

page('', 'ShareSurface | File sharing, on your terms', 'Organise files across folders, share a live link with clients and control AI access. Use your computer, your own cloud or ShareSurface managed storage.',
  hero + tour + example(link('/features/surfaces/','Explore Surfaces')) + audiences + portals + locations + workflow + defence +
  band(everyday, 'everyday', 'docs') +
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
  surfaces: link('#how-it-works','Try a live Surface')
};
for (const [key, [name, blurb, image, details, related]] of Object.entries(features)) {
  const extra = key === 'surfaces' ? example(link('/features/sharing/','Explore secure sharing')) + band(`<div class="split reverse">${shot('recipient','Client view with sample files')}${video('surfaces')}</div>`,'tint')
    : ['sync','recovery'].includes(key) ? '<div class="shell">' + link('/downloads/', 'Get the desktop app') + '</div>' : '';
  const art = key === 'portals' ? portalSample : key === 'sharing' ? sharingSample : key === 'ransomware' ? recoverySteps : image ? shot(image)
    : key === 'sign' ? `<div class="sign popup-art">${tileArt}</div>`
    : ['protection','recovery'].includes(key) ? '<div class="protect-art" aria-hidden="true"></div>' : '';
  page('features/'+key, name, blurb,
    title('<a href="/features/">Features</a>',name,blurb,featureActions[key] || '') +
    band(art ? `<div class="split feature-body">${folds(details,true)}${art}</div>` : '<div class="feature-steps">'+folds(details,true)+'</div>') + extra +
    band(`<h2 class="compact">Related features</h2>${featureLinks(related)}`,'tint'));
}

page('use-cases','Use cases','See how to share project files, collect statements, maintain a press kit and connect an AI client.',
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
