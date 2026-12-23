import { regionCount, regions } from './regions.mjs';

// Hotspots point to the three documents in the illustration. This is an
// example of storage locations, separate from the app's Files interface.
const pins = [
  ['plans', 'Site plans', 'Office server', 'Toronto', 'ca'],
  ['photo', 'Site photo', 'Amazon S3', 'Oregon', 'us'],
  ['report', 'Sales report', 'ShareSurface', 'London', 'gb']
];
export const storageExample = `<div class="folder-art">
  <img src="/images/folder-story.webp" fetchpriority="high" alt="A plan, a photo and a report from three locations in one glass folder" width="1536" height="1024">
  <fieldset>
    <legend class="sr-only">Explore the storage location of each sample file</legend>
    ${pins.map(([id,name,source,place,country],i) => `<div class="file-pin pin-${id}">
      <input class="sr-only" type="radio" id="pin-${id}" name="location-example" aria-label="${name}, ${source} in ${place}"${i===0?' checked':''}>
      <label for="pin-${id}"><span class="sr-only">${name}</span></label>
      <span class="pin-note" aria-hidden="true"><img src="/images/deployment/flag-${country}.svg" width="21" height="15" alt="">${source} <span>· ${place}</span></span>
    </div>`).join('')}
  </fieldset>
</div>`;

const mark = (key, name) => `<img src="/images/deployment/${key}.svg" class="mark-${key}" alt="${name}" width="80" height="35">`;
const providers = [
  ['Your devices &amp; servers', mark('windows','Windows')+mark('macos','macOS'),
    'Keep sensitive IP on your PC, Mac or a physical file server in your office or data centre.'],
  ['Direct object storage', mark('aws','AWS')+`<span>${mark('azure','')}Azure</span>`,
    'Connect Amazon S3 buckets and Microsoft Azure Blob Storage containers directly.'],
  ['Windows virtual machines', `<span>${mark('google-cloud','')}Google Cloud</span>`+mark('oracle','Oracle Cloud'),
    'Share folders from a Windows virtual machine in Google Cloud or Oracle Cloud using the ShareSurface desktop app.']
];

export const hosts = `<div class="host-list">${providers.map(([name,marks,text])=>`<div>
  <div class="host-marks">${marks}</div><h3>${name}</h3><p>${text}</p></div>`).join('')}
</div>`;

export const locations = `<section id="deployment" class="location-story" aria-label="Storage choices">
  <div class="shell">
    <div class="source-line">
      <a class="managed" href="/storage/#regions">
        <span class="host-marks"><img width="34" height="34" alt="" src="/images/icon.png"><img class="managed-word" src="/images/wordmark.png" alt="ShareSurface" width="148" height="23"></span>
        <span>${regionCount} regions in ${regions.length} countries</span>
      </a>
      ${providers.map(([name,marks])=>`<a href="/storage/#connections"><span class="host-marks">${marks}</span><span>${name}</span></a>`).join('')}
    </div>
    <div class="source-options">
      <details><summary>How they work together</summary>
        <div><p>Let ShareSurface manage everyday files in the regions you choose. Combine any of these in the same workspace.</p>
        ${providers.map(([, ,text])=>`<p>${text}</p>`).join('')}
        <p>Import from <a href="/features/onedrive/">OneDrive</a> or <a href="/features/google-drive/">Google Drive</a> now or at a time you choose.</p></div>
      </details>
      <a class="arrow" href="/storage/">Compare storage</a>
    </div>
  </div>
</section>`;
