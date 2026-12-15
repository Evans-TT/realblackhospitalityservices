import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('..', import.meta.url));
const root = join(project, process.argv[2] === 'docs' ? 'docs' : 'dist');
const port = Number(process.env.PORT ?? 3000);
const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function replyWithFile(request, response, file, size, status) {
  const headers = {
    'Content-Type': types[extname(file)] ?? 'application/octet-stream',
    'Content-Length': size,
    'Cache-Control': 'no-cache',
    'Accept-Ranges': 'bytes',
  };
  let range;

  if (status === 200 && request.headers.range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range);
    if (match && (match[1] || match[2])) {
      const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
      const end = match[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1;
      if (start <= end) range = { start, end };
    }
    if (!range) {
      response.writeHead(416, { 'Content-Range': `bytes */${size}` }).end();
      return;
    }
    status = 206;
    headers['Content-Length'] = range.end - range.start + 1;
    headers['Content-Range'] = `bytes ${range.start}-${range.end}/${size}`;
  }

  response.writeHead(status, headers);
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  const stream = createReadStream(file, range);
  stream.on('error', () => response.destroy());
  response.on('close', () => stream.destroy());
  stream.pipe(response);
}

await stat(join(root, 'index.html'));

const server = createServer(async (request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  let search;
  try {
    const url = new URL(request.url, 'http://localhost');
    pathname = decodeURIComponent(url.pathname);
    search = url.search;
  } catch {
    response.writeHead(400).end();
    return;
  }

  let file = resolve(root, `.${pathname}`);
  if (file !== root && !file.startsWith(root + sep)) {
    response.writeHead(403).end();
    return;
  }

  let status = 200;
  let details;
  try {
    details = await stat(file);
    if (details.isDirectory()) {
      if (!pathname.endsWith('/')) {
        response.writeHead(308, { Location: `/${pathname.split('/').filter(Boolean).map(encodeURIComponent).join('/')}/${search}` }).end();
        return;
      }
      file = join(file, 'index.html');
      details = await stat(file);
    }
    if (!details.isFile()) throw new Error('Not a file');
  } catch {
    file = join(root, '404.html');
    details = await stat(file);
    status = 404;
  }

  replyWithFile(request, response, file, details.size, status);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Preview running at http://localhost:${port}/`);
});
