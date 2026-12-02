const http = require('http');
const fs = require('fs');
const path = require('path');
http.createServer((req, res) => {
  const adres = new URL(req.url, 'http://localhost:3000');
  if (adres.pathname === '/') {
    const plik = path.join(__dirname, 'index.html');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(plik));
  } else if (adres.pathname === '/powitanie') {
    const imie = adres.searchParams.get('imie') || 'Gość';
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Cześć, ${imie}!`);
  } else {
    res.writeHead(404); res.end('404');
  }
}).listen(3000);