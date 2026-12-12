# effektavgift

En webbapplikation som visar om det är höglast eller låglast för effektavgift hos olika elnätsbolag i Sverige.

## Om Effektavgift

Kravet på att alla elnätsbolag ska införa effektavgifter stoppades 2026. Enskilda elnätsbolag kan fortfarande ha egna effektavgifter och bestämmer själva villkoren och tiderna. Regeringen har gett Energimarknadsinspektionen i uppdrag att ta fram ett förslag till en ny utformning. [Läs regeringens besked](https://www.regeringen.se/pressmeddelanden/2026/03/krav-pa-inforande-av-effektavgifter-stoppas/).

Appen visar höglast- och låglasttider enligt de uppgifter som finns för respektive elnätsbolag i appen. Uppgifterna kan vara inaktuella och är inte en beräkning av din kostnad. Kontrollera alltid ditt elnätsbolags aktuella villkor.

## Funktioner

- **Fullskärmsläge**: Visar tydligt om det är höglast eller låglast
- **Flera nätbolag**: Välj ditt elnätsbolag från en lista
- **Automatisk uppdatering**: Statusen uppdateras automatiskt
- **Svenska helgdagar**: Tar hänsyn till röda dagar och helger

## Utveckling

Kräver Node.js 24 eller senare och npm. Installera de låsta beroendena och verifiera ändringar med:

```bash
npm ci
npm test
npm run build
```

`npm run build` kör TypeScript-kontrollen och skapar produktionsbygget i `dist/`. Testerna körs med Node.js inbyggda testlöpare. Kör `npm run dev` för utvecklingsservern eller `npm run preview` för att visa produktionsbygget.

Bolagsuppgifterna finns i `src/companies.json`. Varje bolag behöver ett säkert ID med gemener, siffror och bindestreck, höglastmånader mellan 1 och 12, ett timintervall, veckodagsinställning och giltiga koordinater. Bygget validerar filen och skapar en statisk sida för varje aktivt bolag.

## Eltariff-API

Appen stöder import av tariffresponsen från Eltariff-API:s `GET /tariffs`. Använd `parseEltariffTariffsResponse` från `src/eltariff.ts` med det JSON-parsade svaret. Funktionen kontrollerar svarskuvertet och tariffens grundfält, och returnerar tariffdata samt `calendarPatterns`. Den accepterar också RI-SE:s äldre Jämtkraft-exempel, där `calendarPatterns` saknas. Exemplet finns i `test/fixtures/tariffs-response-jamtkraft.json`; testerna körs i CI med `npm test`.

Se [Eltariff-API:s specifikation](https://github.com/RI-SE/Eltariff-API) för `GET /tariffs`-formatet och andra endpoints. Effektavgift importerar data men tillhandahåller ingen Eltariff-export.

## Deployment

Applikationen deployeras automatiskt till GitHub Pages när ändringar pushas till `main`-branchen.

## Teknik

- TypeScript
- Vite
- Vanilla JavaScript (ingen ramverk)
- CSS3

## Licens

ISC
