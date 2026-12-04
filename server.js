const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const port = Number(process.env.PORT) || 3000;
const pagePath = path.join(__dirname, 'index.html');

const server = http.createServer((request, response) => {
  if (request.url === '/' || request.url === '/index.html') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    fs.createReadStream(pagePath).pipe(response);
    return;
  }

  response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  response.end('Sayfa bulunamadı');
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Sunucu http://localhost:${port} adresinde çalışıyor.`);
});
