import { comparisons } from './content.mjs';

const sharing = {
  sharesurface: '/features/sharing/',
  dropbox: 'https://help.dropbox.com/share/share-outside-dropbox',
  'google-drive': comparisons['google-drive'][5],
  onedrive: comparisons.onedrive[5],
  nextcloud: comparisons.nextcloud[5],
  box: 'https://support.box.com/hc/en-us/articles/360043697094-Creating-Shared-Links',
  wetransfer: comparisons.wetransfer[5]
};
const storage = {
  sharesurface: '/storage/',
  dropbox: 'https://help.dropbox.com/sync/sync-overview',
  'google-drive': 'https://support.google.com/drive/answer/10838124',
  onedrive: 'https://support.microsoft.com/en-us/onedrive/small-business/set-up-onedrive-included-with-microsoft-365',
  nextcloud: 'https://docs.nextcloud.com/server/stable/user_manual/en/files/external_storage.html',
  box: 'https://support.box.com/hc/en-us/articles/29475996910867-Box-Drive-Frequently-Asked-Questions',
  wetransfer: 'https://wetransfer.com/help-center/how-to/send-a-transfer'
};

// The overview and pair pages deliberately select from the same evidence.
// A cross applies only to the named built-in sharing method.
const checks = [
  ['link', 'Share files by link', {
    sharesurface: [true, 'Invite a client to a branded live Surface or share a frozen selection of cloud files. They verify their email without creating an account.', sharing.sharesurface],
    dropbox: [true, 'Send a view-only link to a file or folder.', sharing.dropbox],
    'google-drive': [true, 'Share a folder link and choose who can open it.', sharing['google-drive']],
    onedrive: [true, 'Send a link to a file or folder and choose the permissions.', sharing.onedrive],
    nextcloud: [true, 'Create a public link to a file or folder when enabled.', sharing.nextcloud],
    box: [true, 'Share a file or folder using a link with access settings.', sharing.box],
    wetransfer: [true, 'Upload files and send a download link.', sharing.wetransfer]
  }],
  ['tags', 'Live links based on tags', {
    sharesurface: [true, 'Keep cloud files in their original folders. Share a live Surface with a client. Add the matching tags to reports in different folders to include them.', '/#how-it-works'],
    dropbox: [false, 'A folder link follows the folder. <a href="https://help.dropbox.com/organize/dropbox-tags">Tags</a> help you find files.', sharing.dropbox],
    'google-drive': [false, 'The folder determines what’s shared. <a href="https://support.google.com/drive/answer/13495216?hl=en">Label searches</a> find files you can already access.', sharing['google-drive']],
    onedrive: [false, 'The link points to the file or folder you select.', sharing.onedrive],
    nextcloud: [false, 'The link targets a file or folder. <a href="https://docs.nextcloud.com/server/stable/user_manual/en/files/tagging.html">Tags</a> can filter files and drive access rules.', sharing.nextcloud],
    box: [false, 'A shared link points to a specific item, such as a folder.', sharing.box],
    wetransfer: [false, 'You can edit eligible transfers manually to change the files.', 'https://wetransfer.com/help-center/how-to/editing-a-transfer-after-sending']
  }],
  ['collect', 'Upload-only links without an account', {
    sharesurface: [true, 'Contributors verify their email and upload files without seeing other submissions.', '/features/requests/'],
    dropbox: [true, 'File requests let anyone upload without a Dropbox account.', 'https://help.dropbox.com/share/create-file-request'],
    'google-drive': [false, 'Folder editors can see other files. <a href="https://support.google.com/docs/answer/7322334?hl=en">Google Forms uploads</a> require sign-in.', sharing['google-drive']],
    onedrive: [true, 'File requests let guests upload without an account when an administrator enables them.', 'https://support.microsoft.com/en-us/onedrive/create-a-file-request', 'Work or school'],
    nextcloud: [true, 'File drop accepts uploads without showing folder contents when public uploads are enabled.', sharing.nextcloud],
    box: [true, 'File Request forms accept guest uploads unless settings require sign-in.', 'https://support.box.com/hc/en-us/articles/360045304813-Using-File-Request-to-get-Content-from-Anyone', 'Business or higher'],
    wetransfer: [false, 'Verifying an email for a file request creates a free account if the sender needs one.', 'https://wetransfer.com/help-center/how-to/upload-to-file-request']
  }],
  ['expiry', 'Set access to expire', {
    sharesurface: [true, 'Give a reviewer an hour, a day, a week or 30 days. You can change the expiry or revoke the invitation early.', sharing.sharesurface],
    dropbox: [true, 'Eligible paid plans let you set an end date for shared links.', 'https://help.dropbox.com/share/set-link-permissions', 'Paid plans'],
    'google-drive': [true, 'Eligible accounts can set an expiry date for a recipient’s access.', 'https://support.google.com/drive/answer/2494822?hl=en', 'Work or school'],
    onedrive: [true, 'Subscribers can set an expiration date on supported links.', sharing.onedrive, 'Microsoft 365'],
    nextcloud: [true, 'Set a date to disable a shared link automatically.', sharing.nextcloud],
    box: [true, 'Paid plans support automatic expiry on shared links.', 'https://support.box.com/hc/en-us/articles/360044196413-Understanding-Collaborator-Permission-Levels', 'Paid plans'],
    wetransfer: [true, 'Select how long a transfer stays available. The maximum depends on your plan.', 'https://wetransfer.com/help-center/how-to/set-or-modify-expiry']
  }],
  ['host', 'Host files on a PC or server', {
    sharesurface: [true, 'Keep the host online. You approve specific files for external access. Changed files need fresh approval.', storage.sharesurface],
    dropbox: [false, 'The desktop app syncs files to Dropbox for sharing.', storage.dropbox],
    'google-drive': [false, 'Drive for desktop syncs local folders to Google Drive for sharing.', storage['google-drive']],
    onedrive: [false, 'The desktop app syncs files to OneDrive for sharing.', storage.onedrive],
    nextcloud: [true, 'Share files from your own server. Administrators can also enable sharing on storage mounts.', storage.nextcloud],
    box: [false, 'Box Drive gives you desktop access to files stored in Box.', storage.box],
    wetransfer: [false, 'Sending a transfer uploads a copy to WeTransfer.', storage.wetransfer]
  }],
  ['cloud', 'Bring your own cloud storage', {
    sharesurface: [true, 'Connect multiple Amazon S3 buckets and Microsoft Azure Blob containers. Choose permissions separately for each location.', '/features/cloud-storage/'],
    dropbox: [false, 'Shared files are stored in your Dropbox account.', storage.dropbox],
    'google-drive': [false, 'Standard Drive sharing uses items stored in Drive.', sharing['google-drive']],
    onedrive: [false, 'OneDrive shares files in Microsoft’s cloud storage.', 'https://learn.microsoft.com/en-us/compliance/assurance/assurance-sharepoint-onedrive-data-resiliency'],
    nextcloud: [true, 'Connect external cloud storage when your administrator enables it and allows sharing.', storage.nextcloud],
    box: [false, 'Box Zones lets you choose where Box stores content in supported regions.', 'https://www.box.com/zones'],
    wetransfer: [false, 'The download link delivers a copy stored by WeTransfer.', storage.wetransfer]
  }]
];

const rivals = Object.keys(comparisons);
const products = ['sharesurface', ...rivals];
const nameOf = key => key === 'sharesurface' ? 'ShareSurface' : comparisons[key][0];
for (const [id, , cells] of checks) {
  for (const key of products) {
    const [supported, note, url] = cells[key] || [];
    if (typeof supported !== 'boolean' || !note || !url) throw Error('Missing comparison evidence for '+key+' / '+id);
  }
}
const mark = yes => `<span class="verdict ${yes ? 'yes' : 'no'}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="${yes ? 'M4.5 12.5 10 18 20 6.5' : 'M6 6 18 18M18 6 6 18'}"/></svg><span class="sr-only">${yes ? 'Supported' : 'Not listed'}</span></span>`;

function row([id, label, cells], keys) {
  const results = keys.map(key => {
    const [yes, , , plan] = cells[key];
    return `<td>${mark(yes)}${plan ? `<small>${plan}</small>` : ''}</td>`;
  }).join('');
  const notes = keys.map(key => {
    const [, note, url] = cells[key];
    return `<div><dt><a href="${url}" aria-label="${nameOf(key)} source for ${label}">${nameOf(key)} <span aria-hidden="true">↗</span></a></dt><dd>${note}</dd></div>`;
  }).join('');
  return `<tr class="result-row"><th scope="row"><span data-notes="note-${id}">${label}</span></th>${results}</tr>
  <tr class="notes-row" id="note-${id}"><td colspan="${keys.length+1}"><dl>${notes}</dl></td></tr>`;
}

export function comparison(slug) {
  const keys = slug ? ['sharesurface',slug] : products;
  const title = slug ? `<span>ShareSurface</span> vs ${nameOf(slug)}` : 'How does <span>ShareSurface</span> compare?';
  const headings = keys.slice(1).map(key => `<th scope="col">${slug ? nameOf(key) :
    `<a href="/compare/${key}/" aria-label="ShareSurface vs ${nameOf(key)}">${nameOf(key)}<span aria-hidden="true">↗</span></a>`}</th>`).join('');
  return `<section class="comparison ${slug ? 'pair' : 'overview'}" aria-labelledby="comparison-title">
    <div class="shell">
      <p class="eyebrow">${slug ? '<a href="/compare/">← All comparisons</a>' : 'File sharing &amp; storage'}</p>
      <h1 id="comparison-title">${title}</h1>
      <div class="matrix-tools">
        <p>${mark(true)} <span aria-hidden="true">Supported</span> ${mark(false)} <span aria-hidden="true">Not listed</span></p>${slug ? '' : `
        <div class="matrix-controls" hidden>
          <button type="button" aria-label="Previous service" aria-controls="matrix-view">←</button>
          <span role="status"></span>
          <button type="button" aria-label="Next service" aria-controls="matrix-view">→</button>
        </div>`}
      </div>
      <div class="matrix-frame">
        <div class="matrix-view" id="matrix-view" role="region" aria-label="File sharing comparison" tabindex="0">
          <table class="matrix" aria-describedby="matrix-guide">
            <caption class="sr-only">ShareSurface compared with ${keys.slice(1).map(nameOf).join(', ')}</caption>
            <thead><tr><th scope="col">Feature</th><th scope="col"><span><img src="/images/icon.png" width="26" height="26" alt="">Share<wbr>Surface</span><small>Currently free</small></th>${headings}</tr></thead>
            <tbody>${checks.map(item=>row(item,keys)).join('\n')}</tbody>
          </table>
        </div>
      </div>
      <p class="matrix-guide" id="matrix-guide"><span hidden>Select a feature for details and sources. </span>Based on each provider’s guides to built-in sharing. Plans and settings vary.</p>
    </div>
  </section>`;
}
