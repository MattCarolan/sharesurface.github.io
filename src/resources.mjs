import { page, title, band, block, list, folds, storageChoices, access, contact, video, shot, link } from './pages.mjs';
import { guides, updates, faq } from './content.mjs';
import { privacy, terms } from './legal.mjs';
import { helpPage, quantum } from './faq.mjs';
import { regions, regionCount, londonLive } from './regions.mjs';

const rows = [
  ['Who manages it?', 'ShareSurface', 'You', 'You, in your cloud account'],
  ['What do I need?', 'A browser and a selected region', 'The desktop app on a Windows PC or Mac, with access to the folder or server', 'A supported cloud account and permission to connect it'],
  ['Does my computer need to stay on?', 'No', 'Yes, for live requests', 'No'],
  ['How do I recover files?', 'Managed file history and Trash', 'Host version history and desktop Trash where available', 'File versioning and recovery permissions'],
  ['How does external sharing work?', 'Shared links can follow matching cloud files', 'Hosted files require separate approval and a connected host', 'Shared links can follow matching cloud files']
];

page('storage','Storage options','Compare fully managed cloud storage, your computer or server and your own cloud storage. See available managed storage regions.',
  title('Storage','Your files. Your choice.','Choose one storage option or combine all three in one workspace.') +
  band(storageChoices + `<div class="folds"><details id="compare-storage"><summary>Compare storage options side by side</summary>
    <div class="table-wrap" role="region" aria-label="Storage comparison" tabindex="0">
    <table><caption class="sr-only">Compare storage options</caption><thead><tr><th scope="col">Question</th><th scope="col">Fully managed cloud</th><th scope="col">Computer or server</th><th scope="col">Your own cloud</th></tr></thead>
    <tbody>${rows.map(([q, ...cells])=>`<tr><th scope="row">${q}</th>${cells.map(text=>`<td>${text}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <p>Browser uploads in Files support up to 10 MiB per file. Imports, backup, sync and editing have separate limits. Live editing depends on the file’s origin, permissions and storage support.</p></details></div>`) +
  band(block('Managed storage',`${regionCount} regions. ${regions.length} countries.`,
    (londonLive ? 'Add a fully managed location for each region you need. ' : 'Choose a region for your files. ') +
    'Account data and other processing may use different locations.',link('/trust/#storage','Review data flows')) +
  `<ul class="regions">${regions.map(([code,name,places])=>`<li><img src="/images/deployment/flag-${code}.svg" alt="" width="34" height="23"><div><strong>${name}</strong><br>${places.join(' and ')}</div></li>`).join('')}</ul>`,'tint','regions') +
  band(`<div class="split">${block('Linked locations','Keep originals in place.','Link a cloud location or a computer folder in Files. Use the desktop app to connect a compatible private storage server.',link('/guides/','Set up storage') + link('/downloads/','Get the desktop app'))}${shot('files')}</div>`));

page('security','Security FAQ','Learn about post-quantum protection in transit, desktop file encryption, access controls and privacy.',
  title('Security FAQ','How we protect your files','Explore encryption and access controls for your files, devices and AI tools.',link('/trust/','Trust Center and security questionnaire') + link('/security/center/','Security Center for admins')) +
  band(`<div class="split"><div>${folds([
    [quantum[0], quantum[1] + '</p><p>We verified hybrid TLS 1.3 connections to our website and web app. Before a server release, we test the app and selected cloud services for <a href="https://www.rfc-editor.org/rfc/rfc10024.html#section-4">X25519 with ML-KEM-768</a>.</p><p>Support depends on the device and connection. Hybrid key exchange doesn’t cover every sign-in or internal connection. Stored files and digital signatures use separate safeguards.', 'post-quantum'],
    ['How do you verify recipients?', 'External recipients verify their email with a code before opening a shared Surface. You choose what they can do and when their access expires.'],
    ['Can we connect our identity provider?', 'SAML single sign-on requires setup with ShareSurface for a verified organisation domain. Supported providers include Microsoft Entra ID, Okta and Google Workspace. Existing account sign-in remains available. A workspace owner can separately configure SCIM 2.0 with one Entra ID or Okta directory to manage membership. Deactivation removes workspace membership and leaves the account and stored files intact.', 'identity'],
    ['Can we restrict networks and computers?', 'Owners can limit account or workspace access by IP address. Include any required hosting computers and directory services. Workspace owners can block a registered desktop for that workspace. These settings cannot stop independent access to your own storage or recall downloaded files.', 'networks'],
    ['What can an AI tool read?', 'Approve each client and inspect the text files it can read. Live rules can include future matches. <a href="/features/ai/">Explore AI connections</a>.'],
    ['Can I encrypt workspace files?', 'Managed cloud storage uses server-side encryption. Workspace owners can also set up Encrypted files in the desktop app and approve devices. This mode encrypts the content, names and tags of files you upload through it. Keep the recovery key separate. Resetting your password won’t recover encrypted files. Use ordinary Files for browser editing and live Surfaces.', 'encryption'],
    ['How do I limit storage access?', 'Choose which folders your computer shares. For your own cloud storage, restrict access to a folder and allow writes only when needed.'],
    ['Where does my data go?', 'You choose where managed files live. Account records, permission checks and transfers may use other regions. See the <a href="/privacy/">privacy policy</a>.'],
    ['Can I revoke access?', 'Yes. Review workspace membership, shared links, public embeds and AI connections separately. Revoking a grant leaves other permissions and existing downloads intact.']
  ])}${link('/contact/#security','Report a security issue')}</div><div class="protect-art" aria-hidden="true"></div></div>`));

page('security/center','Security Center for workspace administrators',
  'Set up passkey MFA, approved email domains, sharing rules, activity alerts, audit exports, retention dates and legal holds in ShareSurface.',
  title('Workspace administration','Security Center','Choose a workspace, then open People and access → Security Center. Owners set the rules. Owners and administrators can review access and download activity.',
    link('/trust/', 'Review the security questionnaire')) +
  band(list([
    ['Require a passkey after sign-in','Within ten minutes of signing in, open Profile settings → Security → My account and start passkey setup. Save the recovery code offline and confirm it. If you lose both, a password reset cannot restore workspace access. Ask your team to enrol first. Verify your passkey within five minutes before turning Require MFA on or off. All members and guests need a verified passkey to open the workspace. Verify each desktop sign-in separately for up to eight hours. A host without approval cannot serve protected files. Enforcing MFA blocks MCP clients. External links, embeds and scheduled jobs keep their own access rules.', 'mfa'],
    ['Choose a policy by storage type','For example, choose Confidential for a client’s fully managed files to require 30-day external links and block public embeds and AI connections. Choose No AI connections for a hosted folder’s storage type. Policies apply across the workspace, to a storage type or to external sharing. A stricter rule can block a mixed Surface in full. Revoke any grant that should stay closed after you relax a rule.', 'policies'],
    ['Approve email domains','Enter exact domains, one per line. Include each permitted subdomain separately. This restricts workspace invitations, file and Surface links for external recipients, automated file emails and new external signature requests. It also blocks public embeds and unnamed invitations. Current members, directory provisioning and previously sent signature requests are separate.', 'domains'],
    ['Investigate alerts and export history','Open or refresh the Security Center to check for risky changes, unusual bursts of downloads, sharing or deletions, and invitations without named recipients. Alerts use current settings and up to the latest 100 events in the past 24 hours. They do not send notifications or block activity. Search older workspace events by date, person, storage type or action. Workspace audit history has no configured age limit. Export matching records as CSV or JSON. Some operations, including direct access outside ShareSurface, are outside the log.', 'audit'],
    ['Protect files during a review','Set a retention date for fully managed storage, your own cloud or a computer or server. Protection continues through the selected UTC day. A legal hold remains until the owner releases it. These controls restrict supported changes such as overwrites and moves to Trash. Expiry does not delete files. They cannot prevent changes made directly on a computer or in a bucket, preserve all backups or temporary signing copies, or override provider lifecycle rules. Use separate preservation measures if you need an immutable archive.', 'holds']
  ])) + band(link('/storage/','Compare storage options') + link('/features/workspaces/','Explore client workspaces'),'tint'));

page('pricing','Pricing and access','ShareSurface is currently free. No credit card required. Request access with your email address.',
  title('Pricing','ShareSurface is currently free.','No credit card required. Limited access by approval.',`<div class="actions">${access}${link('/help/#access','How access works')}</div>`) +
  band(`<div class="pricing-storage">${block('Included','All three storage options.','Use our Fully Managed Cloud, share using your Own Computer/Server Storage or bring your own Cloud Storage.')}${storageChoices}${link('/storage/','Compare storage options')}</div>`), false);

page('downloads','Desktop downloads','Get ShareSurface for Windows or Mac through your signed-in workspace. Connect, sync and back up selected folders.',
  title('Downloads','ShareSurface for Windows and Mac','Sign in, open Profile settings and look for Desktop apps.',`<div class="actions"><a class="button" href="https://app.sharesurface.com/">Open ShareSurface</a></div>`) +
  band(`<div class="split platforms"><div><img src="/images/deployment/windows.svg" width="44" height="44" alt=""><h2>Windows</h2><p>Install the 64-bit MSI. Share a folder directly from File Explorer.</p></div>
    <div><img src="/images/deployment/macos.svg" width="76" height="44" alt=""><h2>Mac</h2><p>Use an Apple silicon Mac with macOS 15 or later. Drag ShareSurface to Applications.</p></div></div>`) +
  band(folds([
    ['What should I know before installing?', 'The Windows build uses a self-signed certificate and the Mac build uses an ad hoc signature. Your device or organisation may restrict installation. <a href="/contact/">Contact support</a> if you need help.'],
    faq[5], faq[7]
  ]) + link('/guides/', 'Read the setup guides'),'tint'));

page('about','About ShareSurface','The story of ShareSurface, which began in 2013 and is operated by Untitled Software in Vancouver, Canada.',
  title('Our story','Why we built ShareSurface','One file can belong to more than one project.') +
  band(`<div class="split">${list([
    ['It started in 2013', 'Cloud storage still left us hunting through folders for the right version of a file.'],
    ['One brief, three audiences', 'We rebuilt ShareSurface so a design brief could appear in team, client and launch collections. Just change the tags.'],
    ['Vancouver, Canada', `Untitled Software operates ShareSurface. For help, sign in to ${contact}.`]
  ])}${shot('surfaces')}</div>`));

page('guides','How-to guides','Watch a client handover and learn to connect storage, share a Surface, restore a version and approve AI access.',
  title('Guides','Get started with ShareSurface','Watch the 30-second tour or pick a task.') +
  band(`<div class="split"><div>${folds(guides)}${link('/#how-it-works','Try changing a tag')}</div>${video('walkthrough')}</div>`,'','watch'));
page('help','FAQ and help centre','Find answers about sign-in, invitations, storage and file access. Contact ShareSurface support.',
  helpPage(),false);
page('contact','Contact and support','Get help from Untitled Software with ShareSurface access, storage, privacy or security questions.',
  title('Contact','Submit a support ticket','Sign in to ShareSurface, open <strong>Help Desk</strong> and select <strong>New ticket</strong>.','<div class="actions"><a class="button" href="https://app.sharesurface.com/">Sign in to ShareSurface</a></div>') +
  band(folds([
    ['Account and product help', 'Include your operating system, the time of the issue and any error message. Leave out passwords, verification codes, recovery keys and private files.'],
    ['Report a security issue', `Start your ticket subject with “Security”. Describe the affected feature and what you observed. Redact sensitive details and ask how to transfer any private evidence before sending it.`,'security'],
    ['Privacy requests', `Start your ticket subject with “Privacy”. Include the account or workspace involved and the request you want us to consider. See our <a href="/privacy/">privacy policy</a>.`],
    ['Service status', 'Check whether your browser can reach the <a href="https://app.sharesurface.com/status.html">ShareSurface app</a>.']
  ]) + link('/help/','Search the FAQ')),false);
page('updates','What’s new','Recent improvements to ShareSurface storage, editing, recovery and file browsing.',
  title('Product updates','What’s new in ShareSurface','Some features require the latest desktop app.') + band(folds(updates, true)));
for (const [path, name, sections] of [['privacy','Privacy policy',privacy],['terms','Terms of use',terms]]) {
  page(path, name, name+' for ShareSurface, operated by Untitled Software in Vancouver, British Columbia, Canada.',
    title('Untitled Software',name,path === 'privacy' ? 'Last updated 19 December 2026' : 'Last updated 17 December 2026') + band(list(sections)),false);
}
