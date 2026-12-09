const express = require('express');
const app = express();
const port = 5555;

app.get('/', (req, res) => {
  res.send('<h1>Witaj, Express!</h1>');
});

app.listen(port, () => {
  console.log(`Adres serwera: http://localhost:${port}`);
});
