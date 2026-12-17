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
