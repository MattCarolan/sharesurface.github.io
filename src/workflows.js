// Each example starts with a fictional assistant that the owner already approved.
for (const demo of document.querySelectorAll('[data-workflow="ai"]')) {
  const get = selector => demo.querySelector(selector);
  const surfaces = get('fieldset');
  const choices = [...surfaces.querySelectorAll('input')];
  const files = [...demo.querySelectorAll('li')];
  const actions = get('.wf-actions');
  const save = get('[data-save]');
  const revoke = get('[data-revoke]');
  const confirmation = get('.wf-confirm');
  const cancel = get('[data-cancel]');
  const note = get('[data-limit]');
  const activeNote = note.textContent;
  let revoked = false;

  function describeSelection() {
    const empty = !choices.some(input => input.checked);
    const changed = choices.some((input, i) => input.checked !== !files[i].hidden);
    save.disabled = empty || !changed;
    get('[data-prompt]').textContent = empty ? 'Choose at least one Surface.'
      : changed ? 'Save to update the file list.' : choices[1].checked ? 'Change access to try again.' : 'Try adding Supplier terms.';
  }

  function showFiles() {
    const count = choices.filter(input => input.checked).length;
    get('[data-count]').textContent = count === 1 ? '1 accessible file' : count + ' accessible files';
    files.forEach((row, i) => { row.hidden = !choices[i].checked; });
    describeSelection();
  }

  function confirmAccess(show) {
    confirmation.hidden = !show;
    actions.hidden = show || revoked;
    surfaces.disabled = show || revoked;
    revoke.hidden = show;
  }

  function setRevoked(value) {
    revoked = value;
    choices.forEach(input => { input.checked = !revoked && input.defaultChecked; });
    get('[data-access]').textContent = revoked ? 'Access revoked' : 'Approved · Read-only';
    revoke.textContent = revoked ? 'Reset example' : 'Revoke';
    note.textContent = revoked
      ? 'This connection now blocks new reads. The provider may retain text it already received.'
      : activeNote;
    confirmAccess(false);
    showFiles();
  }

  surfaces.addEventListener('change', describeSelection);
  save.addEventListener('click', showFiles);
  revoke.addEventListener('click', () => {
    if (revoked) return setRevoked(false);
    confirmAccess(true);
    cancel.focus();
  });
  cancel.addEventListener('click', () => {
    confirmAccess(false);
    revoke.focus();
  });
  get('[data-confirm]').addEventListener('click', () => {
    setRevoked(true);
    revoke.focus();
  });
  setRevoked(false);
}

// The receipt is a fixed, high-confidence sample. No documents leave the page.
for (const demo of document.querySelectorAll('[data-workflow="automations"]')) {
  const options = demo.querySelector('fieldset');
  const name = demo.querySelector('.wf-filename span');
  const suggestion = name.textContent;
  const tags = demo.querySelector('.wf-tags');
  function showRule() {
    const rename = options.querySelector('[name=rename]').value;
    const tagging = options.querySelector('[name=tagging]').value;
    name.textContent = rename === 'off' ? 'IMG_4812.png' : suggestion;
    demo.querySelector('[data-name]').textContent = {
      off:'Original filename', suggest:'Suggested filename', auto:'Automatic filename'
    }[rename];
    tags.querySelector('span').textContent = {
      off:'No tags added', suggest:'Suggested tags', auto:'Automatic tags'
    }[tagging];
    for (const tag of tags.querySelectorAll('b')) tag.hidden = tagging === 'off';
  }
  options.disabled = false;
  options.addEventListener('change', showRule);
  showRule();
}
