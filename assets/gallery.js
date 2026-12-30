(() => {
  const viewer = document.querySelector('dialog');
  if (!viewer.showModal) return;
  const photos = Array.from(document.querySelectorAll('.preview'));
  const image = document.querySelector('#large');
  let current;
  function show(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.src = photo.href;
    image.alt = photo.querySelector('img').alt;
    document.querySelector('#save').href = photo.href;
    document.querySelector('#position').textContent = (current + 1) + ' / ' + photos.length;
  }
  photos.forEach((photo, i) => photo.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(i);
    viewer.showModal();
  }));
  document.querySelector('#close').onclick = () => viewer.close();
  document.querySelector('#prev').onclick = () => show(current - 1);
  document.querySelector('#next').onclick = () => show(current + 1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
