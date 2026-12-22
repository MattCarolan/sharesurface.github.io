// All changes stay within the two examples, including the simulated restore.
for (const demo of document.querySelectorAll('[data-recovery-example]')) {
  const times = demo.querySelector('[name="recovery-time"]').closest('fieldset');
  const files = demo.querySelector('.defence-files');
  const boxes = [...files.querySelectorAll('[data-saves]')];
  const outcome = demo.querySelector('.defence-outcome');
  const status = outcome.querySelector('[role=status]');
  const action = outcome.querySelector('button');
  const selected = () => boxes.filter(box => box.checked);

  function countFiles() {
    const count = selected().length;
    status.textContent = count ? count + (count === 1 ? ' file selected' : ' files selected') : 'Choose a file to restore.';
    action.disabled = !count;
  }

  function showVersions() {
    const time = times.querySelector(':checked').value;
    for (const box of boxes) {
      const version = box.dataset.saves.split(' ').filter(save => save <= time).at(-1);
      box.disabled = !version;
      box.checked = !!version;
      box.parentElement.lastElementChild.textContent = version ? 'Saved ' + version : 'No version';
    }
    countFiles();
  }

  function start() {
    times.disabled = files.disabled = false;
    times.querySelector('input[checked]').checked = true;
    action.textContent = 'Restore sample files';
    showVersions();
  }

  times.addEventListener('change', showVersions);
  files.addEventListener('change', countFiles);
  action.addEventListener('click', () => {
    if (files.disabled) return start();
    const count = selected().length;
    times.disabled = files.disabled = true;
    status.textContent = count + (count === 1 ? ' sample file restored.' : ' sample files restored.');
    action.textContent = 'Reset example';
  });
  start();
  outcome.hidden = false;
}

for (const demo of document.querySelectorAll('[data-policy-example]')) {
  const policy = demo.querySelector('fieldset');
  const event = demo.querySelector('li:last-child');
  const outcome = demo.querySelector('.defence-outcome');
  const audit = outcome.querySelector('p').cloneNode(true);
  function showPolicy() {
    const block = policy.querySelector(':checked').value === 'block';
    event.hidden = !block;
    outcome.classList.toggle('defence-blocked', block);
    if (!block) return outcome.replaceChildren(audit);
    const result = document.createElement('p');
    const state = document.createElement('strong');
    state.textContent = 'Link blocked. ';
    result.append(state, 'Counsel can’t open either file through this link. Earlier downloads remain on their devices.');
    outcome.replaceChildren(result);
  }
  policy.disabled = false;
  policy.addEventListener('change', showPolicy);
  showPolicy();
}
