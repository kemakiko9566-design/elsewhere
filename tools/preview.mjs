import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const host = '127.0.0.1';
const port = Number(process.argv[2] ?? 8767);
const root = fileURLToPath(new URL('../', import.meta.url));
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
};

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let path;
  try {
    path = decodeURIComponent(new URL(request.url, 'http://localhost/').pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  if (path.endsWith('/')) path += 'index.html';
  const contentType = contentTypes[extname(path)];
  const isPublicPage = path === '/index.html' || /^\/(assets|examples|notes)\/(?:[\w-]+\/)*[\w-]+\.(?:html|css|js)$/.test(path);
  if (!isPublicPage || !contentType) {
    response.writeHead(404).end();
    return;
  }

  try {
    const content = await readFile(join(root, path.slice(1)));
    response.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-store' });
    response.end(request.method === 'HEAD' ? undefined : content);
  } catch (error) {
    const missing = error.code === 'ENOENT' || error.code === 'ENOTDIR';
    response.writeHead(missing ? 404 : 500).end();
  }
});

server.listen(port, host, () => {
  console.log(`Elsewhere preview: http://${host}:${server.address().port}/`);
});
