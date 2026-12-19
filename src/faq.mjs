import { faq } from './content.mjs';
import { countryNames } from './regions.mjs';

// Each question has a stable fragment so a product page can link to an answer.
const topics = {
  all: 'All questions',
  access: 'Pricing &amp; access',
  storage: 'Storage',
  sharing: 'Sharing',
  files: 'File tools',
  ai: 'AI &amp; privacy',
  security: 'Security'
};

export const quantum = [
  'How do you protect against quantum attacks?',
  'Our website and web app support hybrid post-quantum key exchange. On compatible connections, this helps protect traffic recorded today from decryption by future quantum computers.'
];

const questions = [
  ['pricing', 'access', faq[1], '/pricing/', 'Pricing details'],
  ['files', 'storage', [
    'Where can I keep my files?',
    'Choose our fully managed cloud, share from your computer or a compatible server, or bring your own supported cloud storage. You can combine all three in one workspace.'
  ], '/storage/', 'Compare storage options'],
  ['clients', 'sharing', faq[3], '/features/surfaces/', 'Explore Surfaces'],
  ['ai-access', 'ai', faq[6], '/features/ai/', 'Manage AI connections'],
  ['access', 'access', faq[2], '/contact/', 'Get help with access'],
  ['post-quantum', 'security', quantum, '/security/#post-quantum', 'What we test and where it applies'],
  ['find-files', 'files', [
    'Can I search inside documents?',
    'Yes. Enter a phrase in Discover to see matches inside supported files. Some file types and sizes only support searches by name or metadata.'
  ], '/features/search/', 'See smart search'],
  ['signing', 'files', [
    'How do e-signatures work?',
    'Open a supported PDF in Sign. Assign fields, choose the signing order and invite recipients. Each signer uses an assigned account or an email code. The completed document comes with a completion certificate.'
  ], '/features/sign/', 'Explore ShareSurface Sign'],
  ['editing', 'files', [
    'Can we edit the same document?',
    'Yes. You can collaborate on eligible documents and spreadsheets in the browser. Editing the original depends on file type, permissions and storage support. Use Save a copy when you can’t update the original.'
  ], '/features/docs/', 'Explore Docs'],
  ['automations', 'files', [
    'Can I tag files automatically?',
    'Yes. Use an upload rule to label incoming files or schedule a search that adds a tag to matching files. Check which live shares use that tag before you switch on the rule.'
  ], '/features/automations/', 'Explore automations'],
  ['surfaces', 'sharing', [
    'How does a Surface work?',
    'A Surface collects files by tag. For example, tag a file with both Acme and Approved to add it to a collection that requires both. A client with a live invitation sees matching cloud files when they refresh the same link.'
  ], '/#how-it-works', 'Try changing a tag'],
  ['cloud-account', 'storage', faq[0], '/guides/', 'Set up storage'],
  ['regions', 'storage', [
    'Can I choose a storage region?',
    `Yes. Choose a managed file region in ${countryNames}. Use Add storage to connect one managed location per available region in a workspace. Adding London leaves existing files where they are. Account records and some processing can take place outside your chosen file region.`
  ], '/storage/#regions', 'See managed storage regions'],
  ['workspace-security', 'security', [
    'Where do I manage workspace security?',
    'Choose People and access, then Security Center. Owners can require a passkey, approve email domains and protect files through a date or with a legal hold. Owners and admins can check alerts and export recorded events.'
  ], '/security/center/', 'Read the Security Center guide'],
  ['file-requests', 'sharing', [
    'Can clients upload files without seeing other submissions?',
    'Yes. Give the contributor Upload permission only. Leave View and Download off so they can add files without browsing the collection.'
  ], '/features/requests/', 'Set up a file request'],
  ['tags', 'sharing', faq[4], '/features/tags/', 'Explore tags'],
  ['offline', 'storage', faq[5], '/downloads/', 'Get the desktop app'],
  ['multiple-locations', 'storage', faq[7], '/features/sync/', 'How sync works'],
  ['revoke', 'ai', [
    'How do I disconnect an AI tool?',
    'Open AI connections in Settings. Revoke one approved client or remove the connection to stop future access for all its clients. The AI provider may retain material it has already received.'
  ], '/security/', 'Review access controls'],
  ['encryption', 'security', [
    'Can I encrypt workspace files?',
    'Yes. The workspace owner can set up encrypted files in the Windows or Mac app and approve devices. Keep the recovery key separate from your files. A password reset cannot restore the key.'
  ], '/security/', 'Explore security']
];

export function helpPage() {
  const filters = Object.entries(topics).map(([key, name]) =>
    `<button type="button" data-filter="${key}" aria-pressed="${key === 'all'}" aria-controls="faq-list">${name}</button>`
  ).join('\n');
  const answers = questions.map(([key, topic, [question, answer], path, label]) =>
    `<details id="${key}" data-topic="${topic}">
      <summary>${question}</summary>
      <p>${answer}</p>
      ${path ? `<a href="${path}">${label} <span aria-hidden="true">→</span></a>` : ''}
    </details>`
  ).join('\n');
  return `<div class="faq-explorer">
    <header class="faq-intro">
      <img src="/images/hero.webp" width="1800" height="800" alt="">
      <div class="shell">
        <p class="eyebrow">Frequently asked questions</p>
        <h1>How can we help?</h1>
        <label class="faq-search" hidden>
          <span class="sr-only">Search questions and answers</span>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input type="search" autocomplete="off" placeholder="Search pricing, sharing, AI…" aria-controls="faq-list">
        </label>
      </div>
    </header>
    <div class="shell faq-body">
      <div class="faq-filters" role="group" aria-label="Filter by topic" hidden>${filters}</div>
      <div class="faq-results">
        <div class="faq-summary">
          <h2>All questions</h2>
          <span role="status" aria-atomic="true"></span>
        </div>
        <div id="faq-list">${answers}</div>
        <div class="faq-empty" hidden>
          <p>Try a different word or search all topics.</p>
          <button class="button secondary" type="button">Clear filters</button>
        </div>
      </div>
      <aside class="faq-support">
        <h2>Still looking?</h2>
        <a href="/guides/">Browse the guides <span aria-hidden="true">→</span></a>
        <a href="/contact/">How to submit a support ticket</a>
      </aside>
    </div>
  </div>`;
}
