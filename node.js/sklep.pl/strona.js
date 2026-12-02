const { URL } = require('url');
const adres = new URL('https://sklep.pl:8080/produkty?id=55&kolor=czerwony#opis');

console.log(adres.protocol); // https:
console.log(adres.hostname); // sklep.pl
console.log(adres.port); // 8080
console.log(adres.pathname); // /produkty
console.log(adres.searchParams.get('id')); // 55
console.log(adres.searchParams.get('kolor')); // czerwony
console.log(adres.hash); // #opis

const fs = require('fs');
fs.writeFileSync('plik.txt', 'Witaj, Node!');
fs.appendFileSync('plik.txt', '\nSiusiak 🥺👉👈');

const tekst = fs.readFileSync('plik.txt', 'utf-8');
console.log(tekst);

const path = require('path');
const plik = 'plik2.txt';
console.log(path.basename(plik)); // plik2.txt
console.log(path.basename(plik, '.txt')); // plik2
console.log(path.dirname(plik)); // .
console.log(path.extname(plik)); // .txt
console.log(path.join('Pliki', 'plik2.txt')); // folder/plik2.txt
console.log(path.parse(plik)); // { root: '', dir: '.', base: 'plik2.txt', ext: '.txt', name: 'plik2' }

const http = require('http');
const serwer = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<h1 id="powitanie">Witaj na moim serwerze!</h1>
    <script>
      const naglowek = document.getElementById('powitanie');
      let odcien = 0;
      setInterval(() => {
        naglowek.style.color = \`hsl(   \${odcien}, 100%, 50%)\`;
        odcien = (odcien + 1) % 360;
      }, 20);
    </script>`);
});
serwer.listen(3000, () => {
  console.log('Serwer działa na porcie 3000');
});