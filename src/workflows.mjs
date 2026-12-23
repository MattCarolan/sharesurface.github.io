const icon = path => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
const assistant = icon('M10 4l2.2 6.3L18 13l-5.8 2.4L10 22l-2.3-6.6L2 13l5.7-2.7L10 4ZM19 2v6m-3-3h6');
const receipt = icon('M5 2l3 2 4-2 4 2 3-2v20l-3-2-4 2-4-2-3 2V2Zm4 6h6m-6 4h6m-6 4h3');
const lock = icon('M5 10h14v11H5V10Zm3 0V7a4 4 0 0 1 8 0v3m-4 4v3');
const file = icon('M5 2h9l5 5v15H5V2Zm9 0v6h5M9 12h6m-6 4h4');
const title = (art, text) => `<div class="wf-title"><h3>${art}${text}</h3><span>Example</span></div>`;

const ai = `${title(assistant,'Purchasing assistant')}
  <div class="wf-body">
    <div class="wf-line">
      <strong data-access>Approved · Read-only</strong>
      <button type="button" class="wf-quiet" data-revoke hidden>Revoke</button>
    </div>
    <fieldset disabled>
      <legend>Surfaces this assistant can read</legend>
      <label><input type="checkbox" checked>Purchasing policies</label>
      <label><input type="checkbox">Supplier terms</label>
    </fieldset>
    <div class="wf-line wf-actions" hidden>
      <span role="status" data-prompt></span>
      <button type="button" data-save>Save access</button>
    </div>
    <div class="wf-confirm" hidden>
      <strong>Revoke access for this assistant?</strong>
      <div class="wf-line">
        <button type="button" class="wf-quiet" data-cancel>Cancel</button>
        <button type="button" data-confirm>Revoke</button>
      </div>
    </div>
    <div class="wf-locked">${lock}Interviews.txt stays outside both Surfaces.</div>
  </div>
  <div class="wf-result" role="status" aria-atomic="true">
    <strong data-count>1 accessible file</strong>
    <ul>
      <li>${file}Purchase limits.txt</li>
      <li hidden>${file}Supplier terms.txt</li>
    </ul>
    <p data-limit>The assistant can also read new text files that match.</p>
  </div>`;

const rule = (label, key) => `<label>${label}
  <select name="${key}">
    <option value="off">Off</option>
    <option value="suggest" selected>Suggest</option>
    <option value="auto">Automatically ${key==='rename'?'rename':'tag'}</option>
  </select>
</label>`;

const automations = `${title(receipt,'Receipt upload')}
  <div class="wf-body">
    <div class="wf-scan">
      <div class="wf-paper" aria-hidden="true"><b>Juniper</b><i></i><i></i><i></i><span>$24.18</span></div>
      <div>
        <strong>IMG_4812.png</strong>
        <span>Juniper · 16 April 2026</span>
        <span>Paid $24.18 CAD</span>
      </div>
    </div>
    <fieldset class="wf-rules" disabled>
      <legend>Upload rules for this scan</legend>
      ${rule('Rename file','rename')}
      ${rule('Add tags','tagging')}
    </fieldset>
  </div>
  <div class="wf-result" role="status" aria-atomic="true">
    <strong data-name>Suggested filename</strong>
    <div class="wf-filename">${file}<span>2026-04-16-Juniper-Receipt.png</span></div>
    <div class="wf-tags"><span>Suggested tags</span> <b>Scan</b> <b>Receipt</b></div>
    <p>Uncertain matches need review. This example leaves your files unchanged.</p>
  </div>`;

export function workflowDemo(type) {
  if (type !== 'ai' && type !== 'automations') throw new Error('Unknown workflow');
  return `<div class="wf-sample" data-workflow="${type}">${type === 'ai' ? ai : automations}</div>`;
}
