# GameCreators ApS – Retro-konsolwebshop

Webshop for GameCreators ApS, der sælger brugte retro-spillekonsoller, spil og tilbehør. Kunder kan bladre i sortimentet, lægge varer i kurven og bestille uden betaling, både som gæst og som oprettet bruger. En administrator styrer produkter, lager, ordrer og brugere i et admin-panel.

Projektet er udviklet som semesterprojekt i Webdev E2026 og er en fiktiv case.

## Links

| | |
| --- | --- |
| Live demo | http://91.99.232.110 |
| GitHub-repository | https://github.com/Dontosquare/webDev-semesterprojekt-e2026 |
| Rapport | Afleveret som PDF sammen med projektet |

## Gruppen

| Navn | GitHub |
| --- | --- |
| Joachim Pors Knudsen | [Dontosquare](https://github.com/Dontosquare) |
| Lucas Mejer Mortensen | [LucasMejer](https://github.com/LucasMejer) |
| Anders Bakdal | [AndersBakdal](https://github.com/anders-bakdal) |

Joachim har været projektkoordinator, Anders har haft hovedansvaret for backend og database, og Lucas har haft hovedansvaret for research og frontend. Alle tre har arbejdet på tværs af projektet.

## Testlogins

Testkontiene findes i databaseeksporten (`database/gamecreators.sql`) og på live-serveren:

| Rolle | E-mail | Hvor |
| --- | --- | --- |
| Admin | `admin@test.dk` | `/admin` |
| Kunde | `mads@test.dk` | Almindeligt login |

Adgangskoderne står ikke her, fordi repoet er offentligt. De er afleveret sammen med rapporten.

## Funktioner

**Kunde og gæst**
- Forside med slider, populære produkter, kategorier og anmeldelser
- Produktoversigt med sideinddeling (12 produkter pr. side), søgning og produktside med billeder, pris, stand og specifikationer
- Kurv, der gemmes i browseren (`localStorage`)
- Bestilling uden betaling, som gæst (der oprettes en bruger med rollen Guest) eller som logget ind bruger
- Lagerkontrol og lagerreduktion ved bestilling, i én databasetransaktion
- Ordrebekræftelse på e-mail med ordrenummer og resumé
- Registrering, login og logout
- "Mine ordrer" på `/profile/orders`
- Kontaktformular, der sender en e-mail til butikken

**Admin** (på `/admin`)
- Eget login, adskilt fra kundelogin
- Produkter: trinvis oprettelse og redigering, billedupload og lagerantal
- Ordrer: oversigt, oprettelse, redigering, sletning og statusændring direkte i listen (afventer, betalt, afsendt, annulleret)
- Brugere: oversigt, oprettelse, redigering (inkl. ny adgangskode) og sletning
- Alle admin-ruter er beskyttet af rollekontrol

**Sikkerhed**
- Adgangskoder hashes med bcrypt og gemmes aldrig i klartekst
- Roller (Admin, User, Guest) og middleware, der beskytter admin og kundesider
- Separate loginportaler til kunder og administratorer
- Hemmeligheder ligger i `.env`, som ikke er i Git
- Parametriserede queries via Sequelize
- Honeypot-felt og validering på kontaktformularen

## Teknisk stack

| Område | Valg |
| --- | --- |
| Backend | Node.js 22 og Express 5, MVC |
| Templates | Handlebars (express-handlebars) |
| Styling | SCSS (Sass) |
| Database | MySQL 8 |
| ORM | Sequelize 6 med migrations og seeders |
| Login | express-session og bcrypt |
| E-mail | Nodemailer (SMTP) |
| Billedupload | Multer, billeder i WebP |
| Hosting | Hetzner Cloud, nginx og pm2 |
| Lokal database | Docker (MySQL og phpMyAdmin) |

## Mappestruktur

```
.
├─ app.js                       Express-opsætning, sessioner og routing
├─ database/
│  └─ gamecreators.sql          Eksport af databasen inkl. testdata
├─ .env.example                 Eksempel på miljøvariabler
└─ src/
   ├─ config/                   Databaseopsætning og mailer
   ├─ routes/                   URL'er, der peger på controllere
   ├─ controllers/              Produkter, ordrer, login, admin og kontakt
   ├─ middleware/               Login- og rollekontrol, billedupload
   ├─ models/                   Sequelize-modeller og relationer
   ├─ migrations/               Databaseskema
   ├─ seeders/                  Demodata og testkonti
   ├─ services/                 Ordrebekræftelse på e-mail
   ├─ views/                    Handlebars: layouts, partials, sider, admin, e-mails
   └─ assets/                   SCSS, browser-JavaScript, billeder og ikoner
```

## Datamodel

Tabeller: `Users`, `Roles`, `Products`, `Brands`, `Categories`, `Colors`, `Conditions`, `Images`, `Stocks`, `StockMovements`, `Orders`, `OrderLines` og `Statuses`. ER-diagram og relationelt skema ligger i rapporten.

- Databasen er normaliseret til tredje normalform.
- En ordrelinje gemmer prisen på købstidspunktet.
- Lagerbeholdningen ligger i `Stocks`, og hver ændring logges i `StockMovements`.
- Gæster får en bruger med rollen Guest, så e-mail er ikke unik.
- `invoiceNumber` på en ordre er unik og dannes som 1000 plus ordrens id.

## Kom i gang lokalt

**Forudsætninger:** Node.js 22 eller nyere, MySQL 8 (for eksempel i Docker) og en SMTP-konto til test af e-mails.

```bash
git clone https://github.com/Dontosquare/webDev-semesterprojekt-e2026.git
cd webDev-semesterprojekt-e2026
npm install
cp .env.example .env
```

Udfyld `.env`. `.env` er udelukket fra Git og må aldrig committes.

| Variabel | Beskrivelse |
| --- | --- |
| `PORT` | Port (standard 3000) |
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | Database |
| `SESSION_SECRET` | Lang tilfældig tekst, der bruges til sessioner |
| `SALT_ROUNDS` | bcrypt-runder (standard 10) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | E-mail |
| `NODE_ENV` | `production` kræver HTTPS, fordi sessionscookies så er `secure` |

### Database

**Valg A: importér eksporten** (hurtigst, indeholder testdata)

```bash
mysql -u <bruger> -p -e "CREATE DATABASE <databasenavn> CHARACTER SET utf8mb4;"
mysql -u <bruger> -p <databasenavn> < database/gamecreators.sql
```

**Valg B: migrations og seeders** (køres fra mappen `src`)

```bash
cd src
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

Seeders opretter også testkonti med svage adgangskoder.

### Start

```bash
npm start
```

Åbn `http://localhost:3000`. Til udvikling findes `npm run dev`, og ved ændringer i SCSS køres `npm run sass`.

## Roller og adgang

| Rolle | Rettigheder |
| --- | --- |
| Gæst | Bestille uden login |
| Kunde (User) | Logge ind, bestille, se egne ordrer |
| Admin | Fuld adgang til produkter, ordrer og brugere |

Adgang håndteres i `src/middleware/authMiddleware.js`. Der er varianter til API-kald (svarer med JSON-fejl) og til sider (omdirigerer).

## Deployment

Applikationen kører på en Hetzner Cloud-server (Ubuntu) med Node.js 22, MySQL 8 og pm2, bag nginx som reverse proxy. Der er ikke sat HTTPS op, så siden kører på `http://91.99.232.110`.

Opdatering af serveren:

```bash
cd /var/www/gamecreators
git pull
pm2 restart gamecreators
```

## Kendte begrænsninger

(Ret selv listen til, så den passer med det, I når.)

- Ingen betalingsløsning, som casen foreskriver
- Serveren kører uden HTTPS og domænenavn
- Profilsiden (`/profile`) viser endnu ikke brugerens oplysninger
- Admin-dashboardet viser endnu ikke rigtige tal
- Seeders opretter også testkonti med svage adgangskoder

## Licens og brug

Projektet er udviklet til undervisningsbrug. GameCreators ApS er en fiktiv virksomhed.
