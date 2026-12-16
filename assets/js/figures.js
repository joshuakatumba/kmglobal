// Hairline figures (@lucasmarkes/hairline 0.5.1, MIT, vendored in ./vendor)
import * as hairline from './vendor/hairline.js';

document.querySelectorAll('[data-figure]').forEach((el) => {
  const make = hairline[el.dataset.figure];
  if (typeof make !== 'function') return;

  const read = el.parentElement.querySelector('[data-figure-read]');

  make(el, {
    play: true,
    intensity: 0.5,
    theme: 'light',
    label: el.dataset.label,
    onRead: read ? (text) => { read.textContent = text; } : undefined,
  });
});
