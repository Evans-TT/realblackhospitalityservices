import { access, rename, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('..', import.meta.url));
const dist = join(project, 'dist');
const docs = join(project, 'docs');

for (const file of ['index.html', 'CNAME', '.nojekyll']) {
  await access(join(dist, file));
}

await rm(docs, { recursive: true, force: true });
await rename(dist, docs);
console.log('Moved dist/ to docs/ for GitHub Pages.');
