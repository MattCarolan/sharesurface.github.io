// The first file already matches both tags. The other two start with the project tag alone.
export const industries = [
  {
    slug: 'accounting', audience: 'Accountants and bookkeepers', heading: 'File sharing for accountants',
    lead: 'Give clients one link to each month’s reports in a portal with your firm’s logo and colours. Keep the reconciliation workbook with your team.',
    task: 'Deliver monthly reports through a branded portal',
    project: 'Harbour', tag: 'Reports', set: 'Month-end reports',
    brand: 'Oak Ledger', audienceLabel: 'Harbour',
    files: ['Balance sheet.pdf', 'Cash flow.pdf', 'Reconciliation.xlsx'],
    prompt: 'Harbour already has the balance sheet. Add Reports to Cash flow.pdf to share it through the same link.',
    steps: [
      ['Set up the portal', 'Give Harbour a live Surface for cloud files tagged Harbour and Reports. Add your branding and invite the client by email.'],
      ['Collect statements privately', 'Send a separate upload-only link so the client can submit statements without seeing other files. Set a rule to notify you when a statement arrives.'],
      ['Close the books', 'Reconcile the accounts with your team. Add Reports to the finished PDFs and Harbour can refresh the portal to see them.']
    ],
    check: 'Check that the invitation lasts through the next month-end. To share one period at a time, include the month in the Surface’s tag rules.',
    features: 'portals requests automations spreadsheets'
  },
  {
    slug: 'law-firms', audience: 'Law firms', heading: 'Document sharing for law firms',
    lead: 'Give outside counsel a time-limited link to the exhibits for a matter. Add new evidence to the same link while case notes stay with your team.',
    task: 'Send exhibits to outside counsel',
    project: 'Matter 17', tag: 'Exhibits', set: 'Exhibit bundle',
    brand: 'Alder Law', audienceLabel: 'Outside counsel',
    files: ['Exhibit A.pdf', 'Exhibit B.pdf', 'Case notes.docx'],
    prompt: 'Counsel can already open Exhibit A. Add Exhibits to Exhibit B.pdf and check which files counsel can see.',
    steps: [
      ['Collect evidence', 'Keep the case team in a dedicated workspace. Ask the client to submit documents through an upload-only request.'],
      ['Share the bundle', 'Create a live Surface for cloud files tagged Matter 17 and Exhibits. Review the matches, invite counsel and set an expiry.'],
      ['Protect the review', 'Require a passkey and watermark supported pages with the reviewer’s email address. Watermarking turns off downloads and editing.']
    ],
    check: 'For a one-off review, use a frozen selection to exclude later additions. Replacing or deleting a source file makes that version unavailable through the link.',
    features: 'sharing requests protection'
  },
  {
    slug: 'financial-advisors', audience: 'Financial advisors', heading: 'File sharing for financial advisors',
    lead: 'Collect statements privately before a quarterly review. Give each household a single link to its portfolio summaries across the year.',
    task: 'Share quarterly portfolio summaries',
    project: 'Ellis', tag: 'Summaries', set: 'Portfolio summaries',
    brand: 'Cove Advisory', audienceLabel: 'Ellis family',
    files: ['Q1 portfolio.pdf', 'Q2 portfolio.pdf', 'Projections.xlsx'],
    prompt: 'The Ellis family has its first-quarter report. Add Summaries to Q2 portfolio.pdf to put both reports on the same link.',
    steps: [
      ['Gather statements', 'Choose a destination for the household’s documents. Send a separate upload-only request to each contributor.'],
      ['Check recipients', 'Confirm who may see each report before combining household records. Send separate invitations when family members need different access.'],
      ['Update the portfolio', 'Share a live Surface for cloud files tagged Ellis and Summaries. Add both tags to each new quarterly PDF. Keep the projections workbook in your team’s view.']
    ],
    check: 'The invitation log covers 90 days of recorded file activity. If your firm needs a longer record, plan how you will retain it.',
    features: 'surfaces requests sharing'
  },
  {
    slug: 'architecture-engineering', audience: 'Architecture and engineering', heading: 'File sharing for architects and engineers',
    lead: 'Keep drawings in their discipline folders. Give contractors across several firms one link to the latest set of site plans.',
    task: 'Replace a drawing on the site team’s link',
    project: 'Pier 4', tag: 'Site plans', set: 'Construction drawings',
    brand: 'Span Design', audienceLabel: 'Site team',
    files: ['Plan Rev A.pdf', 'Plan Rev B.pdf', 'Markups.pdf'],
    prompt: 'The site team has Rev A. Remove Site plans from Plan Rev A.pdf, then add it to Plan Rev B.pdf.',
    steps: [
      ['Organise the drawings', 'Tag drawings in the structural and electrical folders with Pier 4. Keep the originals in their existing cloud folders.'],
      ['Invite contractors', 'Create a live Surface for files tagged Pier 4 and Site plans. Check the drawings and invite contractors by email. They can verify their address without creating an account.'],
      ['Issue a revision', 'Move the Site plans tag from the old revision to the new one. Ask the site team to refresh the link and check the revision number.']
    ],
    check: 'Earlier downloads remain on contractors’ devices. Keep revision numbers in filenames and maintain your issue register.',
    features: 'surfaces tags cloud-storage recovery'
  },
  {
    slug: 'consulting', audience: 'Consultants', heading: 'Client file sharing for consultants',
    lead: 'Share a process review and implementation roadmap through one client link. Let an AI assistant check purchasing rules in a separate set of policy documents.',
    task: 'Deliver a process review and implementation roadmap',
    project: 'Delta', tag: 'Deliverables', set: 'Process review',
    brand: 'Field Strategy', audienceLabel: 'Delta',
    files: ['Findings.pdf', 'Roadmap.pdf', 'Interviews.docx'],
    prompt: 'Delta has the findings. Add Deliverables to Roadmap.pdf and check that the interview transcripts stay out of the client portal.',
    steps: [
      ['Share the findings', 'Write the report together in Docs and export a PDF. Tag it Delta and Deliverables, then invite the client to a live Surface matching both tags.'],
      ['Check policy requirements', 'If the engagement allows it, give an AI assistant read-only access to a separate Surface of policy text. Ask it to list purchasing thresholds and verify them against the source documents.'],
      ['Deliver the roadmap', 'Add the implementation dates and owners to the roadmap. Tag the PDF with Delta and Deliverables so the client can find it alongside the findings.']
    ],
    check: 'Check which files the assistant can read, including future matches. Requiring passkey verification for workspace sign-in blocks AI connections to that workspace.',
    features: 'collaboration docs ai sharing'
  },
  {
    slug: 'creative-agencies', audience: 'Creative agencies', heading: 'Asset sharing for creative agencies',
    lead: 'Give your client a branded portal for logos and guidelines. Update the collection as the campaign develops while keeping your production budget private.',
    task: 'Hand over brand assets to a client',
    project: 'Solstice', tag: 'Brand assets', set: 'Brand library',
    brand: 'North Studio', audienceLabel: 'Solstice',
    files: ['Primary logo.png', 'Brand guide.pdf', 'Budget.xlsx'],
    prompt: 'Solstice already has its logo. Add Brand assets to Brand guide.pdf so the client can find both files in the portal.',
    steps: [
      ['Build the brand library', 'Create a live Surface for cloud files tagged Solstice and Brand assets. Add your studio logo and choose the portal colours.'],
      ['Invite the client', 'Check the matching files and invite the client by email. Allow comments for design feedback and enable downloads when the client needs the artwork.'],
      ['Update the collection', 'Add Brand assets to the client’s guidelines. Remove that tag from retired artwork to take it off the live link.']
    ],
    check: 'For a public press kit, create a separate Surface with its own tag rules. Anyone with the embed link can download matching cloud files, including future additions.',
    features: 'portals sharing images embedding'
  }
];
