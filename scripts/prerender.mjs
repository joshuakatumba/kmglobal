// Writes one ready-made HTML file per page, so Google and visitors without JavaScript get the full text.
import { readdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { render, PAGES } from '../.ssr/entry-server.js';

const font = readdirSync('dist/assets').find((f) => /^figtree-latin-wght-normal.*woff2$/.test(f));
const template = readFileSync('dist/index.html', 'utf8')
  .replace('</title>', `</title>\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>`);
for (const [path, page] of Object.entries(PAGES)) {
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${page.title}</title>`)
    .replace(/(name="description" content=")[^"]*/, (_, a) => a + page.description)
    .replace('<!--app-->', () => render(path));
  writeFileSync(`dist/${path === '/' ? 'index' : path.slice(1)}.html`, html);
  console.log('prerendered', path);
}
rmSync('.ssr', { recursive: true });
