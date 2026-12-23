import { regions, regionCount } from './regions.mjs';

// Illustrative storage locations, not a file picker. Each example explains
// where the original lives. The country choices below apply to managed files.
const samples = [
  ['Handbook.docx', 'ShareSurface', 'London', 'gb', 'Managed storage', 'Keep the UK team’s handbook in London. ShareSurface manages the storage for you.'],
  ['Patent drawings.pdf', 'Office server', 'Toronto', 'ca', 'Your own server', 'Give engineers access to the originals on your company’s file server, in the office or a data centre.'],
  ['Sales data.csv', 'Amazon S3', 'Oregon', 'us', 'Your AWS account', 'Open the sales figures your technical team puts in Amazon S3 without switching to the AWS console.'],
  ['Stock levels.xlsx', 'Azure Blob', 'Frankfurt', 'de', 'Your Azure account', 'Work with the inventory file in your own Azure Blob Storage container alongside your other files.'],
  ['Price list.pdf', 'ShareSurface', 'Sydney', 'au', 'Multiple regions', 'Keep Australian pricing in Sydney and the UK handbook in London. Your team can reach both in one workspace.']
];
const file = '<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 2.5h9l5 5v14H5zM14 2.5v5h5M8.5 12.2h7m-7 4h5"/></svg>';
const flag = (code) => `<img src="/images/deployment/flag-${code}.svg" alt="" width="22" height="16">`;
export const storageExample = `<div class="file-map">
  <div class="file-map-heading"><strong>One workspace</strong><span>Example</span></div>
  <fieldset>
    <legend>Select a file to see where it’s stored.</legend>
    ${samples.map(([name,source,place,code,label,body],i) => `<div class="map-item">
      <input class="sr-only" type="radio" name="location-example" id="location-${i}" aria-describedby="place-${i}"${i===0?' checked':''}>
      <label for="location-${i}"><span>${file}${name}</span><span>${source}</span><span>${flag(code)}${place}</span></label>
      <p id="place-${i}"><strong>${label}</strong> ${body}</p>
    </div>`).join('')}
  </fieldset>
</div>`;

const mark = (key, name) => `<img src="/images/deployment/${key}.svg" class="mark-${key}" alt="${name}" width="80" height="35">`;
export const hosts = `<div class="host-list">
  <div><div class="host-marks">${mark('windows','Windows')}${mark('macos','macOS')}</div>
    <h3>Your computers and servers</h3>
    <p>Work with files on your own PC or Mac. Connect a physical file server in your office or in a data centre.</p></div>
  <div><div class="host-marks">${mark('aws','AWS')}${mark('azure','Microsoft Azure')}</div>
    <h3>Direct cloud connections</h3>
    <p>Give your team a familiar way to browse the files in your Amazon S3 buckets and Microsoft Azure Blob Storage containers.</p></div>
  <div><div class="host-marks">${mark('google-cloud','Google Cloud')}${mark('oracle','Oracle Cloud')}</div>
    <h3>Cloud file servers</h3>
    <p>Run the ShareSurface desktop app on a Windows virtual machine in Google Cloud or Oracle Cloud to share folders from that server.</p></div>
</div>`;

export const locations = `<section id="deployment" class="shell section location-story">
  <div class="heading-row"><div><p class="eyebrow">Storage choices</p><h2>Your storage, our cloud or both.</h2></div>
    <a class="arrow" href="/storage/">Compare storage options</a></div>
  <p class="location-lead">Choose from ${regionCount} regions in ${regions.length} countries for the files ShareSurface manages. Bring your existing storage into the same workspace so your team can work across locations without switching apps.</p>
  ${hosts}
  <a class="region-path" href="/storage/#regions"><span>${regions.map(([code])=>flag(code)).join('')}</span>Explore managed storage regions <span aria-hidden="true">→</span></a>
</section>`;
