/** "Your name in lights": a bulb sign drawn with p5.js. */
import { isSmall, reducedMotion } from '../lib/utils';

export function createSign(P5, el, text) {
  P5.disableFriendlyErrors = true;
  const reduced = reducedMotion();
  const listeners = new AbortController();
  const observers = [];
  let write = () => {};

  const sketch = new P5((p) => {
    let cols, rows, cell, bulbs = [], spriteOn, spriteOff, shown = '', changedAt = 0, moved = false;

    const sprite = (on) => {
      const c = document.createElement('canvas');
      const s = Math.ceil(cell * (on ? 3 : 1) * p.pixelDensity());
      c.width = c.height = s;
      const g = c.getContext('2d'), m = s / 2;
      if (on) {
        const halo = g.createRadialGradient(m, m, 0, m, m, m);
        halo.addColorStop(0, 'rgba(255,222,86,.5)'); halo.addColorStop(1, 'rgba(255,222,86,0)');
        g.fillStyle = halo; g.fillRect(0, 0, s, s);
        g.fillStyle = '#ffde56'; g.beginPath(); g.arc(m, m, s / 3 * 0.4, 0, 7); g.fill();
        g.fillStyle = '#fffbe6'; g.beginPath(); g.arc(m, m, s / 3 * 0.2, 0, 7); g.fill();
      } else {
        g.fillStyle = '#2a269c'; g.beginPath(); g.arc(m, m, s * 0.26, 0, 7); g.fill();
      }
      return c;
    };

    // draw the words small, then light one bulb for each inked pixel
    const spell = (text) => {
      const k = 4, c = document.createElement('canvas');
      c.width = cols * k; c.height = rows * k;
      const g = c.getContext('2d', { willReadFrequently: true });
      const words = text.split(/\s+/);
      let lines = [text];
      const fit = (ls) => {
        let size = c.height / ls.length * 0.98;
        do { g.font = `700 ${size}px "Figtree Variable", sans-serif`; size -= 1; }
        while (size > 6 && ls.some((l) => g.measureText(l).width > c.width - 6 * k));
        return size;
      };
      let size = fit(lines);
      for (let i = 1; i < words.length; i++) {
        const two = [words.slice(0, i).join(' '), words.slice(i).join(' ')];
        const s = fit(two);
        if (s > size) { size = s; lines = two; }
      }
      g.font = `700 ${size}px "Figtree Variable", sans-serif`;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      lines.forEach((l, i) => g.fillText(l, c.width / 2, c.height / 2 + (i - (lines.length - 1) / 2) * size * 0.98 + size * 0.05));
      const px = g.getImageData(0, 0, c.width, c.height).data;
      bulbs.forEach((b) => {
        let sum = 0;
        for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) sum += px[((b.r * k + y) * c.width + b.c * k + x) * 4 + 3];
        b.on = sum / (k * k * 255) > 0.42;
      });
      changedAt = p.millis();
    };

    const layout = () => {
      const w = el.clientWidth, h = el.clientHeight;
      cell = Math.max(5, w / (w < 600 ? 62 : 118));
      cols = Math.floor(w / cell); rows = Math.floor(h / cell);
      const ox = (w - cols * cell) / 2, oy = (h - rows * cell) / 2;
      bulbs = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        bulbs.push({ r, c, x: ox + (c + 0.5) * cell, y: oy + (r + 0.5) * cell, on: false, v: 0, n: Math.random() });
      }
      spriteOn = sprite(true); spriteOff = sprite(false);
      spell(shown);
    };

    p.setup = () => {
      p.pixelDensity(Math.min(devicePixelRatio, 2));
      const cv = p.createCanvas(el.clientWidth, el.clientHeight);
      cv.parent(el);
      cv.elt.setAttribute('aria-hidden', 'true');
      p.frameRate(isSmall() ? 30 : 40);
      shown = text;
      layout();
      write = (next) => { if (next === shown) return; shown = next; spell(shown); if (reduced) p.redraw(); };
      const sizes = new ResizeObserver(() => { p.resizeCanvas(el.clientWidth, el.clientHeight); layout(); if (reduced) p.redraw(); });
      sizes.observe(el); observers.push(sizes);
      addEventListener('pointermove', () => { moved = true; }, { once: true, signal: listeners.signal });
      if (reduced) p.noLoop();
      else {
        const seen = new IntersectionObserver(([e]) => (e.isIntersecting ? p.loop() : p.noLoop()));
        seen.observe(el); observers.push(seen);
      }
      el.classList.add('is-live');
    };

    p.draw = () => {
      const g = p.drawingContext, t = p.millis() - changedAt;
      p.clear();
      for (const b of bulbs) g.drawImage(spriteOff, b.x - cell / 2, b.y - cell / 2, cell, cell);
      for (const b of bulbs) {
        // new letters switch on left to right; bulbs near the pointer glow
        const lit = b.on && t > b.c * 5 + b.n * 160 ? 1 : 0;
        const near = !moved ? 0 : Math.max(0, 1 - Math.hypot(p.mouseX - b.x, p.mouseY - b.y) / (cell * 6));
        const target = Math.max(lit, near * 0.55);
        b.v = reduced ? (b.on ? 1 : 0) : b.v + (target - b.v) * 0.24;
        if (b.v < 0.02) continue;
        g.globalAlpha = Math.min(1, b.v * (0.9 + 0.1 * Math.sin(p.millis() / 420 + b.n * 40)));
        g.drawImage(spriteOn, b.x - cell * 1.5, b.y - cell * 1.5, cell * 3, cell * 3);
      }
      g.globalAlpha = 1;
    };
  });

  return {
    write: (next) => write(next),
    destroy() { listeners.abort(); observers.forEach((o) => o.disconnect()); sketch.remove(); el.classList.remove('is-live'); },
  };
}
