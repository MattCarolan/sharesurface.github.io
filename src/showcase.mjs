import { features } from './features.mjs';
import { regionCount } from './regions.mjs';

const drawings = {
  shield:'<path d="M12 2 3.8 5.3v5.3c0 5 3.7 9.2 8.2 11.4 4.5-2.2 8.2-6.4 8.2-11.4V5.3L12 2Z"/><path d="m8.6 11.9 2.4 2.4 4.7-5"/>',
  plan:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h4"/>',
  sparkle:'<path d="m10 4 2.5 7L19 13l-6.5 2L10 22l-2.5-7L1 13l6.5-2L10 4ZM19 2v6m-3-3h6"/>',
  laptop:'<rect x="4" y="4" width="16" height="12" rx="2"/><path d="M4 16 2 20h20l-2-4"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 1.5"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  tag:'<path d="M3 3h8l10 10-8 8L3 11Z"/><circle cx="8" cy="8" r="1"/>',
  search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/>'
};
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${drawings[key]}</svg>`;
const go = (url, label) => `<a class="arrow" href="${url}">${label}</a>`;
const learn = (key, label) => go('/features/'+key+'/', label || features[key][0]);

export const locations = `<section id="deployment" class="shell section location-story" data-highlight="storage">
  <div class="heading-row"><div><p class="eyebrow">Storage choices</p><h2>Keep your files where they are.</h2></div>${go('/storage/','Compare storage')}</div>
  <p class="location-lead">Combine all three storage options in one workspace. Start with the folders you already use.</p>
  <div class="storage-row">
    <div><span class="location-art" aria-hidden="true"></span><h3>ShareSurface cloud</h3><p>Choose from ${regionCount} regions in seven countries. Bring drawings stored in Sydney and budgets stored in London into the same project.</p></div>
    <div><span class="location-art" aria-hidden="true"></span><h3>Your computer or server</h3><p>Work with files on your Windows PC, Mac or office server without moving your entire library to the cloud.</p></div>
    <div><span class="location-art" aria-hidden="true"></span><h3>Your own cloud</h3><p>Keep using your own Amazon S3 or Microsoft Azure Blob Storage. Connect several locations and choose who can access each one.</p></div>
  </div>
  <div class="migration">
    <div><h3>Moving from OneDrive or Google Drive?</h3><p>Import folders now or schedule an import for later. Run it again to copy only new or changed files. You decide whether to replace existing copies.</p></div>
    <div>${learn('onedrive','Migrate from OneDrive')}${learn('google-drive','Migrate from Google Drive')}</div>
  </div>
</section>`;

export const workflow = `<section id="people-and-ai" class="shell workflow" aria-label="AI access and file automation">
  <article data-highlight="ai" class="ai">
    <p class="eyebrow">Controlled AI access</p>
    <h2>Choose what AI can read.</h2>
    <p>Ask your AI assistant to summarise a client’s purchasing policies for a consulting project. Give it read-only access to the policy text, keep interviews private and revoke access when the work ends.</p>
    ${learn('ai','Explore AI connections')}
    <div class="workflow-art" aria-hidden="true"><span class="tile-art"></span></div>
  </article>
  <article data-highlight="automations" class="automation-story">
    <p class="eyebrow">Intelligent automation</p>
    <h2>File statements as they arrive.</h2>
    <p>Financial advisors can route emailed statements to the right folder and apply a household tag. Accountants can use text from scans to suggest filenames and schedule a weekly delivery.</p>
    ${learn('automations','Explore automations')}
    <div class="automation-art" aria-hidden="true">${icon('mail')}<i></i>${icon('tag')}<i></i>${icon('clock')}</div>
  </article>
</section>`;

export const sharingSample = `<form class="sample invitation" hidden aria-labelledby="invitation-title">
  <div class="sample-bar"><strong id="invitation-title">Try a client invitation</strong><button type="reset">Reset</button></div>
  <fieldset class="sample-files">
    <legend class="sr-only">Example sharing settings for a cloud document</legend>
    <label>Share as
      <select name="type"><option>Live Surface</option><option value="snapshot">Frozen selection</option></select>
    </label>
    <label>Expires after
      <select name="expiry"><option>1 hour</option><option>24 hours</option><option selected>7 days</option><option>30 days</option></select>
    </label>
    <label>Require a passkey<input type="checkbox" name="key"></label>
    <label>Watermark with recipient’s email<input type="checkbox" name="watermark"></label>
    <label>Allow downloads<input type="checkbox" name="download"></label>
  </fieldset>
  <div class="sample-output">
    <strong>Recipient access</strong>
    <p class="sample-result" role="status" aria-atomic="true"></p>
    <p class="sample-explanation">Sample settings only. No invitation will be sent.</p>
  </div>
</form>`;

export const clientSharing = `<section class="client-story">
  <div class="shell section split">
    <div>
      <div data-highlight="portals">
        <p class="eyebrow">Branded client portals</p>
        <h2>Your brand on every client portal.</h2>
        <p>Give clients a familiar place to find their latest reports, drawings or artwork. Add your logo and colours to each Surface. Clients verify their email and open it without creating an account. Collect their documents privately with a separate upload link.</p>
        ${learn('portals','Explore client portals')}
      </div>
      <div data-highlight="sharing" class="safe-sharing">
        <h3>${icon('shield')} Set the terms of each invitation.</h3>
        <p>Give outside counsel a watermarked, view-only link for a day, or let a client download reports each month. Check 90 days of activity and revoke access when the work ends.</p>
        ${learn('sharing','Explore sharing controls')}
      </div>
    </div>
    ${sharingSample}
  </div>
</section>`;

export const groups = [
  ['layers','Surfaces and sharing', ['surfaces','portals','sharing','requests','workspaces','embedding']],
  ['plan','Everyday work', ['tags','search','dashboards','docs','spreadsheets','collaboration','images','sign']],
  ['sparkle','AI and automation', ['ai','automations','email','receipts']],
  ['laptop','Storage and migration', ['cloud-storage','sync','onedrive','google-drive']],
  ['shield','Security and recovery', ['protection','ransomware','recovery']]
];

export const directory = `<div class="shell feature-directory">
  <div class="find-feature" hidden>
    <label for="feature-search">${icon('search')}<span class="sr-only">Search all features</span></label>
    <input id="feature-search" type="search" placeholder="Search features" autocomplete="off" aria-controls="feature-results">
    <span role="status" aria-atomic="true"></span>
  </div>
  <div id="feature-results">
    ${groups.map(([art,name,keys])=>`<section>
      <h2>${icon(art)}${name}</h2>
      <div>${keys.map(key=>`<a href="/features/${key}/"><strong>${features[key][0]}</strong><span>${features[key][1]}</span></a>`).join('')}</div>
    </section>`).join('')}
  </div>
  <p class="feature-empty" hidden>Try another word or <button type="button">show all features</button>.</p>
  <div class="directory-extras">${go('/security/center/','Security Center')}${go('/trust/','Trust Center')}${go('/industries/','Explore industries')}</div>
</div>`;
