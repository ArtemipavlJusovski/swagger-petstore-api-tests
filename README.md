# Swagger Petstore — API automaattestid

**Õppija:** Artemi Pavljukovski (K-TA-23B)  
**Õppeaine:** Automaattestimine ja UI testid  
**Ülesanne:** Testing of Pet Store API-s (Tatjana Kirotar)

## Eesmärk
Kontrollida Swagger Petstore API toimimist päris HTTP-päringutega. Kasutatud on Node.js 22 sisseehitatud testiraamistikku (`node:test`) ja `fetch`-i; väliseid pakette pole vaja.

API dokumentatsioon: https://petstore.swagger.io/  
Tehniline kirjeldus: https://petstore.swagger.io/v2/swagger.json

## Käivitamine
```sh
npm test
```

GitHub Actions käivitab teste iga `push` korral ja salvestab väljundi artefaktina `petstore-api-results`.

## Kontrollitavad operatsioonid

| Meetod | Endpoint | Kontroll |
|---|---|---|
| POST | `/pet` | loomine, vigane sisend |
| GET | `/pet/{petId}` | ID järgi lugemine, vigane ja puuduv ID |
| PUT | `/pet` | uuendamine |
| GET | `/pet/findByStatus?status=...` | päringu parameeter, vigane staatus |
| DELETE | `/pet/{petId}` | kustutamine, puuduv ID |
| GET | `/store/inventory` | JSON objekt ja kogused |
| GET | `/store/order/{orderId}` | piirjuht |

Viis erinevat URL-i ja seitse meetodi/URL-i kombinatsiooni; positiivsed, negatiivsed ja piirjuhud. Koodis on 14 nummerdatud stsenaariumi TC-01 kuni TC-14 (osa neist on alamsed testid).

**Hoiatus:** teenus on avalik ühiskasutatav demo-API. Teised kasutajad võivad andmeid muuta. Negatiivsed testid võrdlevad vastuseid avaldatud Swagger v2 spetsifikatsiooniga ja võivad välja tuua vastuolusid. Reaalsed tulemused ja kõrvalekalded tuleb kirjeldada `TEST_REPORT_ET.md` failis.

## Esitamine
Õpetajale tuleb esitada GitHubi link ja lühike aruanne. Teamsi ülesanne oli 20.12.2026 seisuga `Inactive`; hilisema esitamise viis vajab kinnitust.
