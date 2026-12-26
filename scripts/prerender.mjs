// Writes one ready-made HTML file per page, so Google and visitors without JavaScript get the full text.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { render, PAGES } from '../.ssr/entry-server.js';

const template = readFileSync('dist/index.html', 'utf8');
for (const [path, page] of Object.entries(PAGES)) {
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${page.title}</title>`)
    .replace(/(name="description" content=")[^"]*/, (_, a) => a + page.description)
    .replace('<!--app-->', () => render(path));
  writeFileSync(`dist/${path === '/' ? 'index' : path.slice(1)}.html`, html);
  console.log('prerendered', path);
}
rmSync('.ssr', { recursive: true });
