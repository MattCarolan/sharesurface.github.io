import { sharingSample } from './showcase.mjs';
import { workflowDemo } from './workflows.mjs';
import { security, recovery } from './defence.mjs';

const stories = [
  ['sharing','Secure sharing','Set an expiry, watermark a document or revoke access. Review 90 days of link activity.',
   '/features/sharing/','Sharing controls',sharingSample,
   'M15 6h3a5 5 0 0 1 0 10h-3M9 6H6a5 5 0 0 0 0 10h3M7 11h10'],
  ['ai','Controlled AI access','Give your assistant read-only access to selected text. Keep interviews private and revoke access anytime.',
   '/features/ai/','AI connections',workflowDemo('ai'),
   'M10 3Q11 12 20 13Q11 14 10 23Q9 14 1 13Q9 12 10 3ZM19 1v7M15.5 4.5h7'],
  ['automations','Intelligent automation','Turn a scan into a receipt you can find by date and supplier. Review suggestions or apply them automatically.',
   '/features/automations/','Automation rules',workflowDemo('automations'),
   'M14 2 4 14h6l-1 8 11-13h-7z'],
  ['ransomware','Ransomware recovery','Restore retained versions from before an attack, whether your files live with us, in your own cloud or on a computer or server.',
   '/features/ransomware/','Recovery options',recovery,
   'M3 4v6h6M4 10a9 9 0 1 1 0 6m8-9v6l3 2'],
  ['security','Enterprise security','Stop a restricted file from leaving the firm. Manage sign-in, SCIM provisioning and sharing policies across your team.',
   '/security/center/','Security Center',security,
   'M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6']
];

export const showroom = `<section id="people-and-ai" class="showroom" aria-labelledby="showroom-title">
  <div class="shell section">
    <div class="showroom-intro"><p class="eyebrow">Interactive examples</p><h2 id="showroom-title">You’re in control.</h2></div>
    ${stories.map(([key,heading,body,url,link,example,icon])=>`<article data-highlight="${key}">
      <div class="story-copy">
        <h3><button data-show="${key}" type="button" id="show-${key}" aria-controls="story-${key}" aria-expanded="true" disabled>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icon}"/></svg>
          ${heading}</button></h3>
        <div class="story-about"><p>${body}</p><a href="${url}" class="arrow">${link}</a>
          ${key==='security'?'<a class="arrow" href="/trust/">Trust Center</a><a class="arrow" download href="/trust/security-questionnaire.csv">Questionnaire (CSV)</a>':''}</div>
      </div>
      <div class="story-example" id="story-${key}" role="region" aria-labelledby="show-${key}">${example}</div>
    </article>`).join('')}
  </div>
</section>`;
