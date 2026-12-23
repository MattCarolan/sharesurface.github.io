import { regions, regionCount } from './regions.mjs';

// Both importers use the same options after the source selection.
const migrationSteps = [
  ['Choose where the files go', 'Select a writable cloud location or a connected folder you host. Keep the folder structure and add tags so the files appear in the right Surfaces.'],
  ['Pick a time', 'Start now or schedule one import up to 30 days ahead. You can close the browser. Check progress, skipped files and any errors in Import history.'],
  ['Bring over later changes', 'Run another import with Only new or changed files. By default, both copies stay if names clash. Choose Overwrite existing files to replace matching copies after checking for local edits. Your source files stay untouched.']
];

// Each entry supplies a feature page, its directory listing and related pages.
export const features = {
  surfaces: ['Surfaces', 'A Surface brings files together by tag. The same original can appear in your personal collection, a team library and a branded client portal.', 'acme', [
    ['Start with your own view', 'Skip the hunt through nested folders in Windows File Explorer. Tag a brief, budget and schedule with Launch. A Launch Surface brings all three together, wherever you filed them.'],
    ['Give your team a different view', 'Your team can see the full Launch collection while you track just the files tagged Launch and Review. One brief can appear in both Surfaces without anyone making a second copy.'],
    ['Share across organisations', 'Set a Surface to match both Harbour and Reports. Check the matching files, then share the Surface with your client by email. They can open matching cloud files with a verification code, without a ShareSurface account.'],
    ['Keep one link current', 'When the next Harbour report is ready, give it both tags. Your client sees it on refresh. Removing either tag takes it out of this Surface without deleting the original.']
  ], 'tags portals sharing'],
  portals: ['Branded client portals', 'Give each client a branded place to review work and pick up reports. Collect their files with a separate upload link.', 'recipient', [
    ['Make the portal yours', 'In People and access, open Workspace branding. Pick your logo and colours for live Surfaces. Clients see your branding from email verification through to the file list.'],
    ['Tailor the look for one client', 'Open Appearance on a live Surface to give that portal its own logo and palette. Other portals keep your workspace branding.'],
    ['Collect privately and deliver separately', 'Ask for statements with an upload-only invitation. Give the client a separate live link to approved reports so they can return each month without seeing your working papers.']
  ], 'requests sharing workspaces'],
  sharing: ['Secure sharing', 'Decide who can open a link, which files they see and what they can do with them.', '', [
    ['Choose Live Surface or Frozen selection', 'Use a live link for current and future matches. For a single review, freeze up to 25 cloud file versions. Both sides see when the selection was frozen. New files stay out. If you replace or delete a file, it becomes unavailable.'],
    ['Set permissions and expiry', 'Choose who can view, comment, edit, download or upload. Set an expiry from one hour to 30 days, or leave access open where policy allows. Save defaults for a workspace or Surface and adjust each invitation before sending.'],
    ['Protect a sensitive document', 'External recipients verify their email. You can also require a passkey. For view-only sharing, watermark supported pages with the recipient’s email address. That invitation disables editing and downloading.'],
    ['See what changed', 'Get an email when new or updated files become available through a live external invitation. Under All shares, review 90 days of file activity, including views, downloads and denied requests.'],
    ['Change or end access', 'In Shared by you, update permissions, adjust the expiry or revoke a link. Recipients keep copies they already downloaded. Check other invitations and public embeds separately.']
  ], 'portals protection requests'],
  tags: ['Tags', 'Organise a file by client, project and status without moving it.', 'tags-panel', [
    ['Label a file more than one way', 'Add Design, Acme and Deliverables to a brief. It can now appear in the design team’s collection and a client handover while staying in its original folder.'],
    ['Reuse the same spelling', 'Start typing in the tag editor to see matching labels from your catalogue. Select a suggestion or enter a new tag.'],
    ['Make tags do the filing', 'Save a Surface for each audience. Check which live shares and AI connections use a tag before changing it. Workspace Surface recipients can see all current workspace tags on matching files. Personal tags and labels on standalone file shares stay private.']
  ], 'surfaces search automations'],
  search: ['Discover', 'Find files by their contents, related words, names and tags.', 'discover', [
    ['Search for what you remember', 'Try “summer” to find a project brief that mentions a summer launch, even if its filename gives no clue. Discover also recognises related terms such as invoice and bill.'],
    ['Narrow the results', 'Use a filter for files shared with you, look at recent activity or choose a content match. Select a result to see why it matched and where it lives.'],
    ['Know what was searched', 'Results follow your permissions. Discover flags offline locations and partial searches. For some file types and sizes it can search only names and metadata.']
  ], 'tags surfaces workspaces'],
  dashboards: ['Surface dashboards', 'See deadlines, images, upcoming tasks and selected expenses alongside your files.', '', [
    ['Put the most useful details first', 'Open Surface Overview and choose which widgets to show. Move images to the top for a design review or put key dates first for a handover.'],
    ['Check what’s due', 'Set a deadline, see which shared link expires next and check when a scheduled automation last ran or will run again.'],
    ['Track expenses', 'See dates and amounts in the Receipts widget. Expand an entry for the merchant and expense type. You choose which members can see a summary.']
  ], 'surfaces automations receipts'],
  docs: ['Docs', 'Write and edit Word documents and text files in your browser.', 'docs', [
    ['Start in Files', 'Choose a writable location and create a document. Format headings, lists and tables, insert images and keep the document in your chosen storage.'],
    ['Work on the same draft', 'Collaborate on eligible documents in the browser. Editing the original depends on the file, permissions, storage versioning and desktop app support. Use Save a copy when an original cannot be safely updated.'],
    ['Prepare a PDF', 'Export a separate PDF for review. Open a supported PDF in Sign to place fields and invite the people who need to sign.']
  ], 'collaboration spreadsheets sign'],
  spreadsheets: ['Spreadsheets', 'Build and update workbooks alongside the files behind the numbers.', 'spreadsheets', [
    ['Keep the budget with the brief', 'Create a workbook in Files, calculate totals with formulas, filter expenses by category and chart a range of cells. Choose where to store the workbook.'],
    ['Bring in a collaborator', 'Give an editor access to an eligible workbook for live editing. The editor checks the saved version before updating the original.'],
    ['Share a finished copy', 'Save a separate copy when the source cannot be updated, or when a client needs a separate deliverable. Tag it for the appropriate Surface.']
  ], 'docs collaboration recovery'],
  collaboration: ['Live collaboration', 'Edit a proposal or budget together in your browser and keep feedback with the file.', '', [
    ['Invite the right people', 'Give a reviewer permission to view and comment. Give a co-author Edit access to a supported document or spreadsheet on a live Surface.'],
    ['Follow edits as they happen', 'See where colleagues are typing in Docs or which cells they are changing in Spreadsheets. Work together on the same file in the storage location you chose.'],
    ['Hand over the result', 'Resolve feedback with your team. When the work is ready, export a PDF or save a separate copy and tag it for the client’s Surface.']
  ], 'docs spreadsheets sharing'],
  images: ['Image editing', 'Crop, rotate, flip and resize images in Files before sharing them.', '', [
    ['Make a web version', 'Open a photograph in Files and choose Edit image. Rotate it, crop to the subject and resize it for a website.'],
    ['Keep the original', 'Save a copy to keep the full-resolution photograph. Where permissions and storage allow, save changes directly to the current image instead.'],
    ['Publish the right size', 'Tag the smaller copy for a public press kit. Use a separate Surface to keep the full-resolution files available to your design team.']
  ], 'embedding tags dashboards'],
  sign: ['ShareSurface Sign', 'Prepare PDFs, collect signatures and verify completed documents.', '', [
    ['Sign or send a PDF', 'Fill in and sign a supported PDF yourself, or add recipients and assign fields. Set the signing order and a deadline. Review the document before you send it.'],
    ['Give signers the document to review', 'Recipients use their assigned account or an email verification code. They review the PDF and confirm their intent before signing.'],
    ['Keep the completed record', 'Find the signed PDF in Signed Documents. Sign also creates a completion certificate and verification evidence. Use a writable cloud location in the signing region or an eligible online folder you host. Check who can read the destination.']
  ], 'docs workspaces surfaces'],
  automations: ['Automations', 'Give scans useful names, route uploads and schedule recurring tasks.', '', [
    ['Turn a scan into a recognisable filename', 'Upload rules can read text in documents and scans using optical character recognition (OCR). Name a receipt by date and merchant, or use a report’s heading. Try a sample and choose whether to review suggestions or apply them automatically.'],
    ['File incoming work', 'When an email attachment or Surface upload arrives, use a rule to send it to a folder, apply a tag and notify you. A matching live Surface picks up the file.'],
    ['Schedule a weekly delivery', 'Tag files that mention “purchase order” or email recent matches to your bookkeeper each Friday. Review the files and recipients first. For folders you host, opt in and keep the computer online.'],
    ['Clear out old files', 'Set an age limit for temporary files on a Surface. A scheduled rule can move eligible files to Trash where storage supports recovery.']
  ], 'email requests tags'],
  email: ['Email uploads', 'Turn attachments into organised files straight from your inbox.', '', [
    ['Send attachments to your own address', 'In Automations, copy the address under Upload files by email. Send from your ShareSurface account email and attach up to 20 MB per message.'],
    ['Use the subject for tags', 'Each word in the subject becomes a tag. Put “Annual report” in quotes to keep those words together. The message body becomes a comment on each file.'],
    ['Route files as they arrive', 'Files go to your personal upload folder by default. Create a rule to send matching files to a workspace, add a tag or notify you. Review the message and tags before sharing the file.']
  ], 'automations tags receipts'],
  ai: ['AI connections', 'Choose what each AI assistant can read and check the files it can reach.', 'ai', [
    ['Pick the reference material', 'Create a Surface for approved policy documents. A connected assistant gets read-only access to supported text as files enter and leave the collection. You can also choose a dedicated folder you host, including its subfolders.'],
    ['Approve each assistant', 'In Settings, create an AI connection. Add its URL to an assistant that supports the Model Context Protocol (MCP) for remote connections. Sign in and approve the matching client in ShareSurface.'],
    ['Check the list and revoke access', 'Open View accessible files to check the current list. Revoke one assistant or remove the connection for everyone using it. The AI provider’s own policies apply to material already read.'],
    ['Set workspace boundaries', 'Workspace owners can turn off AI access across a workspace or for specific storage types. Requiring passkey verification for workspace sign-in also blocks MCP access to that workspace.']
  ], 'surfaces tags protection'],
  'cloud-storage': ['Storage choices', 'Combine ShareSurface storage, your own cloud and folders on your computers or servers in one workspace.', 'files', [
    ['Let ShareSurface manage storage', `Choose from ${regionCount} file storage regions in ${regions.length} countries. Add locations in several regions to the same workspace. The region applies to stored files. Other processing can happen elsewhere.`],
    ['Connect your own cloud', 'Add multiple Amazon S3 buckets and Microsoft Azure Blob Storage containers. Choose a whole location or a folder within it and set permissions for each connection.'],
    ['Work from your computer or server', 'Connect folders on your computer, an office server or a server in a data centre. Share folders from a Windows virtual machine on Google Cloud or Oracle Cloud using the desktop app. A private S3-compatible server can also connect through the desktop app.'],
    ['Choose where work starts', 'Set a default location for each workspace and switch to another location when you need it. Changing the default leaves existing files and upload destinations in place.']
  ], 'sync google-drive onedrive'],
  recovery: ['Backup and recovery', 'Schedule backups, recover deleted folders and roll back individual files.', '', [
    ['Choose what to protect', 'In the desktop app, select the files to back up, the destination and how long to keep copies. Keep your computer connected for scheduled backups.'],
    ['Undo an unwanted edit', 'Open Version History in Files or Trash. Check the time and size of earlier saves. Restore a retained version or use Restore as to keep it alongside the current file where available.'],
    ['Recover a deleted folder', 'Open Trash to review recoverable files together. Cloud recovery needs retained versions and the right permissions. For a folder you host, check desktop Trash and your backups on the hosting computer.']
  ], 'ransomware sync protection'],
  ransomware: ['Ransomware protection', 'Pause access and recover files after an incident on managed storage, your own cloud or a computer or server you host.', '', [
    ['Contain unusual changes', 'If you see a burst of unexpected changes, isolate affected devices. From a clean device, pause ShareSurface access to the affected location. Secure any direct access to the storage separately.'],
    ['Find the last good versions', 'Choose a time before the incident. Review which files changed or disappeared and which earlier versions are available. Narrow the recovery to a folder if needed.'],
    ['Inspect copies before restoring', 'Check selected copies in isolation for unwanted changes or malware. Restore the files you trust, then review connected devices, sharing and sync before resuming access.'],
    ['Keep a separate backup', 'Recovery depends on the history your storage still holds. Keep an independent offline backup and practise restoring a few files before you need it.']
  ], 'recovery protection sync'],
  protection: ['Data protection', 'Control what leaves a workspace, protect selected files and manage access from your devices.', '', [
    ['Manage access for your organisation', 'Set up <a href="/security/#identity">single sign-on and SCIM provisioning</a> with a supported identity provider. In the <a href="/security/center/">Security Center</a>, require passkey MFA, approve email domains, review alerts and download audit history. Requiring MFA turns off MCP access to that workspace.'],
    ['Check external links before blocking them', 'Use data loss prevention (DLP) in the Security Center to audit external links and public embeds. Mark files as Restricted or check for phrases in eligible text and CSV files. In Block mode, a restricted, matching or uninspected file blocks the whole link.'],
    ['Set retention dates and legal holds', 'Protect files by storage type until a date you choose or until you release a hold. These controls cover supported ShareSurface actions. Direct changes at the storage provider and its own expiry rules still apply.'],
    ['Encrypt selected files on your desktop', 'Use Encrypted files to encrypt contents, filenames and tags before upload. Keep your recovery key offline and approve additional devices individually. For browser editing and live Surfaces, use ordinary Files.'],
    ['Respond to a lost device', 'An owner can block a registered computer from a workspace. From My devices, revoke your own computer and request a remote wipe of eligible local copies. The desktop app must reconnect to carry out the request.']
  ], 'sharing workspaces ransomware'],
  sync: ['Desktop sync', 'Keep selected folders in sync across computers or with cloud storage.', 'files', [
    ['Pick the folders', 'Sign in to the Windows or Mac app and choose Sync folders. Connect two computers directly or sync a folder with your cloud storage. Check both locations before the first transfer.'],
    ['Take files offline', 'Open files on demand and pin the ones you need when you are away from the internet. Turn on automatic desktop updates to keep the app current.'],
    ['Use a browser copy when your computer is off', 'Save selected files from a location you host in a trusted browser. You can open those copies with an internet connection and a current sign-in even while your hosting computer is off. Refresh the copies manually.'],
    ['Plan for deletions', 'Two-way cloud sync can propagate deletions. Direct computer-to-computer sync leaves deletions on the originating device and pauses conflicts for review. Use a separate backup for recovery.']
  ], 'recovery workspaces surfaces'],
  workspaces: ['Client workspaces', 'Separate personal files, client projects and team access under one account.', 'surfaces', [
    ['Give each client a home', 'Create a workspace for each project or organisation. Select the right workspace before connecting storage or inviting members. Your personal storage remains separate.'],
    ['Choose who belongs', 'Invite team members and set roles. Grant guests access to the files or Surfaces they need. For a client who only needs a handover, use a verified email invitation to a live Surface.'],
    ['Review access in the Security Center', 'Require a passkey, approve email domains and choose sharing and retention rules by storage type. Review alerts and export activity before closing an engagement. Revoke unneeded permissions separately.']
  ], 'portals protection ai'],
  receipts: ['My Receipts', 'Scan receipts, capture expenses and keep evidence with each entry.', '', [
    ['Capture the original', 'Scan with your phone, drag in photos and PDFs, upload a batch or choose a ShareSurface file. Eligible inboxes can also receive forwarded email.'],
    ['Connect a local folder', 'Choose a receipt folder in the Windows or Mac desktop app. Leave ShareSurface running and signed in to import new photos and PDFs even with your browser closed. The originals stay on your computer.'],
    ['Review the details', 'ShareSurface reads supported receipts. Check the date, currency and amounts, or enter them by hand. Track meal allowances, healthcare claims and payments.'],
    ['Assign expenses as you review', 'Choose a Surface when you save a business expense. The Receipts widget updates automatically. You can share a summary with selected members while keeping the merchant and receipt private.']
  ], 'dashboards spreadsheets email'],
  embedding: ['Website embeds', 'Publish an up-to-date library of downloads on your own website.', '', [
    ['Create a public collection', 'Tag files for publication, for example Press and Published. Set both as required tags on a new Surface and review every match.'],
    ['Place it on your site', 'Generate the public embed for the Surface and paste the code into your website. Anyone with the embed link can download matching cloud files.'],
    ['Update the library', 'Add the tags to a new press release or remove them from old artwork. Check future matches carefully because the same public link includes them. Revoke the embed when you retire the library.']
  ], 'surfaces tags workspaces'],
  requests: ['File requests', 'Collect files through an upload-only invitation.', '', [
    ['Choose a destination', 'Create a Surface for incoming files and select a writable upload destination. Check that incoming files will go to the intended workspace.'],
    ['Ask for files', 'Invite the contributor with Upload permission only. Leave View and Download off so the contributor can send files without browsing the existing collection.'],
    ['Close the request', 'Review the uploads and remove the invitation when the collection is complete. Check the destination’s permissions before sharing anything back.']
  ], 'portals automations sharing'],
  'google-drive': ['Google Drive migration', 'Copy your Google Drive folders into the storage you choose and bring over only new or changed files on later runs.', '', [
    ['Select your Google Drive files', 'In Files, choose Import from Google Drive and authorise read access. Pick folders or all of My Drive. Google Docs, Sheets and Slides become Word, Excel and PowerPoint files.'],
    ...migrationSteps
  ], 'onedrive cloud-storage docs'],
  onedrive: ['OneDrive migration', 'Bring files across from Microsoft OneDrive on your schedule, with folders intact and tags ready to use.', '', [
    ['Select your OneDrive files', 'In Files, choose Import from OneDrive and authorise read access. Copy the whole drive or start with one project folder. Your Word documents, Excel workbooks and PowerPoint presentations keep their formats.'],
    ...migrationSteps
  ], 'google-drive cloud-storage tags']
};
