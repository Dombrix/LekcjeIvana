const http = require('http');
const serwer = http.createServer((req, res) => {
  const typ = {'Content-Type': 'text/html; charset=utf-8'};
    if (req.url === '/') {
        res.writeHead(200, typ);
        res.end(`Strona główna`);
    } else if (req.url === '/kontakt') {
        res.writeHead(200, typ);
        res.end(`Kontakt: sekretariat@szkola.pl`);
    } else if (req.url === '/AI') {
        res.writeHead(200, typ);
        res.end(`<h1>Witaj u prawdziwego AI!</h1>
            <input type="text" placeholder="Wpisz coś..." id="poleTekstowe">
            <button id="przycisk">Wyślij</button>
            <p id="odpowiedz"></p>
        <script>
          const naglowek = document.querySelector('h1');
          let odcien = 0;
          setInterval(() => {
            naglowek.style.color = \`hsl(   \${odcien}, 100%, 50%)\`;
            odcien = (odcien + 1) % 360;
          }, 20);

            const poleTekstowe = document.getElementById('poleTekstowe');
            const przycisk = document.getElementById('przycisk');

            przycisk.addEventListener('click', () => {
                const tekst = poleTekstowe.value;
                const odpowiedz = document.getElementById('odpowiedz');
                odpowiedz.textContent = \`Odpowiedź AI: \${tekst}\`;
            });
        </script>`);
    } else {
        res.writeHead(404, typ);
        res.end(`Nie znaleziono strony`);
  }
}).listen(3000);