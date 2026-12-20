# Petstore API testimise aruanne

**Õppija:** Artemi Pavljukovski, K-TA-23B  
**Õppeaine:** Automaattestimine ja UI testid

## Testitud API operatsioonid

`POST /pet`, `GET /pet/{petId}`, `PUT /pet`, `GET /pet/findByStatus`, `DELETE /pet/{petId}`, `GET /store/inventory`, `GET /store/order/{orderId}`.

## Stsenaariumid
- **Positiivsed:** TC-01 kuni TC-06, sh andmete säilimise kontroll.
- **Negatiivsed:** TC-07 kuni TC-10, TC-12 ja TC-14 (puuduv/vigane ID, vigane staatus, puuduvad väljad).
- **Piirjuht ja ebatavaline sisend:** TC-11, pikk Unicode'i sisaldav nimi.
- **Struktuurikontroll:** TC-13, laoseisu JSON ja arvväärtused.

## Käivitamise tulemused
**Testid pole veel käivitatud avaliku API vastu.** Pärast CI-d lisatakse siia täpne jooksu URL, läbitud ja nurjunud stsenaariumid ning probleemid.

## Tähelepanekud
Petstore API on avalik näidisteenus ja võib olla muutliku käitumisega. Spetsifikatsiooni ja tegeliku käitumise lahknevused dokumenteeritakse, mitte ei peideta.
