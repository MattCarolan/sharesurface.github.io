import { page, title, band, link, featureLinks, gallery, industryImage } from './pages.mjs';
import { industries } from './industry-data.mjs';
import { surfaceDemo } from './surface-demo.mjs';

page('industries', 'File sharing by industry',
  'Try file sharing examples for accounting, law, financial advice, architecture, engineering, consulting and creative work. Review the controls each workflow needs.',
  title('Industries','File sharing by industry','Pick your industry to try a client handover with sample files.') +
  band(gallery) +
  band(`<h2>Review security with your team</h2><p>Check storage locations, sign-in options and external sharing controls against your own requirements before sharing client information.</p>${link('/trust/','Visit the Trust Center')}${link('/storage/','Compare storage locations')}`,'tint'));

for (const item of industries) {
  const {slug,heading,lead,task,steps,check,features} = item;
  page('industries/'+slug, heading, lead,
    `<div class="page-title field-title"><div class="shell"><div>
      <p class="eyebrow"><a href="/industries/">Industries</a></p>
      <h1>${heading}</h1><p class="lead">${lead}</p>
    </div>${industryImage(slug)}</div></div>` +
    band(`<div class="industry-intro"><p class="eyebrow">Try a live Surface</p>
      <h2>${task}</h2></div>
      ${surfaceDemo(item)}
      <ol class="industry-steps">${steps.map(([heading,body]) =>
        `<li><h3>${heading}</h3><p>${body}</p></li>`).join('')}</ol>`) +
    band(`<div class="split"><div><h2 class="compact">Before you share</h2><p>${check}</p>${link('/trust/','Check security and privacy')}</div>
      <div><h2 class="compact">Explore the features</h2>${featureLinks(features)}</div></div>`,'tint'));
}
