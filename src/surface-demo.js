// Work only with the example's own files and rules, never the visitor's data.
for (const sample of document.querySelectorAll('.surface-example')) {
  const required = [...sample.querySelectorAll('.surface-rule .file-tag')];
  const files = [...sample.querySelectorAll('.source-file')].map(row => ({
    name: row.querySelector('.file-name').textContent,
    icon: row.querySelector('.file-type'),
    labels: row.querySelector('.tags-on-file'),
    edit: row.querySelector('.edit-tags'),
    initial: [...row.querySelectorAll('.file-tag')].map(el => el.textContent)
  }));
  const choices = required.map(chip => chip.textContent);
  const output = sample.querySelector('.client-output');
  const hint = sample.querySelector('.file-hint');
  const initialHint = hint.cloneNode(true);
  const reset = sample.querySelector('.start-over');
  const editor = sample.querySelector('.tag-editor');
  const input = editor.querySelector('input');
  const compare = sample.querySelector('.freeze-compare');
  const matches = tags => required.every(chip => tags.has(chip.textContent));
  const matchingFiles = () => files.filter(file => matches(file.tags));
  let editing, draft, frozen;

  function updatePortal() {
    const visible = matchingFiles();
    output.replaceChildren();
    for (const file of visible) {
      const row = document.createElement('div');
      row.append(file.icon.cloneNode(true), file.name);
      output.append(row);
    }
    if (!visible.length) output.textContent = 'No files match both tags.';
    if (compare) compare.querySelector('button').disabled = !visible.length && !frozen;
  }

  function renderTags(file) {
    file.labels.replaceChildren();
    for (const text of file.tags) {
      const index = choices.indexOf(text);
      const tag = required[index]?.cloneNode(true) || document.createElement('span');
      tag.classList.add('file-tag');
      tag.textContent = text;
      file.labels.append(tag);
    }
    if (!file.tags.size) file.labels.textContent = 'No tags';
  }

  // File tags in the app are comma-separated, suggested from the catalogue
  // and matched without regard to case. Keep unsaved changes inside the dialog.
  function renderEditor() {
    const catalogue = new Set([...choices, ...files.flatMap(file => [...file.tags])]);
    const byKey = new Map([...catalogue].map(tag => [tag.toLowerCase(), tag]));
    const unique = new Map();
    for (const raw of input.value.split(',')) {
      const label = raw.trim().normalize('NFC');
      const key = label.toLowerCase();
      if (label && !unique.has(key)) unique.set(key, byKey.get(key) || label);
    }
    draft = new Set(unique.values());
    const invalid = draft.size > 12 || [...draft].some(tag => tag.length > 48);
    input.setCustomValidity(invalid ? 'Use up to 12 tags, with at most 48 characters each.' : '');
    const available = editor.querySelector('.available-tags');
    available.replaceChildren();
    for (const text of catalogue) {
      if (draft.has(text)) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', 'Add ' + text);
      button.textContent = text;
      button.addEventListener('click', () => {
        input.value = [...draft, text].join(', ');
        renderEditor();
        input.focus();
      });
      available.append(button);
    }
    available.parentElement.hidden = !available.childElementCount;
    editor.querySelector('.match-note').textContent = matches(draft)
      ? 'Both tags match. This file will appear in the shared Surface.'
      : 'This Surface includes files tagged with both ' + choices[0] + ' and ' + choices[1] + '.';
  }

  input.addEventListener('input', renderEditor);
  for (const file of files) {
    file.edit.hidden = false;
    file.edit.addEventListener('click', () => {
      editing = file;
      input.value = [...file.tags].join(', ');
      editor.querySelector('.editing-file').textContent = file.name;
      renderEditor();
      editor.showModal();
      input.setSelectionRange(input.value.length, input.value.length);
    });
  }
  editor.querySelector('[value=cancel]').addEventListener('click', () => editor.close());
  editor.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    editing.tags = draft;
    renderTags(editing);
    updatePortal();
    hint.textContent = editing.name + (matches(draft) ? ' matches both tags.' : ' is outside this Surface.');
    editor.close();
  });

  function clearFrozen() {
    frozen = null;
    if (!compare) return;
    const button = compare.querySelector('button');
    button.setAttribute('aria-pressed', 'false');
    button.textContent = 'Compare a frozen selection';
    compare.querySelector('p').textContent = 'See how a separate invitation keeps the versions selected now.';
  }
  if (compare) {
    compare.hidden = false;
    compare.querySelector('button').addEventListener('click', event => {
      if (frozen) clearFrozen();
      else {
        frozen = matchingFiles().map(file => file.name);
        event.currentTarget.setAttribute('aria-pressed', 'true');
        event.currentTarget.textContent = 'End comparison';
        compare.querySelector('p').textContent = 'Frozen on ' + freezeTime() + ' · ' + frozen.join(' · ') +
          '. Changing tags updates the live Surface only. Replacing or deleting a selected file makes its frozen version unavailable.';
      }
    });
  }

  function startOver() {
    for (const file of files) {
      file.tags = new Set(file.initial);
      renderTags(file);
    }
    clearFrozen();
    updatePortal();
    hint.replaceChildren(...initialHint.cloneNode(true).childNodes);
    const defaultBrand = sample.querySelector('.brand-choices input[checked]');
    defaultBrand.checked = true;
    sample.dataset.colour = defaultBrand.value;
  }
  reset.hidden = false;
  reset.addEventListener('click', startOver);
  startOver();
}
