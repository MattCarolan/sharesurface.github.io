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
    close.className = 'dismiss';
    close.setAttribute('aria-label', 'Close');
    close.textContent = '×';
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
