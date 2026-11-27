const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-navigation');

if (toggle && navigation) {
  const mobile = window.matchMedia('(max-width: 900px)');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    navigation.hidden = mobile.matches && !open;
  }

  function updateLayout() {
    toggle.hidden = !mobile.matches;
    navigation.classList.toggle('js-menu', mobile.matches);
    setMenu(false);
  }

  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  navigation.addEventListener('click', (event) => {
    if (mobile.matches && event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });

  mobile.addEventListener('change', updateLayout);
  updateLayout();
}
