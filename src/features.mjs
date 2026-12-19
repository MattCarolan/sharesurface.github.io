// Each entry supplies a feature page, its directory listing and related pages.
export const features = {
  surfaces: ['Surfaces', 'Share one collection that updates as files gain or lose tags.', 'acme', [
    ['Set the rules once', 'Choose a project tag and a status tag. A file has to match every included tag. Exclude a tag such as Internal to keep matching drafts out of the collection.'],
    ['Invite a client', 'Share a personal Surface or manage sharing as a workspace owner or administrator. Review the matches and invite your client by email. They can open matching cloud files with a verification code, without creating an account.'],
    ['Change what appears', 'The next time your client refreshes, they see the current matches. Remove a tag to take a file out of the Surface, or revoke the invitation to close that route to the collection. Downloads they already saved stay with them.']
  ], 'tags requests embedding'],
  tags: ['Tags', 'Organise a file by client, project and status without moving it.', 'tags-panel', [
    ['Label a file more than one way', 'A single brief can belong to both a design project and a client handover. Add tags such as Design, Acme and Approved to the same original.'],
    ['Reuse the same spelling', 'Start typing in the tag editor to see matching labels from your catalogue. Select a suggestion or enter a new tag.'],
    ['Make tags do the filing', 'Save a Surface for each audience. Check which live shares and AI connections use a tag before changing it. Workspace Surface recipients can see all current workspace tags on matching files. Personal tags and labels on standalone file shares stay private.']
  ], 'surfaces search automations'],
  search: ['Discover', 'Find files by their contents, related words, names and tags.', 'discover', [
    ['Search for what you remember', 'Try “summer” to find a project brief that mentions a summer launch, even if its filename gives no clue. Discover also recognises related terms such as invoice and bill.'],
    ['Narrow the results', 'Use a filter for files shared with you, look at recent activity or choose a content match. Select a result to see why it matched and where it lives.'],
    ['Know what was searched', 'Results follow your permissions. Discover flags offline locations and partial searches. For some file types and sizes it can search only names and metadata.']
  ], 'tags surfaces workspaces'],
  docs: ['Docs', 'Write and edit Word documents and text files in your browser.', 'docs', [
    ['Start in Files', 'Choose a writable location and create a document. Format headings, lists and tables, insert images and keep the document in your chosen storage.'],
    ['Work on the same draft', 'Collaborate on eligible documents in the browser. Editing the original depends on the file, permissions, storage versioning and desktop app support. Use Save a copy when an original cannot be safely updated.'],
    ['Prepare a PDF', 'Export a separate PDF for review. Open a supported PDF in Sign to place fields and invite the people who need to sign.']
  ], 'spreadsheets sign recovery'],
  spreadsheets: ['Spreadsheets', 'Build and update workbooks alongside the files behind the numbers.', 'spreadsheets', [
    ['Keep the budget with the brief', 'Create a workbook in Files, enter your numbers and calculate totals with formulas. Keep it in the project’s chosen storage.'],
    ['Bring in a collaborator', 'Give an editor access to an eligible workbook for live editing. The editor checks the saved version before updating the original.'],
    ['Share a finished copy', 'Save a separate copy when the source cannot be updated, or when a client needs a separate deliverable. Tag it for the appropriate Surface.']
  ], 'docs workspaces recovery'],
  sign: ['ShareSurface Sign', 'Prepare PDFs, collect signatures and verify completed documents.', '', [
    ['Set up the request', 'Choose a supported PDF, add recipients and assign fields. Set the signing order and a deadline. Review the document before you send it.'],
    ['Give signers the document to review', 'Recipients use their assigned account or an email verification code. They review the PDF and confirm their intent before signing.'],
    ['Keep the completed record', 'Find the signed PDF in Signed Documents. Sign also creates a completion certificate and verification evidence. Use a writable cloud location in the signing region or an eligible online folder you host. Check who can read the destination.']
  ], 'docs workspaces surfaces'],
  automations: ['Automations', 'Tag incoming files and schedule recurring work.', '', [
    ['Organise uploads', 'Set up upload rules to apply a naming pattern or tags to matching files. Test a sample before saving a new rule.'],
    ['Make a recurring task automatic', 'Schedule a search for a phrase such as “purchase order” and apply a tag to matching files. A Surface can pick up the results.'],
    ['Control what leaves the workspace', 'Review the matched files and recipients before scheduling an email. Computer folders need explicit inclusion and the host must be online for the task.']
  ], 'tags surfaces requests'],
  ai: ['AI connections', 'Give each approved AI client read-only access to selected text.', 'ai', [
    ['Choose the material', 'Select one or more Surfaces or a dedicated folder you host. A live connection follows eligible files as they enter and leave that selection. A hosted folder can include future files in subfolders.'],
    ['Approve the client', 'In Settings, open AI connections and select New AI connection. Add the connection URL to a compatible remote MCP client. Sign in and approve the matching client in ShareSurface.'],
    ['Inspect and revoke', 'Open View accessible files to see the current list. Revoke one client or remove the entire connection to stop future access. Material the client already read is subject to that provider’s own policies.']
  ], 'surfaces tags search'],
  recovery: ['Backup and recovery', 'Back up selected files and recover earlier versions when plans change.', '', [
    ['Choose what to protect', 'Use the desktop app to select backup sources and a destination. Check that the computer is connected when the backup is scheduled.'],
    ['Recover a cloud file', 'Check Trash or version history. Where available, Restore as lets you recover a copy alongside the current file. To recover files in your own cloud storage, you need versioning and the right permissions.'],
    ['Recover a computer file', 'Check Version History and the desktop Trash for earlier protected saves and deletions. Availability depends on the host and the copies it still holds.']
  ], 'sync docs workspaces'],
  sync: ['Desktop sync', 'Keep selected folders in sync across computers or with cloud storage.', 'files', [
    ['Pick the folders', 'Sign in to the Windows or Mac app, choose Sync folders and add a mapping. Start with an empty destination and confirm the selected accounts and folders.'],
    ['Control what moves', 'A linked location opens the originals. A sync mapping transfers copies. Set up sync separately for each pair of folders.'],
    ['Plan for deletions', 'Two-way cloud sync can propagate deletions. Direct computer-to-computer sync leaves deletions on the originating device and pauses conflicts for review. Use a separate backup for recovery.']
  ], 'recovery workspaces surfaces'],
  workspaces: ['Client workspaces', 'Separate personal files, client projects and team access under one account.', 'surfaces', [
    ['Give each client a home', 'Create a workspace for each project or organisation. Select the right workspace before connecting storage or inviting members. Your personal storage remains separate.'],
    ['Choose who belongs', 'Invite team members and set roles. Grant guests access to the files or Surfaces they need. For a client who only needs a handover, use a verified email invitation to a live Surface.'],
    ['Review access in the Security Center', 'Require a passkey, approve email domains and choose sharing and retention rules by storage type. Review alerts and export activity before closing an engagement. Revoke unneeded permissions separately.']
  ], 'surfaces requests ai'],
  receipts: ['My Receipts', 'Scan receipts, capture expenses and keep evidence with each entry.', '', [
    ['Capture the original', 'Open My Receipts in a mobile browser to scan a receipt, add a batch of files or select an existing file you can read.'],
    ['Review the details', 'The browser reads supported receipts. Check the date, currency and amounts and correct any uncertain entries. Add a manual record when needed.'],
    ['Share the right details', 'Keep the receipt inbox in personal storage. Assign business expenses to a Surface and choose which members can see a summary. The original receipt stays in My Receipts.']
  ], 'spreadsheets workspaces recovery'],
  embedding: ['Website embeds', 'Publish an up-to-date library of downloads on your own website.', '', [
    ['Create a public collection', 'Tag files for publication, for example Press and Published. Set both as required tags on a new Surface and review every match.'],
    ['Place it on your site', 'Generate the public embed for the Surface and paste the code into your website. Anyone with the embed link can download matching cloud files.'],
    ['Update the library', 'Add the tags to a new press release or remove them from old artwork. Check future matches carefully because the same public link includes them. Revoke the embed when you retire the library.']
  ], 'surfaces tags workspaces'],
  requests: ['File requests', 'Collect files through an upload-only invitation.', '', [
    ['Choose a destination', 'Create a Surface for the project and select a writable upload destination. Check that incoming files will go to the intended workspace.'],
    ['Ask for files', 'Invite the contributor with Upload permission only. Leave View and Download off so the contributor can send files without browsing the existing collection.'],
    ['Close the request', 'Review the uploads and remove the invitation when the collection is complete. Check the destination’s permissions before sharing anything back.']
  ], 'surfaces automations workspaces'],
  'google-drive': ['Google Drive import', 'Copy selected Google Drive files into the storage you choose.', '', [
    ['Connect your account', 'When your Google account allows access, choose Import from Google Drive in Files and authorise read access. Availability depends on Google authorisation and your organisation’s settings.'],
    ['Decide what to copy', 'Pick folders or My Drive, choose a writable destination and add tags if needed. Google Docs, Sheets and Slides export to Word, Excel and PowerPoint files.'],
    ['Review the result', 'Check progress and review any items Google could not export. The import makes copies. Later edits in Drive do not sync through the import.']
  ], 'docs spreadsheets tags']
};
