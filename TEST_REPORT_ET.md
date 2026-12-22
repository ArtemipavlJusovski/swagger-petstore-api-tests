# Petstore API testimise aruanne

**Õppija:** Artemi Pavljukovski, K-TA-23B  
**Õppeaine:** Automaattestimine ja UI testid  
**Kuupäev:** 20.12.2026

## Testitud operatsioonid

| Meetod | API tee | Test |
|---|---|---|
| POST | `/pet` | TC-01 ja TC-12; loomine ja puuduvad nõutud väljad |
| GET | `/pet/{petId}` | TC-02, TC-04, TC-07, TC-08 |
| PUT | `/pet` | TC-03; nime ja staatuse muutmine |
| GET | `/pet/findByStatus` | TC-05 ja TC-09; query-parameeter `status` |
| DELETE | `/pet/{petId}` | TC-06 ja TC-10 |
| GET | `/store/inventory` | TC-13; JSON ja kogused |
| GET | `/store/order/{orderId}` | TC-14; ID piirjuht |

Kaetud on **viis erinevat URL-i** ja **seitse HTTP-meetodi/URL-i kombinatsiooni**. Kokku on koodis **14 nimetatud TC-stsenaariumi**, millest positiivse CRUD-teekonna TC-01 kuni TC-06 on ühe ülemtesti alamosad (Node'i kokkuvõte arvestab lisaks ülemtesti).

## Käivitamine ja tulemus

- GitHub Actions: **https://github.com/ArtemipavlJusovski/swagger-petstore-api-tests/actions/runs/50641901258**
- Käivitus: Node.js 22, `npm test`, päris HTTPS-päringud `https://petstore.swagger.io/v2` aadressile.
- Testide kokkuvõte: **15 testi, 11 läbisid, 4 ebaõnnestusid**.
- CI tulemus: **failure**, kuna neli tegelikku vastust erinesid testides Swaggeri kirjeldusest võetud oodatud staatuskoodidest.
- HTTP-põhine CRUD-teekond, sealhulgas POST/GET/PUT/DELETE ning filtreerimine, läbis kõik TC-01–06 kontrollid.

## Leitud probleemid / lahknevused

| Test | Sisend | Oodatud | Tegelik | Märkus |
|---|---|---|---|---|
| TC-08 | GET `/pet/not-a-number` | HTTP 400 | **HTTP 404** | Vastuses `NumberFormatException`, mitte oodatud halva päringu staatus. |
| TC-09 | GET `/pet/findByStatus?status=invalid-QA-status` | HTTP 400 | **HTTP 200**, keha `[]` | Vale staatus võeti vastu ja tagastati tühi nimekiri. |
| TC-12 | POST `/pet` kehaga `{"id":123..., "status":"available"}` | HTTP 405 | **HTTP 200** | Puuduvad `name` ja `photoUrls`, kuid loomine aktsepteeriti. Server tagastas tühja `photoUrls` massiivi. |
| TC-14 | GET `/store/order/0` | HTTP 400 | **HTTP 404** | ID 0 on väljaspool kirjeldatud vahemikku; tegelik vastus on `Order not found`. |

Staatuskoodide ootused tulenevad **õpetaja ülesandes kirjeldatud vigaste sisendite testimise eesmärgist ja avaldatud Swagger v2 vastusekirjeldustest**. Eri rakendused võivad nende sisendite puhul valideerida erinevalt. Neid tulemusi tuleks käsitada **dokumentatsiooni ja teenuse tegeliku käitumise lahknevustena**, mitte tõendina kõigi nelja vea kohta rakenduse põhifunktsionaalsuses.

## Meetod ja piirangud

- Avalik Petstore on ühiskasutatav demo-API, seetõttu võivad tulemused varieeruda.
- Testid loovad unikaalseid looma-ID-sid ning proovivad need pärast kontrolli kustutada.
- Tehti reaalsed HTTP-kutsed. Mitte ühtegi läbikukkunud kontrolli ei peidetud ega märgitud sunniviisiliselt edukaks.
- Tulemused kehtivad ülaltoodud GitHub Actionsi käivituse kohta.

**Kood:** https://github.com/ArtemipavlJusovski/swagger-petstore-api-tests  
**Algne ülesanne:** vähemalt viis endpoint'i, positiivsed, negatiivsed ja piirjuhud; vastuste sisu, staatused ja andmed; GitHubi link ja lühike raport.

**Esitamise staatus:** GitHubis avaldatud, Teamsi ülesandes on 22.12.2026 seisuga nupp `Turn in late` olemas. Õppija peab lingid sinna ise lisama ja esitamise kinnitama; õpetajale saatmine ei ole veel kinnitatud.
