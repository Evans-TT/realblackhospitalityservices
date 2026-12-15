import { cp, mkdir, mkdtemp, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, renderPage } from '../src/site.mjs';
import { site } from '../src/content.mjs';

const project = fileURLToPath(new URL('..', import.meta.url));
const dist = join(project, 'dist');
const staging = await mkdtemp(join(project, '.site-build-'));

try {
  await cp(join(project, 'public'), staging, { recursive: true });

  for (const page of pages) {
    const file = join(staging, page.file);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, renderPage(page));
  }

  const entries = pages.filter(page => page.key !== 'error')
    .map(page => `  <url><loc>${site.domain}/${page.path}</loc></url>`)
    .join('\n');
  await writeFile(join(staging, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`);

  await rm(dist, { recursive: true, force: true });
  await rename(staging, dist);
  console.log(`Built ${pages.length} static pages to dist/.`);
} finally {
  await rm(staging, { recursive: true, force: true });
}
