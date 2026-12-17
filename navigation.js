'use strict';

const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-navigation');
const narrow = matchMedia('(max-width: 1080px)');
function showMenu(open) {
  menu.hidden = !narrow.matches;
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = narrow.matches && !open;
}
showMenu(false);
narrow.addEventListener('change', () => showMenu(false));
menu.addEventListener('click', () => {
  showMenu(nav.hidden);
  if (!nav.hidden) nav.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (narrow.matches && !menu.contains(event.target) && (!nav.contains(event.target) || event.target.closest('a'))) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    showMenu(false);
    menu.focus();
  }
});
document.querySelectorAll('.file-table').forEach(form => {
  const inputs = [...form.querySelectorAll('input')];
  inputs.forEach(input => { input.disabled = false; });
  const reset = form.querySelector('button');
  reset.hidden = false;
  function update() {
    const files = inputs.filter(input => input.checked).map(input => input.value);
    form.querySelector('[role=status]').textContent = files.length ? files.join(' · ') : 'No files match both tags. The link is still the same.';
  }
  form.addEventListener('change', update);
  form.addEventListener('reset', event => {
    event.preventDefault();
    inputs.forEach(input => { input.checked = input.defaultChecked; });
    update();
  });
  update();
});

for (const link of document.querySelectorAll('.enlarge')) {
  link.addEventListener('click', event => {
    if (!window.HTMLDialogElement || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const dialog = document.createElement('dialog');
    dialog.setAttribute('aria-label', link.getAttribute('aria-label'));
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'button';
    close.textContent = 'Close';
    dialog.append(close, link.querySelector('img').cloneNode());
    document.body.append(dialog);
    dialog.addEventListener('close', () => { dialog.remove(); link.focus({ preventScroll: true }); });
    dialog.addEventListener('click', e => { if (e.target === dialog || e.target === close) dialog.close(); });
    dialog.showModal();
  });
}

// The underlying links also work without the dialog API or JavaScript.
for (const trigger of document.querySelectorAll('[data-modal]')) {
  const popup = document.getElementById(trigger.dataset.modal);
  if (!popup?.showModal) continue;
  const video = popup.querySelector('video');
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', popup.id);
  trigger.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    popup.showModal();
    popup.scrollTop = 0;
    video?.play().catch(() => { /* Native playback controls remain available. */ });
  });
  const stopPlayback = () => {
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };
  popup.addEventListener('cancel', stopPlayback);
  popup.addEventListener('click', event => {
    const { top, left, bottom, right } = popup.getBoundingClientRect();
    const backdrop = event.target === popup &&
      (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom);
    if (backdrop || event.target.closest('.dismiss, a')) {
      stopPlayback();
      popup.close();
    }
  });
}

function openLinkedDetail() {
  const row = document.getElementById(location.hash.slice(1));
  if (row?.matches('.folds details')) row.open = true;
}
openLinkedDetail();
window.addEventListener('hashchange', openLinkedDetail);

// Keep every footer link available without scripts and collapse groups on phones.
const phone = matchMedia('(max-width: 590px)');
for (const group of document.querySelectorAll('.footer-top nav')) {
  const heading = group.querySelector('strong');
  const links = [...group.querySelectorAll('a')];
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = heading.textContent;
  details.append(summary);
  function layoutFooter() {
    if (phone.matches) {
      details.append(...links);
      group.replaceChildren(details);
      if (links.some(link => link.id && '#' + link.id === location.hash)) details.open = true;
    } else group.replaceChildren(heading, ...links);
  }
  phone.addEventListener('change', layoutFooter);
  layoutFooter();
}

document.querySelectorAll('.faq-explorer').forEach(root => {
  const input = root.querySelector('input[type="search"]');
  const filters = [...root.querySelectorAll('[data-filter]')];
  const heading = root.querySelector('.faq-summary h2');
  const count = root.querySelector('[role="status"]');
  const empty = root.querySelector('.faq-empty');
  const words = text => text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const fillers = new Set(words('a an are can do does for how i in is it my of on the to what when where you'));
  const aliases = {
    pricing: 'price pricing fees payment charge how much',
    access: 'signup login join registration access apply approval',
    'post-quantum': 'security encryption quantum computing cryptography TLS 1.3 X25519 ML-KEM-768 X25519MLKEM768 PQC',
    signing: 'esign esignature signatures sign signature',
    'find-files': 'smart search find discover filename full text',
    editing: 'collaboration word excel docs editing',
    automations: 'automate automation auto tagging',
    files: 'storage location hosting',
    clients: 'guest access sharing',
    offline: 'offline',
    'ai-access': 'AI MCP',
    encryption: 'privacy encryption keys',
    regions: 'privacy countries residency'
  };
  const rows = [...root.querySelectorAll('details')].map(row => {
    const topic = filters.find(button => button.dataset.filter === row.dataset.topic);
    return { row, topic, tokens: words(row.textContent + ' ' + (aliases[row.id] || '')) };
  });
  let selected = filters[0];

  function update() {
    const terms = words(input.value.replace(/\bhow much\b/i, 'cost')).filter(term => !fillers.has(term));
    let matches = 0;
    for (const { row, topic, tokens } of rows) {
      const inTopic = selected === filters[0] || selected === topic;
      const found = terms.every(term => tokens.some(word => word.startsWith(term)));
      row.hidden = !inTopic || !found;
      if (!row.hidden) matches++;
    }
    filters.forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
    heading.textContent = selected.textContent;
    count.textContent = matches === 1 ? '1 answer' : matches + ' answers';
    empty.hidden = matches !== 0;
  }

  filters.forEach(button => button.addEventListener('click', () => {
    selected = button;
    update();
  }));
  input.addEventListener('input', update);
  empty.querySelector('button').addEventListener('click', () => {
    selected = filters[0];
    input.value = '';
    update();
    input.focus();
  });
  function openLinkedAnswer() {
    const fragment = location.hash.slice(1);
    const target = fragment === 'invitation' ? 'access' : fragment === 'aws' ? 'cloud-account' : fragment;
    const match = rows.find(({ row }) => row.id === target);
    if (!match) return;
    selected = filters[0];
    input.value = '';
    update();
    match.row.open = true;
    match.row.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  root.querySelector('.faq-search').hidden = false;
  root.querySelector('.faq-filters').hidden = false;
  update();
  openLinkedAnswer();
  window.addEventListener('hashchange', openLinkedAnswer);
});

// Without scripting every note and its source stay visible below the feature.
for (const section of document.querySelectorAll('.comparison')) {
  section.querySelector('.matrix-guide span').hidden = false;
  for (const label of section.querySelectorAll('[data-notes]')) {
    const notes = document.getElementById(label.dataset.notes);
    const row = label.closest('tr');
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.setAttribute('aria-controls', notes.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = label.textContent;
    label.replaceWith(toggle);
    notes.hidden = true;
    row.addEventListener('click', () => {
      notes.hidden = !notes.hidden;
      toggle.setAttribute('aria-expanded', String(!notes.hidden));
    });
  }

  const controls = section.querySelector('.matrix-controls');
  if (!controls) continue;
  const view = section.querySelector('.matrix-view');
  const headings = [...view.querySelectorAll('thead th')].slice(2);
  const [prev, next] = controls.querySelectorAll('button');
  const status = controls.querySelector('[role="status"]');
  const notes = [...view.querySelectorAll('.notes-row dl')];
  let index = 0;
  function reflectPosition() {
    const width = headings[0].getBoundingClientRect().width;
    const visible = Math.max(1, Math.round((view.clientWidth - headings[0].offsetLeft) / width));
    index = Math.round(view.scrollLeft / width);
    controls.hidden = view.scrollWidth <= view.clientWidth + 1;
    prev.disabled = index === 0;
    next.disabled = index + visible >= headings.length;
    const range = visible > 1 ? `${index+1}–${Math.min(index+visible,headings.length)}` : String(index+1);
    const text = range + ' of ' + headings.length;
    if (status.textContent === text) return;
    status.textContent = text;
    // Keep the expanded sources in step with the columns on small screens.
    for (const list of notes) {
      [...list.children].slice(1).forEach((note, i) => {
        note.hidden = i < index || i >= index + visible;
      });
    }
  }
  function move(step) {
    view.scrollTo({left:(index + step) * headings[0].getBoundingClientRect().width,
      behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  view.addEventListener('scroll', reflectPosition, { passive:true });
  new ResizeObserver(reflectPosition).observe(view);
  reflectPosition();
}
