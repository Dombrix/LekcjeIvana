const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const adres = new URL('https://szkola.pl/plan?klasa=4TP&dzien=pon');

console.log(adres.protocol); // https:
console.log(adres.hostname); // szkola.pl
console.log(adres.port); // 443
console.log(adres.pathname); // /plan
console.log(adres.searchParams.get('klasa')); // 4TP
console.log(adres.searchParams.get('dzien')); // pon

const sciezkaPliku = path.join(__dirname, 'uczniowie.txt');
const daneUczniow = 'Anna, Jan, Katarzyna';
fs.writeFileSync(sciezkaPliku, daneUczniow, 'utf-8');
console.log(fs.readFileSync(sciezkaPliku, 'utf-8'));

const queryString = require('querystring');

const dane = { produkt: 'laptop', cena: 2500 };
const napis = queryString.stringify(dane);
console.log(napis); // produkt=laptop&cena=2500

const obiekt = queryString.parse('a=1&b=2');
console.log(obiekt); // { a: '1', b: '2' }

http.createServer((req, res) => {
  const adres = new URL(req.url, 'http://localhost:8080');
  if (adres.pathname === '/') {
    const plik = path.join(__dirname, 'oryginal.html');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(plik));
  } else if (adres.pathname === '/o-mnie') {
    const imie = adres.searchParams.get('imie') || 'nieznajomy';
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Cześć, ${imie}!`);
  } else {
    res.writeHead(404); res.end('błąd: 404 - Zwaliłeś sprawę stary :/');
  }
}).listen(8080);