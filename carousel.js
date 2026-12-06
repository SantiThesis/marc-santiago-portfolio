const posters = [
  ['convergence', 'Convergence'],
  ['2222', '2222'],
  ['apt', 'APT'],
  ['ayokopa', 'Ayoko Pa'],
  ['gnx', 'GNX'],
  ['grieff', 'Grieff'],
  ['loveisdead-no-plastic', 'Love Is Dead · No Plastic'],
  ['loveisdead-no-plasticblue', 'Love Is Dead · Blue'],
  ['loveisdead-plastic', 'Love Is Dead · Plastic'],
  ['makalimutan-ka-plastic', 'Makalimutan Ka · Plastic'],
  ['makalimutan-ka', 'Makalimutan Ka'],
  ['paayin-sa-sindak-bw', 'Paayin sa Sindak · Black & White'],
  ['silent-believer', 'Silent Believer'],
  ['simplybeingme', 'Simply Being Me'],
  ['soul', 'Soul'],
  ['takipsilim', 'Takipsilim'],
  ['the-end-is-never-the-end', 'The End Is Never The End'],
  ['war-green', 'War · Green'],
  ['war-pink', 'War · Pink'],
  ['war-red', 'War · Red'],
  ['war-ultra', 'War · Ultra'],
  ['war', 'War'],
  ['warmsmile-02', 'Warm Smile 02'],
  ['warmsmile-03', 'Warm Smile 03'],
  ['warmsmile-04', 'Warm Smile 04'],
  ['warmsmile-05', 'Warm Smile 05'],
  ['warmsmile', 'Warm Smile'],
  ['why-2', 'Why 02'],
  ['why-03', 'Why 03'],
  ['why-04', 'Why 04'],
  ['why-05', 'Why 05'],
  ['why-inverse', 'Why · Inverse'],
  ['why', 'Why'],
];

const carousel = document.querySelector('#poster-carousel');
if (carousel) {
  const mainImage = carousel.querySelector('[data-poster-image]');
  const title = carousel.querySelector('[data-poster-title]');
  const count = carousel.querySelector('[data-poster-count]');
  const live = carousel.querySelector('[data-poster-live]');
  const rail = carousel.querySelector('[data-poster-rail]');
  const openButton = carousel.querySelector('[data-poster-open]');
  let index = 0;

  const imagePath = (poster) => `assets/posters/${poster[0]}.jpg`;
  const show = (nextIndex) => {
    index = (nextIndex + posters.length) % posters.length;
    const poster = posters[index];
    mainImage.src = imagePath(poster);
    mainImage.alt = `${poster[1]} poster design by Marc Santiago`;
    title.textContent = poster[1];
    count.textContent = `POSTER ${String(index + 1).padStart(2, '0')} / ${String(posters.length).padStart(2, '0')}`;
    live.textContent = `Showing poster ${index + 1} of ${posters.length}: ${poster[1]}`;

    const visible = 5;
    const start = (index - 2 + posters.length) % posters.length;
    rail.replaceChildren();
    for (let offset = 0; offset < visible; offset += 1) {
      const itemIndex = (start + offset) % posters.length;
      const item = posters[itemIndex];
      const button = document.createElement('button');
      button.className = 'poster-thumb';
      button.type = 'button';
      button.setAttribute('aria-label', `Show ${item[1]} poster`);
      button.setAttribute('aria-current', itemIndex === index ? 'true' : 'false');
      const image = document.createElement('img');
      image.src = imagePath(item);
      image.alt = '';
      image.loading = 'lazy';
      button.append(image);
      button.addEventListener('click', () => show(itemIndex));
      rail.append(button);
    }
    openButton.dataset.lightbox = imagePath(poster);
    openButton.dataset.alt = `${poster[1]} poster design by Marc Santiago`;
  };

  carousel.querySelectorAll('[data-poster-prev]').forEach((button) => button.addEventListener('click', () => show(index - 1)));
  carousel.querySelectorAll('[data-poster-next]').forEach((button) => button.addEventListener('click', () => show(index + 1)));
  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
  });
  let touchStartX = 0;
  const stage = carousel.querySelector('.poster-stage');
  stage.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', (event) => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 55) show(index + (delta < 0 ? 1 : -1));
  }, { passive: true });
  show(0);
}
