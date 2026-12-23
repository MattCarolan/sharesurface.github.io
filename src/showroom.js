// Keep every feature description and link available when scripts are off.
for (const room of document.querySelectorAll('.showroom')) {
  const choices = [...room.querySelectorAll('button[data-show]')];
  function show(target) {
    for (const button of choices) {
      const selected = button === target;
      button.setAttribute('aria-expanded', String(selected));
      button.setAttribute('aria-disabled', String(selected));
      button.closest('article').querySelector('.story-about').hidden = !selected;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    }
  }
  for (const button of choices) {
    button.disabled = false;
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-expanded') === 'true') return;
      show(button);
      if (button.getBoundingClientRect().top < 0) button.scrollIntoView({block:'start'});
    });
  }
  show(choices[0]);
  room.classList.add('interactive');
}
