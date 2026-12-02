const queryString = require('querystring');

const dane = { imie: 'Ola', klasa: '4P', wiek: 19 };
const napis = queryString.stringify(dane);
console.log(napis); // imie=Ola&klasa=4P&wiek=19

const obiekt = queryString.parse('miasto=Radom&strona=2');
console.log(obiekt); // { miasto: 'Radom', strona: '2' }
queryString.escape({miasto: 'Kraków'}); // miasto=Krak%C3%B3w