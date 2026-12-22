import { page, title, band, block, list, folds, storageChoices, access, contact, video, shot, link } from './pages.mjs';
import { guides, featuredUpdates, updates, faq } from './content.mjs';
import { privacy, terms } from './legal.mjs';
import { helpPage, quantum } from './faq.mjs';
import { regions, regionCount, londonLive } from './regions.mjs';

const rows = [
  ['Who manages it?', 'ShareSurface', 'You', 'You, in your cloud account'],
  ['What do I need?', 'A browser and a selected region', 'The desktop app on a Windows PC or Mac, with access to the folder or server', 'An Amazon S3 bucket or Azure Blob container and permission to connect it'],
  ['Does my computer need to stay on?', 'No', 'Yes, for live requests', 'No'],
  ['How do I recover files?', 'Managed file history and Trash', 'Host version history and desktop Trash where available', 'File versioning and recovery permissions'],
  ['Can I recover from ransomware?', 'Yes, using retained versions', 'Yes, using available history on your computer or server', 'Yes, using available versions in your own cloud'],
  ['How does external sharing work?', 'Shared links can follow matching cloud files', 'Hosted files require separate approval and a connected host', 'Shared links can follow matching cloud files']
];

page('storage','Storage options','Combine managed storage, your computer or server, Amazon S3 and Azure Blob Storage in one workspace. Migrate from Google Drive or OneDrive.',
  title('Storage','Keep your files where they work best.','Connect a folder on your computer, bring your own cloud or choose a managed region. Use all three in one workspace.', link('#migration','Migrate from OneDrive or Google Drive')) +
  band(storageChoices + `<div class="folds"><details id="compare-storage"><summary>Compare storage options side by side</summary>
    <div class="table-wrap" role="region" aria-label="Storage comparison" tabindex="0">
    <table><caption class="sr-only">Compare storage options</caption><thead><tr><th scope="col">Question</th><th scope="col">Fully managed cloud</th><th scope="col">Computer or server</th><th scope="col">Your own cloud</th></tr></thead>
    <tbody>${rows.map(([q, ...cells])=>`<tr><th scope="row">${q}</th>${cells.map(text=>`<td>${text}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <p>Browser uploads in Files support up to 10 MiB per file. Imports, backup, sync and editing have separate limits. Live editing depends on the file’s origin, permissions and storage support.</p></details></div>`) +
  band(block('Managed storage',`${regionCount} regions. ${regions.length} countries.`,
    (londonLive ? 'Add a fully managed location for each region you need. ' : 'Choose a region for your files. ') +
    'Account data and other processing may use different locations.',link('/trust/#storage','Review data flows')) +
  `<ul class="regions">${regions.map(([code,name,places])=>`<li><img src="/images/deployment/flag-${code}.svg" alt="" width="34" height="23"><div><strong>${name}</strong><br>${places.join(' and ')}</div></li>`).join('')}</ul>`,'tint','regions') +
  band(`<div class="split">${block('Linked locations','Open originals without moving them.','Give your team access to the folders it needs across several Amazon S3 buckets, Azure Blob containers and connected computers. Choose a default location for each workspace. Linking a location leaves the original files in place.',link('/features/cloud-storage/','Connect your cloud') + link('/downloads/','Connect a computer'))}${shot('files')}</div>`) +
  band(`<div class="split compare">${block('Migration','Bring your files from OneDrive or Google Drive.','Copy selected folders or your whole drive to a location you choose. Keep the folder structure and apply tags as you import. Start now or schedule a single run within 30 days. For the final handover, copy only new or changed files and decide whether to overwrite existing copies.',link('/features/onedrive/','Migrate from OneDrive') + link('/features/google-drive/','Migrate from Google Drive'))}
    ${block('Ransomware protection','Recover across all three storage options.','Pause ShareSurface access to the affected location. Choose a time before the incident, inspect the available copies and restore the files you need. Keep independent backups in case the versions you need are missing.', link('/features/ransomware/','Explore ransomware recovery'))}</div>`,'tint','migration'));

page('security','Security FAQ','Learn about post-quantum protection in transit, desktop file encryption, access controls and privacy.',
  title('Security FAQ','How we protect your files','Explore encryption and access controls for your files, devices and AI tools.',link('/trust/','Trust Center and security questionnaire') + link('/security/center/','Security Center for admins')) +
  band(`<div class="split"><div>${folds([
    [quantum[0], quantum[1] + '</p><p>We verified hybrid TLS 1.3 connections to our website and web app. Before a server release, we test the app and selected cloud services for <a href="https://www.rfc-editor.org/rfc/rfc10024.html#section-4">X25519 with ML-KEM-768</a>.</p><p>Support depends on the device and connection. Hybrid key exchange doesn’t cover every sign-in or internal connection. Stored files and digital signatures use separate safeguards.', 'post-quantum'],
    ['How do you verify recipients?', 'External recipients verify their email with a code before opening a shared Surface. You can require a passkey as a second check, add personalised watermarks for supported view-only files and set an expiry. <a href="/features/sharing/">Compare invitation settings</a>.'],
    ['Can we stop sensitive material going into a shared link?', 'Use data loss prevention to audit or block external workspace links and public embeds. Block mode stops the whole link if a file is restricted or cannot be checked. <a href="/security/center/#dlp">Check which files the rules cover</a>.'],
    ['How does ransomware recovery work?', 'Pause ShareSurface access to the affected location and check versions from before the incident. Review copies before restoring selected files. This works across managed locations, your own cloud and computers or servers with retained history. <a href="/features/ransomware/">Explore ransomware protection</a>.'],
    ['Can we connect our identity provider?', 'SAML single sign-on requires setup with ShareSurface for a verified organisation domain. Supported providers include Microsoft Entra ID, Okta and Google Workspace. Existing account sign-in remains available. A workspace owner can separately configure SCIM 2.0 with one Entra ID or Okta directory to manage membership. Deactivation removes workspace membership and leaves the account and stored files intact.', 'identity'],
    ['Can we restrict networks and computers?', 'Owners can limit access by IP address and block a registered desktop for a workspace. Include hosting computers and directory services when setting allowed addresses. In My devices, you can revoke your own device and queue a remote wipe of eligible local copies. A compatible app must reconnect to receive the request. Original files and edited copies remain.', 'networks'],
    ['What can an AI tool read?', 'Approve each client and inspect the text files it can read. Live rules can include future matches. <a href="/features/ai/">Explore AI connections</a>.'],
    ['Can I encrypt workspace files?', 'Managed cloud storage uses server-side encryption. Workspace owners can also set up Encrypted files in the desktop app and approve devices. This mode encrypts the content, names and tags of files you upload through it. Keep the recovery key separate. Resetting your password won’t recover encrypted files. Use ordinary Files for browser editing and live Surfaces.', 'encryption'],
    ['How do I limit storage access?', 'Choose which folders your computer shares. For your own cloud storage, restrict access to a folder and allow writes only when needed.'],
    ['Where does my data go?', 'You choose where managed files live. Account records, permission checks and transfers may use other regions. See the <a href="/privacy/">privacy policy</a>.'],
    ['Can I revoke access?', 'Yes. Review workspace membership, shared links, public embeds and AI connections separately. Revoking a grant leaves other permissions and existing downloads intact.']
  ])}${link('/contact/#security','Report a security issue')}</div><div class="protect-art" aria-hidden="true"></div></div>`));

const securitySection = (heading, description, rows, style = '') => band(
  `<div class="split compare"><div><h2>${heading}</h2><p>${description}</p></div>${folds(rows)}</div>`, style
);

page('security/center','Security Center for workspace administrators',
  'Manage passkeys, protected links, activity alerts, audit exports, data loss prevention, ransomware recovery, retention and legal holds in ShareSurface.',
  title('Workspace administration','Security Center','Set rules for external sharing, spot unusual activity and trace who opened a file. Workspace owners manage policies in People and access. Administrators can review alerts and export audit history.',
    link('#dlp','Protect shared links') + link('#ransomware','Recover files') + link('/trust/', 'Security questionnaire')) +
  securitySection('Decide who gets in.', 'Set rules for your team and the people you work with outside your organisation. Choose defaults that fit the files you share most often.', [
    ['Require a passkey after sign-in','In Profile settings, open Security → My account within ten minutes of signing in. Set up your passkey, save the recovery code offline and ask your team to enrol. A password reset cannot restore access if you lose both. Verify your passkey within five minutes before changing Require MFA.</p><p>All members and guests need a verified passkey to open the workspace. Each desktop sign-in requires separate approval for up to eight hours. Enforcing MFA blocks MCP clients. External links, embeds and scheduled jobs keep their own access rules.', 'mfa'],
    ['Choose a policy by storage type','For example, choose Confidential for a client’s managed files to require external links to expire within 30 days and block public embeds and AI connections. Policies can cover the workspace, a storage type or external sharing alone. A stricter rule can block a whole Surface that uses several locations. Revoke links that should stay closed if you later change the policy.', 'policies'],
    ['Set sharing defaults','Owners and administrators can choose a live Surface or a frozen selection, set permissions and expiry, require recipient passkeys and turn on watermarks or sender emails. Adjust the defaults for a single Surface or invitation. Workspace policies still apply. Changing defaults leaves existing invitations unchanged. <a href="/features/sharing/">Explore sharing controls</a>.','sharing'],
    ['Approve email domains','Enter exact domains, one per line. Include each permitted subdomain separately. This restricts workspace invitations, file and Surface links for external recipients, automated file emails and new external signature requests. It also blocks public embeds and unnamed invitations. Current members, directory provisioning and previously sent signature requests are separate.', 'domains'],
  ]) +
  securitySection('Keep track of shared files.', 'Check what a link exposes, review unusual activity and find out which files a recipient requested.', [
    ['Check external links for sensitive files','In Data loss prevention (DLP), start with Audit only. Mark a file Restricted or add phrases to check. Review current external file links, Surface links and public embeds before selecting Block. A single restricted, matching or unchecked file blocks the entire link, including existing links.</p><p>Text checks cover UTF-8 TXT and CSV files up to 2 MiB in eligible versioned cloud storage in the processing region. Links with more than 25 files count as unchecked. Direct guest permissions, AI connections, email attachments, signature requests and earlier downloads fall outside these rules.', 'dlp'],
    ['Investigate alerts and export history','The alert count updates every minute while People and access is visible. Open Security Center to review risky changes and bursts of activity. Alerts check current settings and up to the latest 100 events from the past 24 hours. They flag activity for review without blocking it or sending emails.</p><p>Search retained events by date, person, storage type or action. Export matching records as CSV or JSON. Workspace audit history has no configured age limit. It omits some actions, including direct access outside ShareSurface.', 'audit'],
    ['Check invitation activity','Open Surfaces, then All shares. Owners and administrators can review the workspace file access log for the past 90 days. Look up requests to view, download, edit, comment or upload, including denied requests after sign-in. The log excludes public embeds and direct storage access. Senders can separately request emails when additional files become available through a live external invitation.', 'history'],
  ], 'tint') +
  securitySection('Protect and recover work.', 'Set retention rules before a review. If files change unexpectedly, check their history before choosing what to restore.', [
    ['Recover after ransomware','Ransomware protection covers managed storage, your own cloud and connected computers or servers. From a clean device, pause ShareSurface access to the affected location. Isolate affected devices and secure any direct access to storage separately. Choose a time before the incident, inspect the available copies and restore selected files. Check permissions and sync settings before resuming access. Recovery depends on retained history. <a href="/features/ransomware/">Review the recovery steps</a>.', 'ransomware'],
    ['Protect files during a review','Set a retention date for fully managed storage, your own cloud or a computer or server. Protection continues through the selected UTC day. A legal hold remains until the owner releases it. These controls restrict supported changes such as overwrites and moves to Trash. Expiry does not delete files. They cannot prevent changes made directly on a computer or in a bucket, preserve all backups or temporary signing copies, or override provider lifecycle rules. Use separate preservation measures if you need an immutable archive.', 'holds']
  ]) + band(link('/storage/','Compare storage options') + link('/features/workspaces/','Explore client workspaces'),'tint'));

page('pricing','Pricing and access','ShareSurface is currently free. No credit card required. Request access with your email address.',
  title('Pricing','ShareSurface is currently free.','No credit card required. Limited access by approval.',`<div class="actions">${access}${link('/help/#access','How access works')}</div>`) +
  band(`<div class="pricing-storage">${block('Included','All three storage options.','Start with managed storage or connect your own locations. Your cloud provider may charge separately for storage and transfers.')}${storageChoices}${link('/storage/','Compare storage options')}</div>`), false);

page('downloads','Desktop downloads','Get ShareSurface for Windows or Mac through your signed-in workspace. Connect, sync and back up selected folders.',
  title('Downloads','ShareSurface for Windows and Mac','Sign in, open Profile settings and look for Desktop apps.',`<div class="actions"><a class="button" href="https://app.sharesurface.com/">Open ShareSurface</a></div>`) +
  band(`<div class="split platforms"><div><img src="/images/deployment/windows.svg" width="44" height="44" alt=""><h2>Windows</h2><p>Install the 64-bit MSI. Share a folder directly from File Explorer.</p></div>
    <div><img src="/images/deployment/macos.svg" width="76" height="44" alt=""><h2>Mac</h2><p>Use an Apple silicon Mac with macOS 15 or later. Drag ShareSurface to Applications.</p></div></div>`) +
  band(folds([
    ['What should I know before installing?', 'The Windows build uses a self-signed certificate and the Mac build uses an ad hoc signature. Your device or organisation may restrict installation. <a href="/contact/">Contact support</a> if you need help.'],
    ['How do I work beyond the folder tree?', 'Use the desktop app to connect a folder. Tag files across folders, then create Surfaces for yourself, your team or an outside organisation. Each person can find the files they need without learning your folder structure. <a href="/features/surfaces/">See how Surfaces work</a>.'],
    ['Can I keep files on more than one computer?', 'Open files on demand or pin selected files for offline access. Set up sync between computers or with a cloud location. Keep a separate backup for recovery. <a href="/features/sync/">Explore desktop sync</a>.'],
    faq[5], faq[7]
  ]) + link('/guides/', 'Read the setup guides'),'tint'));

page('about','About ShareSurface','The story of ShareSurface, which began in 2013 and is operated by Untitled Software in Vancouver, Canada.',
  title('Our story','Why we built ShareSurface','One file can belong to more than one project.') +
  band(`<div class="split">${list([
    ['It started in 2013', 'Cloud storage still left us hunting through folders for the right version of a file.'],
    ['One brief, three audiences', 'A design brief can sit in one folder in Windows File Explorer and still belong to several projects. With Surfaces, you can organise your own work, collaborate with your team and share selected files with other organisations. Each audience gets its own view. The original stays put.'],
    ['Vancouver, Canada', `Untitled Software operates ShareSurface. For help, sign in to ${contact}.`]
  ])}${shot('surfaces')}</div>`));

page('guides','How-to guides','Connect storage, migrate from OneDrive or Google Drive, brand a client portal, share a Surface and control AI access.',
  title('Guides','Get started with ShareSurface','Watch the 30-second tour or pick a task.') +
  band(`<div class="split"><div>${folds(guides)}${link('/#how-it-works','Try changing a tag')}</div>${video()}</div>`,'','watch'));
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
page('updates','What’s new','Explore branded client portals, protected sharing, ransomware recovery, Azure Blob Storage and migration from Microsoft OneDrive and Google Drive.',
  title('Product updates','What’s new in ShareSurface','Bring your files together, control what clients see and recover earlier versions across all three storage options.') +
  band(list(featuredUpdates)) +
  band('<h2 class="compact">Release history</h2>' + folds(updates), 'tint'));
for (const [path, name, sections] of [['privacy','Privacy policy',privacy],['terms','Terms of use',terms]]) {
  page(path, name, name+' for ShareSurface, operated by Untitled Software in Vancouver, British Columbia, Canada.',
    title('Untitled Software',name,path === 'privacy' ? 'Last updated 19 December 2026' : 'Last updated 17 December 2026') + band(list(sections)),false);
}
