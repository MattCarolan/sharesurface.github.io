import { page, title, link } from './pages.mjs';
import { countryNames } from './regions.mjs';

// Use one set of answers for the public page and the downloadable questionnaire.
// Keep responses plain text so they can be reviewed in a spreadsheet or in print.
const topics = [
  ['storage', 'Storage and data flows', [
    ['Where do managed files live?',
      `Choose a file storage region in ${countryNames}. Account data, permission checks, requests and transfers can involve other countries, including Canada. Choosing a file region alone cannot ensure all processing stays in one country.`,
      '/storage/#regions', 'Compare regions'],
    ['What passes through ShareSurface?',
      'The app checks identity and permissions before serving a request. It can read file contents for transfers, search, editing and other operations. Originals can stay on a connected computer, server or private cloud while file data passes through ShareSurface. Sync, imports and backups create separate copies.',
      '/privacy/#locations', 'Storage and processing locations'],
    ['Can we keep several cloud locations in our own accounts?',
      'Connect multiple Amazon S3 buckets and Microsoft Azure Blob Storage containers. Review permissions for each connection. A folder restriction in ShareSurface does not reduce the permissions of an Azure container token. Use separate containers for provider-level separation.',
      '/features/cloud-storage/', 'Connect cloud storage'],
    ['What happens when we migrate files?',
      'OneDrive and Google Drive imports copy files to the destination you select. Its access rules apply to the copies. Check sharing rules and tags before importing, especially if a live Surface or AI connection could pick up new matches. Source files stay in the original drive.',
      '/storage/#migration', 'Migration options'],
    ['Which service providers are involved?',
      'GitHub Pages hosts the public website. Our cloud provider supports the app, identity, managed storage and email. Your organisation may also connect its own storage, identity or AI providers. Our privacy policy names key services. Confirm any required subprocessor list before approval.',
      '/privacy/#locations', 'Service providers and connected apps']
  ]],
  ['access', 'Identity and sharing', [
      ['How do we require multi-factor authentication?',
        'A workspace owner can require a verified passkey after sign-in for all workspace members and guests. Desktop sessions require separate approval for up to eight hours. Enforcing MFA blocks MCP clients for that workspace. External recipient links and scheduled tasks have separate controls.',
        '/security/center/#mfa', 'Set up workforce MFA'],
      ['Can we apply a policy across files?',
        'Workspace owners can restrict external links, public embeds and AI connections across a workspace or by storage type. For external sharing alone, owners can require links to expire within 30 days and block public embeds. These controls leave workspace membership, signing requests and existing downloads unchanged.',
        '/security/center/#policies', 'Workspace access controls'],
      ['Can we approve specific email domains?',
        'Owners can restrict external file and Surface links, invitations, automated file emails and new external signature requests to exact domains. This also blocks public embeds and unnamed invitations. Existing members, directory provisioning and previously sent signature requests are unaffected.',
        '/security/center/#domains', 'Choose approved domains'],
      ['What can an administrator monitor?',
        'The Security Center shows invitations, external shares, AI approvals and alerts. It updates alerts every minute while open and visible, using current settings and up to 100 recent events within 24 hours. Filter and export retained workspace history as JSON or CSV. The log does not cover every file action or sign-in.',
        '/security/center/#audit', 'Review alerts and activity'],
    ['Do we have a record of file access through invitations?',
      'The workspace file access log shows 90 days of invitation activity, including requests to view, download, edit, comment and upload. It includes some denied requests and excludes direct storage access and public embeds. A successful request cannot prove that a person read or saved a file.',
      '/security/center/#history', 'Review invitation activity'],
    ['What does data loss prevention cover?',
      'Workspace owners can audit or block external file and Surface links and public embeds. Text inspection covers eligible UTF-8 TXT and CSV files up to 2 MiB in versioned cloud storage in the processing region. A restricted, matching or unchecked file blocks the whole link in Block mode. Separate rules apply to AI access, email and signatures.',
      '/security/center/#dlp', 'Data loss prevention limits'],
    ['Can we use our work accounts?',
      'SAML single sign-on requires setup for your organisation. It supports Microsoft Entra ID, Okta and Google Workspace. Existing ShareSurface sign-in remains available. Signing in does not grant workspace membership.',
      '/security/#identity', 'Sign-in options'],
    ['Can our directory remove access?',
      'SCIM 2.0 supports one Entra ID or Okta directory per workspace. Deactivation removes that workspace membership. The account, files and copies on devices can remain. Check other access paths separately.',
      '/security/#identity', 'Directory provisioning'],
    ['Can we limit access by network or device?',
      'Owners can set account or workspace IP allow lists. A workspace owner can block a registered desktop for that workspace. Account holders can request a remote wipe of eligible downloads on their own device when it reconnects. This cannot guarantee erasure or prevent independent access to customer storage.',
      '/security/#networks', 'Network and computer controls'],
    ['Who can see a shared file?',
      'External recipients verify their email with a code. The sender can require a passkey, set permissions and expiry, and add personalised watermarks to supported view-only files. Anyone with a public embed link can download matching cloud files. Revoking a link leaves other permissions and past downloads intact.',
      '/features/sharing/', 'Invitation settings'],
    ['Will a recipient see later changes?',
      'A live Surface can include future files and updated versions. Recipients see workspace tags on matching files. A snapshot shares up to 25 selected cloud file versions and their original labels. Replaced or removed versions become unavailable. A snapshot does not preserve an archival copy.',
      '/features/surfaces/', 'How Surfaces work'],
    ['What can an AI assistant access?',
      'An approved client has read-only access to eligible text and file information in its scope. Live rules and connected folders can include future files. Review accessible files, revoke clients and check the AI provider’s own terms for material already sent.',
      '/features/ai/', 'Review AI connections']
  ]],
  ['encryption', 'Encryption and keys', [
    ['How are transfers protected?',
      'The public site and web app use HTTPS. Compatible connections support hybrid post-quantum key exchange. Coverage varies by client and connection, including sign-in and internal services.',
      '/security/#post-quantum', 'Transport security tests'],
    ['Who controls encryption?',
      'Managed cloud storage uses server-side encryption. For additional protection, the desktop Encrypted files feature encrypts content, filenames and tags before upload. This applies only to files added through that feature. Browser editing and dynamic Surfaces use ordinary files.',
      '/security/#encryption', 'Desktop encryption'],
    ['What if an authorised device is lost?',
      'Protect a separate offline copy of the recovery key. A password reset cannot unlock encrypted files. Revoke access to the lost device and review any copies or keys that may remain on it.',
      '/security/#encryption', 'Device approval and recovery']
  ]],
  ['recovery', 'Retention and recovery', [
    ['Can we prevent file changes during a review?',
      'Owners can set a retention date or an indefinite legal hold for each workspace storage type. This restricts supported file operations in ShareSurface. It does not create an immutable archive, control direct access to a bucket or computer, override provider lifecycle rules or stop backup expiry.',
      '/security/center/#holds', 'Check retention and legal hold limits'],
    ['Does disconnecting storage delete the files?',
      'Disconnecting a location leaves the originals in place. Versions, backups and signature evidence can outlast the active record. Account closure and removal requests go through support. Review copies on devices and in your own storage separately.',
      '/privacy/#retention', 'Retention and removal'],
    ['How can we recover a file?',
      'Check version history or Trash. Recovery in your own cloud needs versioning and the right permissions. A connected computer needs retained copies. Keep an independent backup and test a restore before relying on a recovery plan.',
      '/features/recovery/', 'Recovery by storage type'],
    ['What does ransomware protection cover?',
      'Ransomware protection covers managed storage, your own cloud and connected computers or servers. Pause ShareSurface access to an affected location, inspect available versions from before the incident and restore selected files. Direct storage access requires separate containment. Recovery depends on retained history and permissions.',
      '/security/center/#ransomware', 'Review recovery controls'],
    ['How do we check availability?',
      'The service status page checks whether the app responds to your browser. It does not test each storage connection or feature. A computer serving live files needs to stay online. Confirm any recovery time or data loss targets separately.',
      'https://app.sharesurface.com/status.html', 'Check app availability']
  ]],
  ['review', 'Reports and agreements', [
    ['How do we report a suspected incident or vulnerability?',
      'Sign in and open a Help Desk ticket with “Security” at the start of the subject. Include the time, affected feature and a redacted description. Leave out passwords, keys, verification codes and private documents. Ask support how to transfer sensitive evidence.',
      '/contact/#security', 'Security reporting instructions'],
    ['Does this questionnaire establish compliance?',
      'These are ShareSurface’s own answers. This page makes no certification claim. If your review requires an independent audit, a data processing agreement, a formal incident response policy or a notification deadline, confirm availability and scope with Untitled Software before uploading sensitive data.',
      '/contact/', 'Contact support']
  ]]
];

const csvPath = '/trust/security-questionnaire.csv';
export function questionnaire(domain) {
  const rows = [['Topic', 'Question', 'ShareSurface response', 'Reference']];
  for (const [,topic,items] of topics) {
    for (const [question,answer,reference] of items) rows.push([topic,question,answer,new URL(reference,domain).href]);
  }
  const quote = text => '"' + text.replaceAll('"','""') + '"';
  return [csvPath.slice(1), '\ufeff' + rows.map(row => row.map(quote).join(',')).join('\r\n') + '\r\n'];
}

const summary = `<nav aria-label="Trust Center topics">
  <p class="eyebrow">On this page</p>
  ${topics.map(([id,name]) => `<a href="#${id}">${name}</a>`).join('')}
</nav>`;
const answers = topics.map(([id,name,items]) =>
  `<section id="${id}"><h2>${name}</h2>${items.map(([question,answer,path,label]) =>
    `<h3>${question}</h3><p>${answer}</p>${link(path,label)}`).join('')}</section>`).join('');
const flow = `<section class="flow shell section" aria-labelledby="flow-heading">
    <h2 class="compact" id="flow-heading">How a client opens a cloud file in a live Surface</h2>
    <ol>
      <li><strong>Recipient</strong>The client verifies their email address and uses a passkey if required.</li>
      <li><strong>ShareSurface</strong>The app checks the invitation, expiry, permissions and current tag matches.</li>
      <li><strong>Storage</strong>The file comes from the selected location. A download leaves a copy with the client.</li>
    </ol>
  </section>`;

page('trust','Trust Center for security, privacy and data residency',
  'Review ShareSurface storage regions, encryption, SAML, SCIM, external sharing, recovery and AI access. Download the vendor security questionnaire.',
  title('ShareSurface for organisations','Trust Center',
    'Review where files travel, who can read them and what happens when access ends. Download our answers for your security review.',
    `<div class="actions"><a class="button" href="${csvPath}" download>Download answers (CSV)</a>${link('/contact/#security','Report a security issue')}</div>`) +
  flow +
  `<div class="shell section trust-layout">${summary}<div class="trust-answers">${answers}</div></div>
  <section class="tint"><div class="shell section"><h2 class="compact">More from Untitled Software</h2>
    ${link('/security/', 'Security FAQ')}${link('/privacy/', 'Privacy policy')}${link('/terms/', 'Terms of use')}${link('/about/', 'About the operator')}
  </div></section>`,false);
