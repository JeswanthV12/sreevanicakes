(() => {
  const navToggle = document.querySelector('.nav-toggle');
  const navigation = document.querySelector('.site-nav');

  const closeNavigation = () => {
    if (!navToggle || !navigation) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
    document.body.classList.remove('nav-open');
  };

  if (navToggle && navigation) {
    navToggle.addEventListener('click', () => {
      const willOpen = navToggle.getAttribute('aria-expanded') !== 'true';
      navToggle.setAttribute('aria-expanded', String(willOpen));
      navToggle.setAttribute('aria-label', willOpen ? 'Close navigation' : 'Open navigation');
      navigation.classList.toggle('is-open', willOpen);
      document.body.classList.toggle('nav-open', willOpen);
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNavigation);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) closeNavigation();
    });
  }

  document.querySelectorAll('[data-current-year]').forEach((year) => {
    year.textContent = new Date().getFullYear();
  });

  const galleryItems = Array.from(document.querySelectorAll('[data-gallery-item]'));
  const dialog = document.querySelector('[data-gallery-dialog]');

  if (!galleryItems.length || !dialog) return;

  const dialogImage = dialog.querySelector('[data-gallery-image]');
  const dialogCaption = dialog.querySelector('[data-gallery-caption]');
  const dialogCount = dialog.querySelector('[data-gallery-count]');
  const closeButton = dialog.querySelector('[data-gallery-close]');
  const previousButton = dialog.querySelector('[data-gallery-previous]');
  const nextButton = dialog.querySelector('[data-gallery-next]');
  let currentIndex = 0;
  let lastTrigger = null;

  const updateDialog = (index) => {
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIndex];
    dialogImage.src = item.dataset.full;
    dialogImage.alt = item.dataset.alt;
    dialogCaption.textContent = item.dataset.title;
    dialogCount.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
  };

  const openDialog = (index, trigger) => {
    lastTrigger = trigger;
    updateDialog(index);
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    closeButton.focus();
  };

  const closeDialog = () => {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      lastTrigger?.focus();
    }
  };

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openDialog(index, item));
  });

  closeButton.addEventListener('click', closeDialog);
  previousButton.addEventListener('click', () => updateDialog(currentIndex - 1));
  nextButton.addEventListener('click', () => updateDialog(currentIndex + 1));

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener('close', () => {
    lastTrigger?.focus();
  });

  window.addEventListener('keydown', (event) => {
    if (!dialog.hasAttribute('open')) return;
    if (event.key === 'ArrowLeft') updateDialog(currentIndex - 1);
    if (event.key === 'ArrowRight') updateDialog(currentIndex + 1);
  });
})();
