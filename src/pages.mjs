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
const grid = rows => `<div class="grid">${join(rows, ([name, text, action]) => `<article><h3>${name}</h3><p>${text}</p>${action || ''}</article>`)}</div>`;
const faqBlock = rows => `<div class="questions">${join(rows, ([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`)}</div>`;
const list = rows => `<div class="reading">${join(rows, ([heading, body, id])=>`<section${id ? ` id="${id}"` : ''}><h2>${heading}</h2><p>${body}</p></section>`)}</div>`;
const featureLink = slug => link('/features/' + slug + '/', features[slug][0]);
const featureLinks = keys => `<div class="related">${join(keys.split(' '), featureLink)}</div>`;
const cards = keys => grid(keys.map(key=>[features[key][0],features[key][1],link('/features/'+key+'/', 'Explore '+features[key][0])]));
const compareLinks = `<div class="directory">${join(Object.entries(comparisons), ([slug,[name]])=>link('/compare/'+slug+'/', 'ShareSurface vs '+name))}</div>`;
const call = `<section class="cta"><div class="shell"><div><h2>Request access to ShareSurface</h2><p>We’re accepting new accounts selectively. ShareSurface is currently free. No credit card required.</p></div>${access}</div></section>`;
const pages = new Map();
function page(slug, name, description, html, withCall = true) {
  const path = slug ? '/' + slug + '/' : '/';
  if (pages.has(path)) throw Error('Duplicate path ' + path);
  pages.set(path, { title: slug ? name + ' | ShareSurface' : name, description, body: html + (withCall ? call : '') });
}

page('', 'ShareSurface | File sharing, on your terms', 'Work with files on your computer, in your own Amazon S3 bucket or in ShareSurface-managed storage. Share live collections with people and control AI access.',
  hero + example +
  band(block('Storage options', 'Choose where your files live.', 'Use one location or connect several. You can open the originals without moving your files.', link('/storage/', 'Compare storage options')) + grid(storage), 'tint', 'deployment') +
  band(`<div class="split reverse">${shot('discover')}${block('Discover', 'Find the brief, even if you forgot its name.', 'Search for a phrase from the project. See where it appears in a document, open the file and add a tag to bring it into the right Surface.', featureLink('search'))}</div>`) +
  band(block('Inside the workspace', 'From the first draft to the signed PDF.', 'Write a proposal, work on the budget with a colleague and send the finished document for signature.', link('/features/', 'View all features')) + cards(['docs','spreadsheets','sign','automations','recovery','requests']), 'tint','docs') +
  band(`<div class="split">${block('People and AI', 'See exactly what your AI assistant can read.', 'Your client can download the approved artwork. Your research assistant can read the brief. Give each AI client read-only access to selected text, inspect the list and revoke access when the work is done.',featureLink('ai') + featureLink('workspaces'))}${shot('ai')}</div>`,'','people-and-ai') +
  band(`<div class="split">${block('Security and privacy','Choose who gets access.', 'Set sharing permissions and expiry dates, verify invited recipients by email and use approved desktop devices for encrypted workspace files.', link('/security/','Explore security'))}${block('Our story','Built on experience since 2013.', 'Untitled Software builds ShareSurface in Vancouver, Canada. We rebuilt it around what files contain, where they live and who needs them.',link('/about/','Read our story'))}</div>`,'navy','our-story') +
  band(`<div class="split">${block('Comparisons','How does ShareSurface fit your work?', 'Compare common tasks, from collecting submissions to sharing a changing set of files.',link('/use-cases/','Browse use cases'))}${compareLinks}</div>`) +
  band(`<div class="split">${block('Pricing','Currently free to use.', 'No credit card required. If you connect your own S3 bucket, AWS charges for your account still apply.',link('/pricing/','Pricing and access'))}<div><h2 class="compact">Common questions</h2>${faqBlock([faq[0],faq[2],faq[3],faq[5]])}${link('/help/','Visit the help centre')}</div></div>`,'tint','get-started')
);

page('features','Features','Explore Surfaces, document editing, storage, collaboration, automation and controlled AI access.',
  title('Product','What you can do with ShareSurface','Follow a file from the day it arrives to the moment you share, sign or archive it.',link('/guides/#watch','Watch the workspace tour')) +
  band('<h2>Find and share files</h2>' + cards(['surfaces','search','tags','workspaces','requests','embedding'])) +
  band('<h2>Create and collaborate</h2>' + cards(['docs','spreadsheets','sign','receipts','automations','ai']),'tint') +
  band('<h2>Connect and protect your files</h2>' + cards(['sync','recovery','google-drive']) +
    `<div class="related">${link('/storage/','Compare storage options')}${link('/downloads/','Windows and Mac apps')}</div>`)
);
for (const [key, [name, blurb, image, details, related]] of Object.entries(features)) {
  const extra = key === 'surfaces' ? example + band(`<div class="split reverse">${shot('recipient','Client view with sample files')}${video('surfaces')}</div>`,'tint')
    : ['sync','recovery'].includes(key) ? '<div class="shell">' + link('/downloads/', 'Get the desktop app') + '</div>' : '';
  page('features/'+key, name, blurb,
    title('<a href="/features/">Features</a>',name,blurb) +
    band(image ? `<div class="split">${list(details)}${shot(image)}</div>` : list(details)) + extra +
    band(`<h2 class="compact">Related features</h2>${featureLinks(related)}`,'tint'));
}

page('use-cases','Use cases','See how to share project files, collect statements, maintain a press kit and connect an AI client.',
  title('Use cases','Start with a job you need to do.','Choose a workflow to see the steps and the features behind it.') +
  band(`<div class="cases">${join(scenarios,([audience,heading,body,keys])=>`<article><p class="eyebrow">${audience}</p><h2>${heading}</h2><p>${body}</p>${featureLinks(keys)}</article>`)}</div>`));
page('compare','Compare file sharing services','Compare six file sharing workflows with ShareSurface using each provider’s own documentation.',
  title('Comparisons','Which sharing workflow fits?','Compare how you deliver files, collect submissions and decide who can see future updates.') +
  band(compareLinks + '<p>Each guide covers a specific task. Sharing options can depend on the plan and administrator settings.</p>'));
for (const [slug, [name, task, other, ours, question, url, source, related]] of Object.entries(comparisons)) {
  const heading = 'ShareSurface vs '+name;
  page('compare/'+slug, heading, task + '. Compare how '+name+' and ShareSurface handle it.',
    title('<a href="/compare/">Comparisons</a>',heading,task) +
    band(`<div class="split compare"><div><h2>${name}</h2><p>${other}</p>${link(url, source)}</div><div><h2>ShareSurface</h2><p>${ours}</p>${featureLinks(related)}</div></div>`) +
    band(block('Choosing between them',question,'ShareSurface is currently free and requires no credit card. If you bring your own S3 bucket, your AWS costs still apply. Check the other provider’s current plan and administrator settings for your requirements.',link('/storage/','Compare storage choices')),'tint'));
}

export { pages, page, title, band, block, grid, list, faqBlock, access, contact, video, shot, link };
