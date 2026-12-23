// Each illustration starts with a live invitation. Changing file tags never sends an invitation.
const mark = '<svg aria-hidden="true" viewBox="0 0 40 40" width="31" height="31" fill="currentColor"><path d="M1 34 18 5l5 9-12 20Zm14 0 10-17 10 17H25l-2-4-2 4Z"/></svg>';
const tagIcon = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 3h10l9 9-10 10-9-9Z"/><circle cx="8" cy="8" r="1.5"/></svg>';
const fileIcon = name => {
  const type = name.split('.').pop().slice(0, 3).toLowerCase();
  return `<i aria-hidden="true" class="file-type ${type}">${type.toUpperCase()}</i>`;
};
export const brandChoices = `<fieldset class="brand-choices" hidden>
  <legend class="sr-only">Choose a colour for this sample portal</legend>
  <span aria-hidden="true">Try a brand colour</span>
  ${['teal','indigo','plum'].map((colour,i)=>`<label><input class="sr-only" type="radio" name="brand" value="${colour}" aria-label="${colour}"${i===0?' checked':''}><span data-colour="${colour}"><svg aria-hidden="true" viewBox="0 0 20 20" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.6"><path d="m4 10 4 4 8-8"/></svg></span></label>`).join('')}
</fieldset>`;

export function surfaceDemo({slug,project,tag,set,files,brand,audienceLabel}, {freeze = false} = {}) {
  const chip = (text, type) => `<span class="file-tag ${type}">${text}</span>`;
  const revision = slug === 'architecture-engineering';
  const recipient = revision ? 'the ' + audienceLabel.toLowerCase()
    : slug === 'financial-advisors' ? 'the ' + audienceLabel : audienceLabel;
  const prompt = revision
    ? `Remove <b>${tag}</b> from <b>${files[0]}</b>, then add it to <b>${files[1]}</b>.`
    : `Add <b>${tag}</b> to <b>${files[1]}</b> to show it on the same link.`;
  return `<div class="surface-example" data-colour="teal" data-case="${slug}" data-recipient="${recipient}" role="group" aria-label="${set} example with sample cloud files">
    <div class="surface-summary">
      <div><span class="live-label">Live Surface</span><strong>${set}</strong></div>
      <span class="live-audience">Shared with ${recipient}</span>
    </div>
    <div class="try-tags">
      <div class="file-hint" role="status" aria-atomic="true">${prompt}</div>
      <button class="start-over" type="button" hidden>Reset example</button>
    </div>
    <div class="surface-panes">
      <div class="source-files">
        <div class="source-title"><strong>Team Surface</strong><span class="team-count">${files.length} files</span></div>
        <div class="team-rule">Matches ${chip(project,'project-tag')}</div>
        ${files.map((file,i)=>`<div class="source-file"${i === (revision ? 0 : 1) ? ' data-target' : ''}>
          ${fileIcon(file)}<div><span class="file-name">${file}</span>
          <div class="tags-on-file">${chip(project,'project-tag')}${i===0?chip(tag,'topic-tag'):''}</div>
          <span class="outside-team" hidden>Outside both Surfaces</span></div>
          <button type="button" class="edit-tags" aria-label="Edit tags for ${file}" aria-haspopup="dialog" hidden>${tagIcon}<span>Edit tags</span></button>
        </div>`).join('')}
      </div>
      <div class="client-files">
        <div class="portal-banner">${mark}<strong>${brand}</strong></div>
        <div class="client-list">
          <strong>${audienceLabel}’s Surface</strong>
          <div class="surface-rule">Matches ${chip(project,'project-tag')} <span>+</span> ${chip(tag,'topic-tag')}</div>
          <div class="client-output" role="status" aria-live="polite" aria-atomic="true">
            <div>${fileIcon(files[0])}${files[0]}</div>
          </div>
          <span class="link-state">Same link. Updated on refresh.</span>
        </div>
      </div>
    </div>
    <div class="example-foot">
      <span class="original-note">One original can appear in both Surfaces.</span>
      ${brandChoices}
    </div>
${freeze ? `<div class="freeze-compare" hidden><button type="button" aria-pressed="false">Compare a frozen selection</button>
      <p role="status">See how a separate invitation keeps the versions selected now.</p></div>` : ''}
    <dialog class="tag-editor" aria-label="Edit file tags">
      <form method="dialog">
        <h3>Edit tags</h3><p class="editing-file"></p>
        <label class="editor-caption">Tags<input type="text" autocomplete="off" spellcheck="false" aria-describedby="tag-tip"></label>
        <p id="tag-tip">Separate tags with commas. Leave the field empty to remove all tags.</p>
        <div class="tag-suggestions"><p class="editor-caption">Existing tags</p><div class="available-tags"></div></div>
        <p class="match-note" role="status"></p>
        <div class="actions"><button value="cancel" type="button">Cancel</button><button class="button" value="save">Save tags</button></div>
      </form>
    </dialog>
    <noscript>${files[0]} has both tags. Adding ${tag} to ${files[1]} would include it when ${recipient} refreshes the Surface.</noscript>
  </div>`;
}
