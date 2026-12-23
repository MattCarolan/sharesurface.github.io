const symbol = path => `<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
const history = symbol('M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2');
const shield = symbol('M12 2 3.5 5.5V11c0 5 4 9 8.5 11 4.5-2 8.5-6 8.5-11V5.5L12 2Z M8.5 12l2.5 2.5 5-5');
const document = symbol('M6 2h8l5 5v15H5V2h1Zm7 0v6h6M9 12h6m-6 4h4');
const lock = symbol('M6 10h12a2 2 0 0 1 2 2v8H4v-8a2 2 0 0 1 2-2Zm1 0V7a5 5 0 0 1 10 0v3m-5 4v2');
const times = ['08:30','09:00','09:30'];
const drawings = [
  ['Site plan.pdf', ['08:12','08:51','09:14']],
  ['Elevations.pdf', ['08:44','09:22']],
  ['Markups.pdf', ['09:26']]
];

export const recovery = `<div class="defence-example" data-recovery-example>
  <div class="defence-title"><h3>${history} Pier 4 drawings</h3><span>Example</span></div>
  <div class="defence-body">
    <fieldset disabled>
      <legend>Choose a time before the attack</legend>
      <div class="defence-track">
        ${times.map((time, i) => `<label><input type="radio" name="recovery-time" value="${time}"${i === times.length - 1 ? ' checked' : ''}><span>${time}</span></label>`).join('')}
        <span>09:40 <b>Attack</b></span>
      </div>
    </fieldset>
    <fieldset class="defence-files" disabled>
      <legend>Available versions</legend>
      ${drawings.map(([name, saves]) => `<label>
        <input type="checkbox" checked data-saves="${saves.join(' ')}" aria-label="Restore ${name}">
        <span>${name}</span><span>Saved ${saves.at(-1)}</span>
      </label>`).join('')}
    </fieldset>
  </div>
  <div class="defence-outcome" hidden>
    <p role="status" aria-atomic="true"></p>
    <button type="button">Restore sample files</button>
  </div>
</div>`;

const security = `<div class="defence-example" data-policy-example>
  <div class="defence-title"><h3>${shield} Security Center</h3><span>Example</span></div>
  <div class="defence-body">
    <fieldset class="defence-policy" disabled>
      <legend>Data loss prevention</legend>
      <div>
        <label><input class="sr-only" type="radio" name="sample-policy" value="audit"><span>Audit only</span></label>
        <label><input class="sr-only" type="radio" name="sample-policy" value="block" checked><span>Block</span></label>
      </div>
    </fieldset>
    <div class="defence-link">
      <strong>Matter 17</strong><span>External link for counsel</span>
    </div>
    <div class="defence-record">${document} Exhibit index.csv</div>
    <div class="defence-record">${lock} Case notes.txt <b>Restricted</b></div>
    <details>
      <summary>View sample audit history</summary>
      <ol>
        <li><time>10:05</time> Sam created a link for outside counsel.</li>
        <li><time>10:12</time> Priya marked the case notes as Restricted.</li>
        <li><time>10:15</time> Priya switched the policy to Block.</li>
      </ol>
    </details>
  </div>
  <div class="defence-outcome defence-blocked" role="status" aria-atomic="true">
    <p><strong>Link blocked.</strong> Counsel can’t open either file through this link. Earlier downloads remain on their devices.</p>
  </div>
</div>`;

export const defence = `<section class="defence" aria-label="Workspace protection">
  <div class="shell">
    <article class="defence-row" data-highlight="ransomware">
      <div class="defence-copy">
        <p class="eyebrow">Ransomware protection</p>
        <h2>Recover your files after an attack.</h2>
        <p>Imagine ransomware hits an architecture firm just before a deadline. Step back to a point before the damage, check the available drawings and restore the ones you trust.</p>
        <p>Recover available versions from ShareSurface storage, your own cloud or a connected computer or server.</p>
        <a class="arrow" href="/features/ransomware/">See how recovery works</a>
      </div>
      ${recovery}
    </article>
    <article class="defence-row" data-highlight="security">
      <div class="defence-copy">
        <p class="eyebrow">Enterprise security</p>
        <h2>Keep case notes inside the firm.</h2>
        <p>Your firm shares an exhibit index with outside counsel. A case note marked Restricted matches the same Surface. See how Block protects the whole link, then compare Audit only.</p>
        <p>Let staff use single sign-on and manage workspace membership automatically with SCIM. Set data loss prevention policies, limit sharing to approved domains and export audit history.</p>
        <a class="arrow" href="/security/center/">Explore the Security Center</a>
        <a class="arrow" href="/trust/">Review the Trust Center</a>
        <a class="arrow" download href="/trust/security-questionnaire.csv">Security questionnaire (CSV)</a>
      </div>
      ${security}
    </article>
  </div>
</section>`;
