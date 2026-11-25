//let pytania = require('./dane.json');

/*let pytanie = {
    "quiz": {
        "sport": {
            "q1": {
                "question": "W którym roku odbyły się mistrzostwa świata w piłce nożnej organizowane przez Polskę i Ukrainę?",
                "options": [
                    "2008",
                    "2012",
                    "2016",
                    "Polska i Ukraina nigdy nie były gospodarzami turnieju"
                ],
                "answer": "2012"
            }
        },
        "math": {
            "q1": {
                "question": "5! = ?",
                "options": [
                    "10",
                    "25",
                    "75",
                    "120"
                ],
                "answer": "120"
            },
            "q2": {
                "question": "5 ^ 3 = ?",
                "options": [
                    "15",
                    "25",
                    "53",
                    "125"
                ],
                "answer": "125"
            }
        }
    }
}*/

//console.log(pytanie.quiz.sport.q1.question);

/*const x = () => console.log("Jestem gejem");
const y = () => setTimeout(() => console.log("Jestem Lesbą"), 1000);
const z = () => console.log("Jestem bi");

x();
y();
z();*/

//const system = require('os');
//console.log(`Node został zaistalowany i działa pod kontrolą ${system.version()} (wywodzącego się z rodziny systemów ${system.type()}). System został uruchomiony ${system.uptime()} sekund temu, a ilość dostępnej pamięci RAM wynosi ${(system.totalmem() / 1073741824).toFixed(2)} GB.`);

const http = require('http');
const host = '127.0.0.1';
const port = 5555;

const serverWWW = http.createServer((request, response) => {
    response.writeHead(200, { 'Content-Type': 'text/html'});
    response.end('<h1 style="color: yellow; text-align: center">Strona testowa</h1>');
    console.log(request.url);
});
serverWWW.listen(port, host, () => {
    console.log(`Serwer WWW działa pod adresem http://${host}:${port}`);
});