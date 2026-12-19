import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const types = {
  '.css': 'text/css; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.mp4': 'video/mp4',
  '.vtt': 'text/vtt; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
};

if (!(await stat(join(root, 'index.html')).catch(() => null))) {
  throw new Error('Run npm run build before starting the preview server.');
}

const port = Number(process.env.PORT || 4321);

createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const path = resolve(root, `.${pathname}${pathname.endsWith('/') ? 'index.html' : ''}`);
  const insideRoot = path.startsWith(`${resolve(root)}${sep}`);
  const file = insideRoot && (await stat(path).catch(() => null))?.isFile() ? path : join(root, '404.html');
  response.writeHead(file === path ? 200 : 404, { 'content-type': types[extname(file)] || 'application/octet-stream' });
  if (request.method === 'HEAD') response.end();
  else createReadStream(file).pipe(response);
}).listen(port, '127.0.0.1', () => console.log(`Preview at http://127.0.0.1:${port}`));
