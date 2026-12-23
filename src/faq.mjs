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
    'Use our managed cloud, connect a computer or server, or bring your own Amazon S3 or Microsoft Azure Blob Storage. You can combine all three storage options in one workspace.'
  ], '/storage/', 'Compare storage options'],
  ['hosted-servers', 'storage', [
    'Can I use a server in a data centre or virtual machine?',
    'Yes. Use the ShareSurface desktop app to share folders on your own computer, a physical file server or a Windows virtual machine hosted with a provider such as Google Cloud or Oracle Cloud. For direct object storage connections, use Amazon S3 or Microsoft Azure Blob Storage.'
  ], '/storage/', 'See storage choices'],
  ['clients', 'sharing', faq[3], '/features/surfaces/', 'Explore Surfaces'],
  ['migration', 'storage', [
    'Can I migrate from Microsoft OneDrive or Google Drive?',
    'Yes. Import the whole drive or selected folders, keep the folder structure and add tags. Start now or schedule a single run within 30 days. Repeat for new or changed files only and choose whether to overwrite existing copies. The originals stay in your drive. Later edits in the drive need another import.'
  ], '/storage/#migration', 'Compare migration options'],
  ['ransomware', 'security', [
    'Which storage options include ransomware protection?',
    'All three. For managed storage, your own cloud or a connected computer or server, pause ShareSurface access to the affected location. Choose a time before the incident, check the available versions and restore the files you select. Recovery depends on the history you retain.'
  ], '/features/ransomware/', 'See how recovery works'],
  ['folders', 'files', [
    'Can I use Surfaces instead of browsing folders in Windows File Explorer?',
    'Yes. Connect your folder, then use tags to organise the same files in several Surfaces. A design can appear in your personal library and your team’s review queue. Choose a separate Surface for an outside organisation and share only the files it needs.'
  ], '/features/surfaces/', 'Organise with Surfaces'],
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
  ], '/features/collaboration/', 'Explore collaboration'],
  ['automations', 'files', [
    'Can I tag files automatically?',
    'Yes. Use text recognition (OCR) to suggest names and tags for supported scans. Apply tags on upload or schedule a search to tag matching files. Check which live shares use a tag before you switch on the rule.'
  ], '/features/automations/', 'Explore automations'],
  ['email-files', 'files', [
    'Can I send files to ShareSurface by email?',
    'Yes. Send attachments from your account email to your upload address and use rules to route and tag them. For eligible expense inboxes, enable forwarding in My Receipts and use the separate receipt address to keep evidence private.'
  ], '/features/email/', 'Set up email uploads'],
  ['surfaces', 'sharing', [
    'How does a Surface work?',
    'A Surface brings together files that match its tag rules. Share a live Surface with Harbour that requires both Harbour and Reports. Give a cloud file those tags and your client sees it when they refresh the link. Remove either tag to take it out of that view.'
  ], '/#how-it-works', 'Try changing a tag'],
  ['portal', 'sharing', [
    'Can I use my logo on a client portal?',
    'Yes. Owners and administrators can set a logo and colours for live Surfaces across a workspace. You can customise the appearance for one client. Single-file links and frozen selections keep their existing design.'
  ], '/features/portals/', 'Explore branded client portals'],
  ['snapshot', 'sharing', [
    'When should I choose a frozen selection?',
    'Use a live Surface for a link that keeps up with your work. For a one-off review, choose Frozen selection and pick up to 25 cloud files. You and your recipient can see the date and time the selection was frozen. Later matches and replacement versions stay out. A changed or removed version becomes unavailable, so keep a separate copy for your records.'
  ], '/features/sharing/', 'Choose sharing options'],
  ['watermarks', 'sharing', [
    'Can I share a file for viewing only?',
    'Yes. Leave View on and disable Download and Edit. For supported files, add a watermark with the recipient’s email address. A watermark discourages redistribution but cannot prevent screenshots.'
  ], '/features/sharing/', 'Protect a link'],
  ['history', 'sharing', [
    'Can I see who accessed a shared file?',
    'Open Surfaces, then All shares. The file access log covers the last 90 days of invitation activity, including views, downloads and denied requests. It shows what ShareSurface served. It cannot tell you whether someone read the file.'
  ], '/security/center/#history', 'Review invitation activity'],
  ['cloud-account', 'storage', faq[0], '/guides/', 'Set up storage'],
  ['regions', 'storage', [
    'Can I choose a storage region?',
    `Yes. Choose a managed file region in ${countryNames}. Use Add storage to connect one managed location per available region in a workspace. Adding London leaves existing files where they are. Account records and some processing can take place outside your chosen file region.`
  ], '/storage/#regions', 'See managed storage regions'],
  ['workspace-security', 'security', [
    'Where do I manage workspace security?',
    'Choose People and access, then Security Center. Owners can require a passkey, approve email domains and set retention dates or legal holds. Owners and admins can check alerts and export recorded events. Requiring passkey MFA blocks AI connections through MCP for that workspace.'
  ], '/security/center/', 'Read the Security Center guide'],
  ['dlp', 'security', [
    'Can we block sensitive files on external links?',
    'Owners can set data loss prevention (DLP) rules for workspace links to external recipients and public embeds. Start with Audit only. Block mode stops the whole link if a file is restricted, matches a rule or cannot be checked. Text inspection covers eligible TXT and CSV files up to 2 MiB.'
  ], '/security/center/#dlp', 'Check DLP coverage'],
  ['file-requests', 'sharing', [
    'Can clients upload files without seeing other submissions?',
    'Yes. Give the contributor Upload permission only. Leave View and Download off so they can add files without browsing the collection.'
  ], '/features/requests/', 'Set up a file request'],
  ['tags', 'sharing', faq[4], '/features/tags/', 'Explore tags'],
  ['offline', 'storage', faq[5], '/downloads/', 'Get the desktop app'],
  ['multiple-locations', 'storage', faq[7], '/features/cloud-storage/', 'Connect your own cloud'],
  ['recovery', 'files', [
    'How can I recover a deleted file or undo an edit?',
    'Open Trash to restore a file or folder, or choose Version History to roll back one file. Restore as lets you keep both versions where available. Recovery depends on retained versions and your storage permissions.'
  ], '/features/recovery/', 'Explore backup and recovery'],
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
