const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  }));
}

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const hasImagesForLightbox = document.querySelector('[data-lightbox], #poster-carousel');
if (hasImagesForLightbox) {
  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Expanded image');
  dialog.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close image">×</button><img alt=""><p></p>';
  if (document.body.hasAttribute('data-hide-lightbox-captions')) {
    dialog.querySelector('p').hidden = true;
  }
  document.body.append(dialog);
  const lightboxImage = dialog.querySelector('img');
  const lightboxCaption = dialog.querySelector('p');
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-lightbox]');
    if (!target) return;
    const image = target.querySelector('img');
    lightboxImage.src = target.dataset.lightbox;
    lightboxImage.alt = target.dataset.alt || image?.alt || 'Expanded portfolio image';
    lightboxCaption.textContent = lightboxImage.alt;
    dialog.showModal();
  });
}
