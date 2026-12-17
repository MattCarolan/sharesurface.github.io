import { page, title, band, block, grid, list, faqBlock, access, contact, video, shot, link } from './pages.mjs';
import { guides, updates, storage, faq } from './content.mjs';
import { privacy, terms } from './legal.mjs';

const rows = [
  ['Who manages it?', 'ShareSurface', 'You', 'You, in your AWS account'],
  ['What do I need?', 'A browser and a selected region', 'A Windows PC or Mac with the desktop app', 'An AWS account and permission to set up access'],
  ['Does my computer need to stay on?', 'No', 'Yes, for live requests', 'No'],
  ['How do I recover files?', 'Managed file history and Trash', 'Host version history and desktop Trash where available', 'Bucket versioning and recovery permissions'],
  ['How does external sharing work?', 'Live invitations can follow matching cloud files', 'Hosted files require separate approval and a connected host', 'Live invitations can follow matching cloud files'],
  ['What do I pay?', 'Currently free', 'ShareSurface is currently free. You supply the computer.', 'ShareSurface is currently free. AWS bills your account.']
];

page('storage','Storage options','Compare managed cloud, Windows and Mac folders and your own Amazon S3 bucket. See available managed storage regions.',
  title('Storage','Your computer, your cloud or ours.','All three storage options are available to new accounts. Connect multiple locations and set a default for each workspace.') +
  band(grid(storage) + `<div class="table-wrap" role="region" aria-label="Storage comparison" tabindex="0">
    <table><caption>Compare storage options</caption><thead><tr><th scope="col">Question</th><th scope="col">Managed storage</th><th scope="col">Your computer</th><th scope="col">Your Amazon S3</th></tr></thead>
    <tbody>${rows.map(([q, ...cells])=>`<tr><th scope="row">${q}</th>${cells.map(text=>`<td>${text}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <p>Browser uploads in Files support up to 10 MiB per file. Imports, backup, sync and editing have separate limits. Live editing depends on the file’s origin, permissions and storage support.</p>`) +
  band(block('Managed storage','Seven regions in six countries.','Choose where your managed files are stored. Account information and processing for other services can take place outside that location.',link('/privacy/','How we handle data')) +
  `<ul class="regions">${[['ca','Canada','Central Canada'],['us','United States','N. Virginia and Oregon'],['au','Australia','Sydney'],['de','Germany','Frankfurt'],['jp','Japan','Tokyo'],['in','India','Mumbai']].map(([code,name,region])=>`<li><img src="/images/deployment/flag-${code}.svg" alt="" width="34" height="23"><div><strong>${name}</strong><br>${region}</div></li>`).join('')}</ul>`,'tint') +
  band(`<div class="split">${block('Existing storage','Open originals without moving them.','Link a location from Files to open the original bucket or computer folder. You can also connect a private S3-compatible server through the desktop app. Set up sync separately if you want a second copy.',link('/guides/','Set up storage') + link('/downloads/','Get the desktop app'))}${shot('files')}</div>`));

page('security','Security and access','Control workspace access, link permissions, AI connections, storage location and desktop encryption.',
  title('Security','Decide who can open a file.', 'Control access at the workspace, storage and sharing levels. Review the files that match before you invite someone.') +
  band(`<div class="split">${list([
    ['Accounts and invitations', 'ShareSurface uses Amazon Cognito for account sign-in. Invited external Surface recipients verify their email with a code. Set permissions and expiry for the invitation, then revoke it when the work ends.'],
    ['Access to storage', 'For your own S3 bucket, start with read access and restrict the location to a prefix. Allow writes only when you want changes. On a computer, choose which folders the desktop app can serve.'],
    ['Connected AI clients', 'Approve each client and inspect its eligible text files. A live rule can include future matches. Revoke a client to stop future requests through that grant.']
  ])}${shot('ai')}</div>`) +
  band(list([
    ['Encrypted workspace files', 'For the desktop encrypted file workflow, a workspace owner creates a recovery key and approves additional devices. Store the key separately. Resetting an account password cannot recover the encrypted files.'],
    ['Storage and processing', 'A selected region determines where managed file originals live. Account records, permission checks and file transfers may use other locations. Review the <a href="/privacy/">privacy policy</a> for details.'],
    ['Revoking access', 'Review membership, shared links, public embeds and AI connections separately. Revoking one grant does not remove other grants or retrieve files that someone has already downloaded.'],
    ['Security concerns', `${link('/contact/#security','Report a security issue privately')}`]
  ]),'tint'));

page('pricing','Pricing and access','ShareSurface is currently free. No credit card required. Request an invitation to get started.',
  title('Pricing','ShareSurface is currently free.','No credit card required. We’re accepting a limited number of new accounts. Request access with your email and we’ll send sign-in instructions if accepted.',`<div class="actions">${access}</div>`) +
  band(`<div class="split">${block('What’s included','Choose any of the three storage options.','Start with managed storage, connect folders from a computer or use your own Amazon S3 bucket. You can combine locations in one workspace.',link('/features/','Explore the features'))}${block('Other providers','Your existing services','You only need an AWS account if you choose your own Amazon S3 bucket. AWS charges for that bucket, including storage and requests, are billed to your account. Your other providers may also charge for their services.',link('/storage/','Compare storage options'))}</div>`), false);

page('downloads','Desktop downloads','Get ShareSurface for Windows or Mac through your signed-in workspace. Connect, sync and back up selected folders.',
  title('Downloads','ShareSurface for Windows and Mac','Sign in to ShareSurface and open Profile settings. Under Desktop apps, choose the installer for the computer that holds your files.',`<div class="actions"><a class="button" href="https://app.sharesurface.com/">Open ShareSurface</a></div>`) +
  band(`<div class="split platforms"><div><img src="/images/deployment/windows.svg" width="44" height="44" alt=""><h2>Windows</h2><p>Download the MSI for 64-bit Windows. The installer adds ShareSurface to your Start menu and a folder-sharing action in File Explorer.</p></div>
    <div><img src="/images/deployment/macos.svg" width="76" height="44" alt=""><h2>Mac</h2><p>Use an Apple silicon Mac with macOS 15 or later. Download the disk image and drag ShareSurface to Applications. Open the app from the menu bar.</p></div></div>
    <p class="note">Installers are available after sign-in. The Windows build uses a self-signed certificate and the Mac build uses an ad hoc signature. Your device or organisation may restrict installation. Contact support if you need help.</p>`) +
  band(`<h2>Working with your computer</h2>${faqBlock([faq[5],faq[7]])}${link('/guides/', 'Read the setup guides')}`,'tint'));

page('about','About ShareSurface','The story of ShareSurface, which began in 2013 and is operated by Untitled Software in Vancouver, Canada.',
  title('Our story','Why we built ShareSurface','We wanted to find a file by what it contained and share it without reorganising the rest of our work.') +
  band(`<div class="split">${list([
    ['It started in 2013', 'ShareSurface began in 2013. Cloud storage changed where files lived, but the daily routine was familiar. Name the document, put it in a folder, remember the folder and send the right version to the right person.'],
    ['A single file can have several jobs', 'A design brief belongs to the creative team, a client project and a launch. We rebuilt ShareSurface so one file could appear in all three collections by changing its tags. The original can stay where you chose to keep it.'],
    ['Who we are', `Untitled Software operates ShareSurface from Vancouver, British Columbia, Canada. You can reach us at ${contact}.`]
  ])}${shot('surfaces')}</div>`));

page('guides','How-to guides','Watch a client handover and learn to connect storage, share a Surface, restore a version and approve AI access.',
  title('Guides','Get started with ShareSurface','Follow a file through the workspace, then set up your own storage and first share.') +
  band(`<div class="split">${block('Workspace tour','From search to sharing','Watch the sender find a brief and invite a client. Then see what the recipient can open through the same link.',link('/#how-it-works','Try changing a tag'))}${video('walkthrough')}</div>`,'','watch') +
  band(list(guides),'tint'));
page('help','Help centre','Find answers about sign-in, invitations, storage and file access. Contact ShareSurface support.',
  title('Help centre','How can we help?','For step-by-step instructions, start with the setup guides. For help with a specific account, contact support.',link('/guides/', 'Read the guides')+link('/contact/', 'Contact support')) +
  band(`<h2>Frequently asked questions</h2>${faqBlock(faq)}`),false);
page('contact','Contact and support','Get help from Untitled Software with ShareSurface access, storage, privacy or security questions.',
  title('Contact','Talk to ShareSurface support',`Email ${contact} or sign in and choose Help Desk, then New ticket. Untitled Software operates ShareSurface from Vancouver, British Columbia, Canada.`) +
  band(list([
    ['Account and product help', 'Tell us what you were trying to do, your operating system, the time of the issue and any error message. Leave out passwords, verification codes, recovery keys and private files.'],
    ['Report a security issue', `Email ${contact} with “Security” in the subject line. Describe the affected feature and what you observed. Redact sensitive details and ask how to transfer any private evidence before sending it.`,'security'],
    ['Privacy requests', `Email ${contact} with “Privacy” in the subject line. Include the account or workspace involved and the request you want us to consider. See our <a href="/privacy/">privacy policy</a>.`],
    ['Service status', 'Check whether your browser can reach the <a href="https://app.sharesurface.com/status.html">ShareSurface app</a>.']
  ])),false);
page('updates','What’s new','Recent improvements to ShareSurface storage, editing, recovery and file browsing.',
  title('Product updates','What’s new in ShareSurface','Selected changes to the web and desktop apps. Some computer features require an updated desktop app.') + band(list(updates)));
for (const [path, name, sections] of [['privacy','Privacy policy',privacy],['terms','Terms of use',terms]]) {
  page(path, name, name+' for ShareSurface, operated by Untitled Software in Vancouver, British Columbia, Canada.',
    title('Untitled Software',name,'Last updated 17 December 2026') + band(list(sections)),false);
}
