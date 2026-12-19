import { page, title, band, list, link, featureLinks } from './pages.mjs';

const industries = [
  {
    slug: 'accounting', audience: 'Accountants and bookkeepers', heading: 'File sharing for accountants',
    lead: 'Collect statements through an upload-only link. Keep working papers in a client workspace and send back a month-end package through a separate link.',
    task: 'Collect statements and send back month-end reports',
    steps: [
      ['Separate each client’s books', 'Create a workspace for the client. Pick a writable destination for incoming statements and review the people who can open it.'],
      ['Collect the source documents', 'Send a file request with Upload enabled and View and Download off. Clients can submit statements without browsing the collection. Close the request when the records are in.'],
      ['Return the finished reports', 'Keep the reconciliation workbook with your team. Require both the client and Final tags on a second Surface and invite the client by email.']
    ],
    project: 'Harbour', tag: 'Final', set: 'Month-end reports',
    files: ['Balance sheet.pdf','Cash flow.pdf','Reconciliation.xlsx'],
    check: 'Before next month’s close, decide whether the same client link should include reports from both periods. Use a period tag if each month needs its own collection.',
    features: 'requests workspaces spreadsheets'
  },
  {
    slug: 'law-firms', audience: 'Law firms', heading: 'Document sharing for law firms',
    lead: 'Separate matter files, collect evidence from a client and share selected documents with a reviewer for a limited time.',
    task: 'Prepare a matter file for outside review',
    steps: [
      ['Set up the matter', 'Use a dedicated workspace. Invite the case team as members and use an upload-only request for client submissions.'],
      ['Build a review set', 'Create a Surface requiring the matter tag and Cleared. Exclude the Internal tag. Check every match and its visible workspace labels before inviting the reviewer.'],
      ['End the review', 'Set an expiry on the invitation. At the end of the review, check individual shares, workspace membership and connected apps separately. Revoking a link leaves earlier downloads with the recipient.']
    ],
    project: 'Matter 17', tag: 'Cleared', set: 'Review documents',
    files: ['Exhibit A.pdf','Exhibit B.pdf','Case notes.docx'],
    check: 'A live collection changes as tags change. If counsel needs a fixed record of the material sent, keep a separate dated copy. Confirm retention and legal hold requirements before use.',
    features: 'workspaces requests tags'
  },
  {
    slug: 'financial-advisors', audience: 'Financial advisors', heading: 'File sharing for financial advisors',
    lead: 'Gather documents before a client meeting and give the client one link for the reports you approve after each review.',
    task: 'Prepare for a quarterly client review',
    steps: [
      ['Collect the latest documents', 'Create a workspace for the household and name a destination for incoming statements. Send each contributor an upload-only invitation.'],
      ['Review the audience', 'Check who can see each document before combining records from several people. Use separate invitations when household members need different access.'],
      ['Share the meeting pack', 'Tag the finished PDFs with the household and Reviewed tags. Confirm the complete list and set an expiry for each recipient. Keep planning worksheets outside that collection.']
    ],
    project: 'Lake', tag: 'Reviewed', set: 'Quarterly review',
    files: ['Q1 summary.pdf','Q2 summary.pdf','Assumptions.xlsx'],
    check: 'Check your firm’s archiving, supervision and data location requirements before uploading records. A live Surface can change over time, so retain any required fixed records separately.',
    features: 'surfaces requests recovery'
  },
  {
    slug: 'architecture-engineering', audience: 'Architecture and engineering', heading: 'File sharing for architects and engineers',
    lead: 'Give contractors a link to the latest issued drawing set. Keep working files in project storage and remove superseded PDFs from the live collection.',
    task: 'Issue revised drawings to contractors',
    steps: [
      ['Choose the project location', 'Use a managed region or your own connected cloud. Browser uploads in Files accept up to 10 MiB per file. Check desktop transfer limits for larger plans.'],
      ['Issue the drawing set', 'Create a Surface that requires both the site and Issued tags. Invite the site team by email. Leave internal markups outside the issue set.'],
      ['Replace a revision', 'Remove Issued from the superseded file and apply it to the replacement. Check the matches and tell contractors to refresh their link. Previously downloaded plans stay on their devices.']
    ],
    project: 'Pier 4', tag: 'Issued', set: 'Site drawings',
    files: ['Plan Rev A.pdf','Plan Rev B.pdf','Markups.pdf'],
    check: 'Keep revision numbers visible in filenames and retain your issue register. The live list alone cannot establish which version a contractor actually used.',
    features: 'surfaces tags recovery'
  },
  {
    slug: 'consulting', audience: 'Consultants', heading: 'Client file sharing for consultants',
    lead: 'Draft a report with your team, send approved PDFs to a client and decide exactly which research notes an AI assistant can read.',
    task: 'Deliver a report without sharing research notes',
    steps: [
      ['Separate the engagement', 'Create a client workspace and write the report in Docs. Keep working drafts and interview notes in the team’s storage location.'],
      ['Limit research access', 'If the engagement allows AI, choose a separate Surface for permitted text files. Approve the client in AI connections and check View accessible files. Live rules can include future matches.'],
      ['Deliver the report', 'Export a PDF, apply the client and Approved tags and invite the recipient to a matching Surface. Review links, AI clients and membership when the engagement ends.']
    ],
    project: 'Delta', tag: 'Approved', set: 'Client handover',
    files: ['Findings.pdf','Roadmap.pdf','Interviews.docx'],
    check: 'If a client restricts AI use, review existing connections and avoid adding project material to any matching collection. Revocation cannot recall material an AI provider has already received.',
    features: 'docs ai workspaces'
  },
  {
    slug: 'creative-agencies', audience: 'Creative agencies', heading: 'Asset sharing for creative agencies',
    lead: 'Give a client a private review link and publish a separate collection for the press. Update each collection by changing the tags on your cloud files.',
    task: 'Move campaign assets from client review to release',
    steps: [
      ['Invite the client', 'Create a review Surface for the campaign. Send an expiring email invitation and keep internal cost estimates outside that collection.'],
      ['Prepare the release', 'Set up a separate Surface requiring the campaign and Published tags. Review all matching files before generating a public website embed.'],
      ['Retire old artwork', 'Remove the Published tag from an old asset to take it off the live list. Revoke the embed when the campaign ends. Check the private review link separately.']
    ],
    project: 'Solstice', tag: 'Published', set: 'Public press kit', audienceLabel: 'Public view',
    files: ['Press kit.pdf','Brand guide.pdf','Budget.xlsx'],
    check: 'Anyone with the public embed link can download matching cloud files, including future matches. Keep unreleased assets outside that rule until you have permission to publish.',
    features: 'embedding surfaces tags'
  }
];

page('industries', 'File sharing by industry',
  'Try file sharing examples for accounting, law, financial advice, architecture, engineering, consulting and creative work. Review the controls each workflow needs.',
  title('Industries','File sharing by industry','Choose a handover to try with sample files. Each example shows how changing a tag changes what the recipient sees.') +
  band(`<div class="industry-list">${industries.map(({slug,audience,task}) =>
    `<a href="/industries/${slug}/"><h2 class="compact">${audience}</h2><p>${task}</p><span aria-hidden="true">→</span></a>`).join('')}</div>`) +
  band(`<h2>Review security with your team</h2><p>Check storage locations, sign-in options and external sharing controls against your own requirements before sharing client information.</p>${link('/trust/','Visit the Trust Center')}${link('/storage/','Compare storage locations')}`,'tint'));

function sample({project, tag, set, files, audienceLabel = 'Recipient view'}) {
  return `<div class="example-panel">
    <div class="panel-head"><strong>${set}</strong><span>Sample files</span></div>
    <div class="rule">Include files tagged <b>${project}</b> and <b>${tag}</b></div>
    <form class="file-table">
      <fieldset>
        <legend class="sr-only">Change the ${tag} tag on these files</legend>
        <div class="file-head"><span>Files tagged ${project}</span><span>${tag}</span></div>
        ${files.map((file,i) => {
          const type = file.split('.').pop().slice(0,3);
          return `<label><span><i class="${type}">${type.toUpperCase()}</i> ${file}</span><input type="checkbox"${i === 0 ? ' checked' : ''} disabled value="${file}" aria-label="${tag} tag for ${file}"></label>`;
        }).join('')}
      </fieldset>
      <div class="result">
        <div><strong>${audienceLabel} after refresh</strong><button type="reset" hidden>Reset example</button></div>
        <p role="status" aria-live="polite" aria-atomic="true">${files[0]}</p>
      </div>
    </form>
    <noscript><p>With ${tag} on both PDFs, the same link shows both. Enable JavaScript to try changing the tags.</p></noscript>
  </div>`;
}

for (const item of industries) {
  const {slug,heading,lead,steps,tag,files,check,features} = item;
  page('industries/'+slug, heading, lead,
    title('<a href="/industries/">Industries</a>',heading,lead) +
    band(`<div class="split example">${list(steps)}
      <div class="industry-sample"><p class="eyebrow">Try a live Surface</p>
        <p>Tick <strong>${tag}</strong> for ${files[1]} to change what appears at the same link.</p>${sample(item)}</div></div>`) +
    band(`<div class="split"><div><h2 class="compact">Before you share</h2><p>${check}</p>${link('/trust/','Check security and privacy')}</div>
      <div><h2 class="compact">Explore the features</h2>${featureLinks(features)}</div></div>`,'tint'));
}
