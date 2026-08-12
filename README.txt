SPORTSKI OBJEKTI - REZERVACIJA TERENA
======================================


1. OPIS PROJEKTA
----------------

Aplikacija predstavlja sistem za upravljanje sportskim objektima,
terenima, rezervacijama i dodatnom opremom.

Korisnicima je omogućeno:
- pregled sportskih objekata
- pretraga objekata
- pregled dostupnih terena i termina
- rezervacija termina
- ostavljanje komentara i ocena
- pregled sopstvenih rezervacija
- kupovina/poručivanje opreme

Vlasnicima sportskih objekata je omogućeno:
- upravljanje objektima i terenima
- upravljanje radnim vremenom
- upravljanje opremom
- pregled rezervacija
- generisanje izveštaja
- pregled statistike i grafikona


2. TEHNOLOGIJE
--------------

Frontend:
- Angular
- TypeScript
- HTML
- CSS
- Bootstrap

Backend:
- Node.js
- Express
- TypeScript

Baza podataka:
- MongoDB


3. KORIŠĆENE BIBLIOTEKE
-----------------------

Frontend:

- @fullcalendar/angular
- @fullcalendar/core
- @fullcalendar/daygrid
- @fullcalendar/timegrid
- @fullcalendar/interaction
- Chart.js
- ng2-charts
- Bootstrap
- Angular CDK
- RxJS


Backend:

- Express
- Mongoose
- MongoDB
- bcrypt
- multer
- PDFKit
- cors


4. STRUKTURA PROJEKTA
---------------------

frontend/
    src/
    public/
    angular.json
    package.json
    package-lock.json
    tsconfig.json
    ...

backend/
    src/
    package.json
    package-lock.json
    tsconfig.json
    ...

baza/
    [eksportovana MongoDB baza]


5. POKRETANJE BAZE
------------------

Potrebno je pokrenuti MongoDB server.

U folderu "baza" nalazi se eksportovana baza podataka
korišćena za rad aplikacije.

Bazu je potrebno importovati u lokalni MongoDB.


6. POKRETANJE BACKEND-A
-----------------------

Otvoriti terminal u folderu:

backend/


Instalacija biblioteka:

npm install


Kompajliranje TypeScript koda:

npm run build


Pokretanje servera:

npm start


7. POKRETANJE FRONTEND-A
------------------------

Otvoriti novi terminal u folderu:

frontend/

Instalacija biblioteka:

npm install


Pokretanje aplikacije:

npm start


Angular aplikacija se nakon pokretanja nalazi na:

http://localhost:4200


8. UPLOAD SLIKA
---------------

Za upload slika koristi se biblioteka multer.

Slike se čuvaju u odgovarajućem folderu backend aplikacije,
dok se putanja do slike čuva u bazi podataka.

Frontend slike koje su deo same aplikacije nalaze se u
public folderu.


9. NAPOMENA O BIBLIOTEKAMA
--------------------------

Biblioteke nisu uključene u arhivu u obliku node_modules foldera.

Za instalaciju svih potrebnih biblioteka potrebno je izvršiti:

npm install

u frontend i backend folderima.

node_modules i dist folderi nisu deo arhive.


10. GENERISANJE IZVEŠTAJA
-------------------------

Aplikacija omogućava generisanje PDF izveštaja korišćenjem
biblioteke PDFKit.

Izveštaji obuhvataju:
- izveštaj o popunjenosti terena
- izveštaj o prometu opreme