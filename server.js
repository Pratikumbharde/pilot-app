'use strict';
const http = require('node:http');

// RELEASE_ID is set by the server launcher. The deploy script uses it to confirm
// that the NEW version is answering, not an old process that is still running.
const release = process.env.RELEASE_ID || 'dev';

const server = http.createServer((req, res) => {
  const path = req.url.split('?')[0];
  if (path === '/health') {
    // Add real readiness checks here (for example a database ping) and
    // return 503 when one fails.
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify({ status: 'ok', release }));
  }
  if (path === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end(`Pilot app is running. Release: ${release}\n`);
  }
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found\n');
});

server.listen(process.env.PORT || 3000);
module.exports = server;
