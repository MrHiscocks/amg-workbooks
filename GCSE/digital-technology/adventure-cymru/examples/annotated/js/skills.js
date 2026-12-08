(() => {
  const toolbar = document.querySelector('#skills-toolbar');
  const menu = document.querySelector('#skills-menu');
  const overlay = document.querySelector('#skills-markers');
  const drawer = document.querySelector('#skills-drawer');
  const close = document.querySelector('#skills-close');
  const toggle = document.querySelector('#skills-toggle');
  const controls = [...document.querySelectorAll('[data-open]')];
  const markers = [...overlay.querySelectorAll('[data-open]')].map(button => {
    const target = document.querySelector(button.dataset.target);
    const anchor = button.dataset.anchor ? document.querySelector(button.dataset.anchor) : target;
    return { button, target, anchor };
  });
  let activeNote;
  let highlighted;
  let opener;
  let pendingFrame;

  document.body.prepend(toolbar);
  toolbar.hidden = false;
  overlay.hidden = false;

  function placeMarkers() {
    if (overlay.hidden) return;
    for (const { button, anchor } of markers) {
      if (!anchor) continue;
      const rect = anchor.getBoundingClientRect();
      const preferred = rect.left + rect.width * Number(button.dataset.x) - button.offsetWidth / 2;
      const max = document.documentElement.clientWidth - button.offsetWidth - 5;
      button.style.left = `${Math.min(max, Math.max(5, preferred))}px`;
      button.style.top = `${window.scrollY + rect.top + Number(button.dataset.y)}px`;
    }
  }

  function schedulePlacement() {
    if (pendingFrame) return;
    pendingFrame = requestAnimationFrame(() => {
      placeMarkers();
      pendingFrame = undefined;
    });
  }

  function setExpanded(id) {
    for (const control of controls) {
      control.setAttribute('aria-expanded', String(control.dataset.open === id));
    }
  }

  function showNote(id, source) {
    const nextNote = document.querySelector(`[data-note="${id}"]`);
    if (!nextNote) return;
    if (activeNote) activeNote.hidden = true;
    if (highlighted) highlighted.classList.remove('skills-highlight');
    opener = source?.closest('.skills-menu') ? menu.querySelector('summary') : source;
    menu.open = false;
    activeNote = nextNote;
    activeNote.hidden = false;
    drawer.hidden = false;
    drawer.scrollTop = 0;
    setExpanded(id);

    const match = markers.find(({ button }) => button.dataset.open === id);
    highlighted = match?.target;
    if (highlighted) {
      highlighted.classList.add('skills-highlight');
      const rect = match.anchor.getBoundingClientRect();
      const barBottom = toolbar.getBoundingClientRect().bottom;
      const panelTop = drawer.getBoundingClientRect().top;
      if (rect.top < barBottom + 22 || rect.top + 46 > panelTop) {
        window.scrollTo(0, Math.max(0, window.scrollY + rect.top - toolbar.offsetHeight - 45));
      }
    }
    activeNote.querySelector('h2').focus({ preventScroll: true });
  }

  function closeNote() {
    if (drawer.hidden) return;
    if (highlighted) highlighted.classList.remove('skills-highlight');
    drawer.hidden = true;
    setExpanded();
    (opener || menu.querySelector('summary')).focus({ preventScroll: true });
  }

  for (const control of controls) {
    control.addEventListener('click', () => showNote(control.dataset.open, control));
  }
  close.addEventListener('click', closeNote);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeNote();
  });
  document.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  toggle.addEventListener('click', () => {
    overlay.hidden = !overlay.hidden;
    toggle.textContent = overlay.hidden ? 'Show markers' : 'Hide markers';
    toggle.setAttribute('aria-pressed', String(!overlay.hidden));
    closeNote();
    toggle.focus({ preventScroll: true });
    schedulePlacement();
  });

  window.addEventListener('resize', schedulePlacement);
  window.addEventListener('load', schedulePlacement);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(schedulePlacement);
    observer.observe(document.body);
    for (const { anchor } of markers) if (anchor) observer.observe(anchor);
  }
  placeMarkers();
  function openLinkedSkill() {
    const linked = window.location.hash.match(/^#skill-(\d{2})$/);
    if (linked) showNote(linked[1]);
  }
  window.addEventListener('hashchange', openLinkedSkill);
  openLinkedSkill();
})();
