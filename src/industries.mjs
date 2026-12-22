import { page, title, band, list, link, featureLinks } from './pages.mjs';

const industries = [
  {
    slug: 'accounting', audience: 'Accountants and bookkeepers', heading: 'File sharing for accountants',
    lead: 'Give clients one place to find each month’s reports, with your firm’s logo and colours. Collect their statements through a separate upload-only link.',
    task: 'Deliver monthly reports through a branded client portal',
    steps: [
      ['Set up the client portal', 'Create a workspace for Harbour and add your firm’s branding. Make a live Surface for cloud files tagged Harbour and Final. Invite your client by email.'],
      ['Collect statements privately', 'Send a separate upload-only file request. Clients can submit statements without seeing other files. Choose a rule to tag incoming files and notify you when they arrive.'],
      ['Close the books', 'Work on the reconciliation spreadsheet with your team. Add Final to the approved reports and they appear in the client’s portal on refresh. Keep the workbook out of that set.']
    ],
    project: 'Harbour', tag: 'Final', set: 'Month-end reports',
    files: ['Balance sheet.pdf','Cash flow.pdf','Reconciliation.xlsx'],
    prompt: 'Add <strong>Final</strong> to Cash flow.pdf and check which reports Harbour can open.',
    check: 'Check that the invitation lasts through the next month-end. If clients need separate collections for each period, add a month tag to the rule.',
    features: 'portals requests automations spreadsheets'
  },
  {
    slug: 'law-firms', audience: 'Law firms', heading: 'Document sharing for law firms',
    lead: 'Collect evidence privately and give outside counsel a time-limited link to the exhibits you clear for review.',
    task: 'Prepare a matter file for outside review',
    steps: [
      ['Separate the matter', 'Invite the case team to a dedicated workspace. Collect client submissions through an upload-only request.'],
      ['Decide what counsel can see', 'Use a live Surface for exhibits tagged Matter 17 and Cleared. For a single review, choose Frozen selection to share only the cloud versions you select. Later additions and replacements stay out.'],
      ['Protect the exhibits', 'Set the invitation to expire after 24 hours. Require a passkey and add the reviewer’s email as a watermark on supported pages. Watermarking turns off downloads and editing.']
    ],
    project: 'Matter 17', tag: 'Cleared', set: 'Review documents',
    files: ['Exhibit A.pdf','Exhibit B.pdf','Case notes.docx'],
    prompt: 'Mark Exhibit B.pdf as <strong>Cleared</strong> to add it to counsel’s live link. A frozen selection would stay unchanged.',
    check: 'A file in a frozen selection becomes unavailable if its source changes or disappears. Keep a dated copy of anything you need to retain, and review the matter’s retention and legal hold requirements.',
    features: 'sharing requests protection'
  },
  {
    slug: 'financial-advisors', audience: 'Financial advisors', heading: 'File sharing for financial advisors',
    lead: 'Gather statements before a quarterly review and give each household a link to the reports you approve.',
    task: 'Prepare for a quarterly client review',
    steps: [
      ['Collect the latest documents', 'Create a workspace for the household and name a destination for incoming statements. Send each contributor an upload-only invitation.'],
      ['Review the audience', 'Check who can see each document before combining records from several people. Use separate invitations when household members need different access.'],
      ['Share each quarter’s report', 'Tag the finished PDFs with Lake and Reviewed. Invite the household to a matching live Surface. Get an email when a new or updated report becomes available through the link.']
    ],
    project: 'Lake', tag: 'Reviewed', set: 'Quarterly review',
    files: ['Q1 summary.pdf','Q2 summary.pdf','Assumptions.xlsx'],
    prompt: 'Tick <strong>Reviewed</strong> on the Q2 summary. Leave the planning assumptions with your team.',
    check: 'The invitation access log covers the last 90 days of recorded activity. For longer-term records, follow your firm’s archiving, supervision and data location requirements.',
    features: 'surfaces requests sharing'
  },
  {
    slug: 'architecture-engineering', audience: 'Architecture and engineering', heading: 'File sharing for architects and engineers',
    lead: 'Keep drawings in their discipline folders. Give site teams across several organisations one link to the latest issued plans.',
    task: 'Issue revised drawings to contractors',
    steps: [
      ['Bring drawings together', 'Keep plans in their structural and electrical folders in your cloud. Create a team Surface for drawings tagged Pier 4. The originals stay in place.'],
      ['Share across firms', 'For contractors, create a live Surface requiring both Pier 4 and Issued. Check the drawings, then invite each contractor by email. They can verify their address without creating an account.'],
      ['Replace a revision', 'Remove Issued from Rev A and apply it to Rev B. Contractors can refresh the link for the new set. Earlier downloads remain on their devices.']
    ],
    project: 'Pier 4', tag: 'Issued', set: 'Site drawings',
    files: ['Plan Rev A.pdf','Plan Rev B.pdf','Markups.pdf'],
    prompt: 'Untick <strong>Issued</strong> for Rev A and tick it for Rev B. Check the site team’s drawing list.',
    check: 'Keep revision numbers in filenames and retain your issue register. A recorded download cannot establish which version a contractor actually used.',
    features: 'surfaces tags cloud-storage recovery'
  },
  {
    slug: 'consulting', audience: 'Consultants', heading: 'Client file sharing for consultants',
    lead: 'Write a report together, give an AI assistant selected research notes and share only the approved PDFs with your client.',
    task: 'Give clients and AI assistants separate sets of files',
    steps: [
      ['Draft together', 'Open a workspace for Delta. Write the report in Docs with your team and discuss changes in file comments.'],
      ['Choose what AI can read', 'If the engagement allows it, create a Surface for approved research notes. Grant a compatible AI assistant read-only access to eligible text and check the accessible files. New matches can join the list.'],
      ['Deliver the findings', 'Export the report as a PDF. Add Delta and Approved to include it in a separate client Surface. Invite your client and check the link again when the roadmap is ready.']
    ],
    project: 'Delta', tag: 'Approved', set: 'Client handover',
    files: ['Findings.pdf','Roadmap.pdf','Interviews.docx'],
    prompt: 'Tag Roadmap.pdf as <strong>Approved</strong>. Keep Interviews.docx out of the handover.',
    check: 'If your workspace requires passkey MFA, AI connections are blocked. Where AI is enabled, check the provider’s terms before sharing notes. Revoking access cannot recall material already received.',
    features: 'collaboration docs ai'
  },
  {
    slug: 'creative-agencies', audience: 'Creative agencies', heading: 'Asset sharing for creative agencies',
    lead: 'Let clients comment on campaign assets in a branded portal. Publish selected artwork on your website from the same originals.',
    task: 'Move campaign assets from client review to release',
    steps: [
      ['Invite feedback', 'Give a live review Surface the client’s logo and colours. Send an invitation with View and Comment enabled so your client can leave feedback on the files.'],
      ['Publish the press kit', 'Make a second Surface for cloud files tagged Solstice and Published. Check each match before embedding the collection on the campaign website.'],
      ['Retire old artwork', 'Remove the Published tag from an old asset to take it off the live list. Revoke the embed when the campaign ends. Check the private review link separately.']
    ],
    project: 'Solstice', tag: 'Published', set: 'Public press kit', audienceLabel: 'Public view',
    files: ['Press kit.pdf','Brand guide.pdf','Budget.xlsx'],
    prompt: 'Tick <strong>Published</strong> for Brand guide.pdf to put it in the public press kit.',
    check: 'Anyone with the public embed link can download matching cloud files, including future matches. Keep unreleased assets outside that rule until you have permission to publish.',
    features: 'portals embedding images'
  }
];

page('industries', 'File sharing by industry',
  'Try file sharing examples for accounting, law, financial advice, architecture, engineering, consulting and creative work. Review the controls each workflow needs.',
  title('Industries','File sharing by industry','Try a task from your field. Change a tag on a sample file and see what a client, contractor or reviewer can open.') +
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
    <noscript><p>With ${tag} on the first two files, the same link shows both. Enable JavaScript to try changing the tags.</p></noscript>
  </div>`;
}

for (const item of industries) {
  const {slug,heading,lead,steps,prompt,check,features} = item;
  page('industries/'+slug, heading, lead,
    title('<a href="/industries/">Industries</a>',heading,lead) +
    band(`<div class="split example">${list(steps)}
      <div class="industry-sample"><p class="eyebrow">Try a live Surface</p>
        <p>${prompt}</p>${sample(item)}</div></div>`) +
    band(`<div class="split"><div><h2 class="compact">Before you share</h2><p>${check}</p>${link('/trust/','Check security and privacy')}</div>
      <div><h2 class="compact">Explore the features</h2>${featureLinks(features)}</div></div>`,'tint'));
}
