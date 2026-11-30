'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const port = Number(process.env.PORT) || 4173;
const allowed = new Set(['index.html', 'styles.css', 'site.js', 'theme-init.js', 'interactions.css', 'portrait.svg', 'profile-photo.png', 'yami-logo.png', 'yami-logo-transparent.png', 'favicon.svg', 'certificates/html-essentials.pdf', 'certificates/css-essentials.pdf']);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.pdf': 'application/pdf' };
const server = http.createServer((request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end('Method not allowed');
    return;
  }
  let filename;
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    filename = pathname === '/' ? 'index.html' : pathname.slice(1);
  } catch {
    response.writeHead(400);
    response.end('Bad request');
    return;
  }
  if (!allowed.has(filename)) {
    response.writeHead(404);
    response.end('Not found');
    return;
  }
  fs.readFile(path.join(root, filename), (error, content) => {
    if (error) {
      response.writeHead(500);
      response.end('Unable to load the file');
      return;
    }
    response.writeHead(200, { 'Content-Type': types[path.extname(filename)], 'X-Content-Type-Options': 'nosniff' });
    response.end(request.method === 'HEAD' ? undefined : content);
  });
});
server.on('error', error => {
  console.error(error.code === 'EADDRINUSE' ? `Port ${port} is in use. Stop the other preview or set the PORT environment variable.` : error.message);
  process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => console.log(`Portfolio preview: http://127.0.0.1:${port}`));
