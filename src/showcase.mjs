import { features } from './features.mjs';
import { regionCount } from './regions.mjs';

const drawings = {
  person:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/>',
  team:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5a5 5 0 0 1 4 5.5"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.25" ry="9.5"/><path d="M2.5 12h19"/>',
  shield:'<path d="M12 2 3.8 5.3v5.3c0 5 3.7 9.2 8.2 11.4 4.5-2.2 8.2-6.4 8.2-11.4V5.3L12 2Z"/><path d="m8.6 11.9 2.4 2.4 4.7-5"/>',
  restore:'<path d="M3.5 10A8.7 8.7 0 1 1 5 17M3 4v6h6M12 7v5l3.5 2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 1.5"/>',
  check:'<path d="m5 12 4 4 10-10"/>',
  plan:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h4"/>',
  sparkle:'<path d="m10 4 2.5 7L19 13l-6.5 2L10 22l-2.5-7L1 13l6.5-2L10 4ZM19 2v6m-3-3h6"/>',
  laptop:'<rect x="4" y="4" width="16" height="12" rx="2"/><path d="M4 16 2 20h20l-2-4"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  tag:'<path d="M3 3h8l10 10-8 8L3 11Z"/><circle cx="8" cy="8" r="1"/>',
  search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/>'
};
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${drawings[key]}</svg>`;
const go = (url, label) => `<a class="arrow" href="${url}">${label}</a>`;
const learn = (key, label) => go('/features/'+key+'/', label || features[key][0]);

export const audiences = `<section class="shell audience" aria-label="Ways to use Surfaces">
  <div>${icon('person')}<h3>For yourself</h3><p>Skip the hunt through nested folders in Windows File Explorer. See your entire project in one Surface without moving any files.</p></div>
  <div>${icon('team')}<h3>For your team</h3><p>Give everyone a shared Surface for work in progress. The same report can appear in the project view and the finance team’s view.</p></div>
  <div>${icon('globe')}<h3>Across organisations</h3><p>Give an outside partner a link to the approved reports. Keep working notes and internal budgets out of their Surface.</p></div>
</section>`;

export const portalSample = `<div class="portal-studio" data-colour="teal">
  <div class="portal-window">
    <div class="portal-banner">
      <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true"><path d="M1 34 18 5l5 9-12 20Zm14 0 10-17 10 17H25l-2-4-2 4Z"/></svg>
      <strong>North Studio</strong>
    </div>
    <div class="portal-content">
      <small>Riverside rebrand</small>
      <strong>Ready for review</strong>
      <div>${icon('plan')} Brand guidelines.pdf</div>
      <div>${icon('plan')} New packaging.pdf</div>
      <p>${icon('clock')} <span>View only <span aria-hidden="true">·</span> Expires in 7 days</span></p>
    </div>
    <div class="portal-byline">Shared with <img src="/images/wordmark.png" alt="ShareSurface" width="105" height="16" loading="lazy"></div>
  </div>
  <fieldset hidden>
    <legend class="sr-only">Colour for this sample client portal</legend>
    <span aria-hidden="true">Try a brand colour</span>
    ${['teal','indigo','plum'].map((colour,i)=>`<label><input class="sr-only" type="radio" name="brand" value="${colour}" aria-label="${colour}"${i===0?' checked':''}><span data-colour="${colour}">${icon('check')}</span></label>`).join('')}
  </fieldset>
</div>`;

export const portals = `<section class="client-story">
  <div class="shell section split reverse">
    ${portalSample}
    <div>
      <div data-highlight="portals">
        <p class="eyebrow">Branded client portals</p>
        <h2>Give every client a place to come back to.</h2>
        <p>Add your logo and colours to a live Surface. Clients verify their email, then open their files without creating an account. Use a separate upload-only link to collect documents privately.</p>
        ${learn('portals','Create a client portal')}
      </div>
      <div data-highlight="sharing" class="safe-sharing">
        <h3>${icon('shield')} Secure sharing</h3>
        <p>Require a passkey, watermark view-only documents with the recipient’s email and set an expiry. Review 90 days of link activity or revoke access.</p>
        ${learn('sharing','Explore sharing controls')}
      </div>
    </div>
  </div>
</section>`;

export const locations = `<section id="deployment" class="shell section location-story" data-highlight="storage">
  <div class="heading-row"><div><p class="eyebrow">Storage choices</p><h2>Keep files where you want them.</h2></div>${go('/storage/','Compare storage')}</div>
  <div class="storage-row">
    <div><span class="location-art" aria-hidden="true"></span><h3>ShareSurface cloud</h3><p>Start in your browser. Choose from ${regionCount} storage regions and add more locations as your team grows.</p></div>
    <div><span class="location-art" aria-hidden="true"></span><h3>Your computer or server</h3><p>Connect a Windows or Mac folder, or a private S3-compatible server. Work on the originals while your host is online.</p></div>
    <div><span class="location-art" aria-hidden="true"></span><h3>Your own cloud</h3><p>Connect multiple Amazon S3 buckets and Microsoft Azure Blob Storage containers. Set permissions for each location.</p></div>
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
    <p>Let your AI assistant read approved research notes while keeping contracts private. Give it read-only access to selected text, check what it can see and revoke access at any time.</p>
    ${learn('ai','Connect an AI assistant')}
    <div class="workflow-art" aria-hidden="true"><span class="tile-art"></span></div>
  </article>
  <article data-highlight="automations" class="automation-story">
    <p class="eyebrow">Intelligent automation</p>
    <h2>Put incoming files to work.</h2>
    <p>Send emailed invoices straight to Finance. Let ShareSurface read scans and suggest names and tags. Schedule a weekly email with matching files for your accountant.</p>
    ${learn('automations','Explore automations')}
    <div class="automation-art" aria-hidden="true">${icon('mail')}<i></i>${icon('tag')}<i></i>${icon('clock')}</div>
  </article>
</section>`;

export const defence = `<section class="defence" aria-label="Workspace protection">
  <div class="shell section">
    <div data-highlight="ransomware">
      <p class="eyebrow">${icon('restore')} Ransomware protection</p>
      <h2>Recover the files you need.</h2>
      <p>Protect files in ShareSurface cloud, your own cloud and connected computers or servers. After an attack, choose a time before the damage, review the versions available and restore the files you select.</p>
      ${learn('ransomware','See how recovery works')}
    </div>
    <div data-highlight="security">
      <p class="eyebrow">${icon('shield')} Enterprise security</p>
      <h2>Set the rules for your team.</h2>
      <p>Manage sign-in, approved domains and device access in the Security Center. Review alerts, export audit history and set policies for data loss prevention, retention and legal holds.</p>
      ${go('/security/center/','Explore the Security Center')}
    </div>
  </div>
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

export const recoverySteps = `<div class="recovery-timeline">
  <p class="eyebrow">Example recovery</p>
  <h3>Finding the last good copy</h3>
  <ol>
    <li><time>09:12</time><div><strong>The team saves its budget</strong><p>Version history keeps a copy.</p></div></li>
    <li><time>09:32</time><div><strong>Unexpected edits appear</strong><p>The budget and other files change within minutes.</p></div></li>
    <li><time>09:40</time><div><strong>The owner pauses access</strong><p>With affected devices isolated, the owner chooses 09:25 as the recovery point.</p></div></li>
    <li><time>10:15</time><div><strong>The team gets its budget back</strong><p>After checking the 09:12 copy, the owner restores it.</p></div></li>
  </ol>
</div>`;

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
