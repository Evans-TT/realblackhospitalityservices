const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

if (toggle && navigation) {
  document.documentElement.classList.add('nav-ready');
  toggle.hidden = false;
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });

  matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false));
}

const gallery = Array.from(document.querySelectorAll('[data-gallery]'));
const dialog = document.querySelector('.gallery-dialog');

if (gallery.length && typeof dialog?.showModal === 'function') {
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  let selected = 0;
  let trigger;

  function showPhoto(index) {
    selected = (index + gallery.length) % gallery.length;
    const photo = gallery[selected];
    image.src = photo.href;
    image.alt = photo.querySelector('img').alt;
    caption.textContent = photo.closest('figure').querySelector('figcaption').textContent;
  }

  gallery.forEach((photo, index) => {
    photo.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = photo;
      showPhoto(index);
      dialog.showModal();
    });
  });

  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.gallery-prev').addEventListener('click', () => showPhoto(selected - 1));
  dialog.querySelector('.gallery-next').addEventListener('click', () => showPhoto(selected + 1));
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => trigger?.focus());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(selected - 1);
    if (event.key === 'ArrowRight') showPhoto(selected + 1);
  });
}
