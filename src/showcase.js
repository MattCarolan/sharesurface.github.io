const freezeTime = () => new Date().toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'long' });
for (const palette of document.querySelectorAll('.brand-choices')) {
  const studio = palette.closest('[data-colour]');
  palette.hidden = false;
  const changeColour = () => { studio.dataset.colour = palette.querySelector(':checked').value; };
  palette.addEventListener('change', changeColour);
  changeColour();
}

for (const form of document.querySelectorAll('.invitation')) {
  const { type, key, expiry, watermark, download } = form.elements;
  const copy = form.querySelector('.sample-result');
  let frozenAt;
  function describeAccess() {
    download.disabled = watermark.checked;
    if (watermark.checked) download.checked = false;
    const signIn = key.checked ? 'an email code and a passkey' : 'an email code';
    if (type.value === 'snapshot') frozenAt ??= freezeTime();
    else frozenAt = undefined;
    const selection = frozenAt ? 'only the versions selected on ' + frozenAt : 'current and future matches';
    const permission = watermark.checked ? 'Supported pages show their email address. Downloads are off.'
      : download.checked ? 'They can download and keep copies.' : 'They can view files in the browser only.';
    copy.textContent = 'For ' + expiry.value + ', recipients can use ' + signIn + ' to open ' + selection + '. ' + permission;
  }
  form.hidden = false;
  form.addEventListener('change', describeAccess);
  form.addEventListener('reset', () => setTimeout(describeAccess, 0));
  form.addEventListener('submit', event => event.preventDefault());
  describeAccess();
}

for (const catalogue of document.querySelectorAll('.feature-directory')) {
  const bar = catalogue.querySelector('.find-feature');
  const search = bar.querySelector('input');
  const count = bar.querySelector('[role=status]');
  const empty = catalogue.querySelector('.feature-empty');
  const groups = [...catalogue.querySelectorAll('#feature-results section')];
  const items = [...catalogue.querySelectorAll('#feature-results a')];
  const aliases = {
    'cloud-storage':'amazon s3 aws azure blob server storage region hosting',
    sync:'desktop windows mac offline pins',
    protection:'enterprise security center centre encryption retention legal holds remote wipe dlp sso scim audit mfa',
    portals:'branding logo colour color client',
    sharing:'email verification watermark passkey expiry snapshot frozen freeze point in time access history',
    sign:'e-signature esign signing',
    ai:'mcp assistant artificial intelligence',
    automations:'ocr scan route email rules',
    receipts:'ocr email forwarding',
    onedrive:'microsoft one drive migrate import schedule',
    'google-drive':'migrate import schedule',
    recovery:'restore trash rollback versions',
    ransomware:'recover restore incident',
    surfaces:'windows file explorer folders',
    collaboration:'comments coediting',
    search:'discover search'
  };
  const words = text => text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const entries = items.map(item => {
    const key = item.pathname.split('/')[2];
    const visible = [...item.children].map(el => el.textContent);
    return [item, words([...visible, aliases[key] || ''].join(' '))];
  });
  function filter() {
    const terms = words(search.value);
    let total = 0;
    for (const [item, tokens] of entries) {
      item.hidden = !terms.every(term => tokens.some(word => word.startsWith(term)));
      if (!item.hidden) total++;
    }
    for (const section of groups) section.hidden = !section.querySelector('a:not([hidden])');
    count.textContent = total + (total === 1 ? ' feature' : ' features');
    empty.hidden = total > 0;
  }
  bar.hidden = false;
  empty.querySelector('button').addEventListener('click', () => {
    search.value = '';
    filter();
    search.focus();
  });
  search.addEventListener('input', filter);
  filter();
}
