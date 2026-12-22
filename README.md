# nono

Voorstel voor een website, gemaakt door Samuel. Nog geen officiële site: bovenaan staat een demobalk en zoekmachines worden geweigerd (`noindex`).

**Probleem:** De zaak is pas open sinds 2026 en bestaat online alleen uit filmpjes en een reservatiepagina. Openingsuren en wat er te eten is vind je niet op één plek, en Google toont andere uren dan TikTok.

**Oplossing:** Eén pagina met alles, in het Nederlands en het Engels. Bezoekers maken in drie tikken een uitnodiging voor hun vrienden in WhatsApp, met dag, uur, adres en een link om te reserveren. Elke uitnodiging brengt een tafel vol mee.

## Feiten en bronnen
| Feit | Bron |
|---|---|
| Adres Lange Violettestraat 42, telefoon 0456 96 24 39 | Google Maps |
| Nono BV, BE 1034.640.602, opgericht op 20 februari 2026 | Companyweb |
| Arno (26) opent zijn eerste eigen zaak, klanten moeten met een goed gevoel weggaan | Kop van een nieuwsartikel, overgenomen op nieuwsdump.be |
| De hele dag brunch en lunch, huisgemaakt gebak, specialty coffee, glutenvrij, vegan en vegetarisch mogelijk, onder € 25 | Eigen pagina op Zenchef |
| Ma tot vr 11:00 tot 17:00, za en zo 9:00 tot 16:00 | Filmpje van een foodaccount op TikTok, zomer 2026 |
| Dinsdag 10:00 tot 16:00 | Google Maps, december 2026, wijkt af |
| Logo, kleuren, lampen, tegels en stoelen | Foto van de zaak op Google Maps. Het logo is overgetekend van de muur. |

## Nog na te vragen bij de zaak
- De juiste openingsuren, zeker op dinsdag.
- De kaart met prijzen en allergenen. Die komt op de site zodra de zaak ze doorgeeft. De QR-code op tafel kan er ook naartoe wijzen.
- Of het logo als origineel bestand bestaat.
- Of WhatsApp op het nummer van de zaak werkt.
- Of er studenten nodig zijn en voor welke taken.
- Toestemming voor de foto van de zaal, of eigen foto's.

## Hoe het werkt
Gewone HTML, CSS en JavaScript, geen bouwstap. Openen kan met `index.html`, online zetten kan met GitHub Pages (branch `main`, map `/`).

- `js/zaak.js`: gegevens van de zaak (openingsuren, telefoon). Hier pas je de uren aan.
- `js/site.js`: de functies van deze site. `js/basis.js`: menu, live openingsuren, berichtvenster. `js/laad.js`: laadscherm.
- `css/site.css`: de stijl van de zaak. `css/basis.css`: gedeelde bouwstenen.
- Testen op een ander moment: zet `?nu=5-10:30` achter het adres (0 is maandag, dan het uur).

Zodra de zaak akkoord is: demobalk weg, `noindex` weg, foto's van de zaak erin en de knoppen laten versturen in plaats van het voorbeeld tonen.
