# Het rijk van Chesselot: stand van zaken

**Speelbaar:** tien gebieden met opdrachten, een echte partij tegen Stockfish per gebied, loopwereld (Phaser 3.90, lokaal in `vendor/phaser`), schatkisten, 64 relikwieën, kasteel, kroniek, ridderdossier, **het Levende Schaakbord** (30 borden), **het mysterie van de Fluisteraar** (9 schaakraadsels, 8 verdachten), schaakmagie na een goede zet, en **de spiegel** (voorstel van de coach, weigerbaar).

**Talen:** Nederlands en Engels staan in `rijk-inhoud.mjs`, `rijk-levels.mjs` en `rijk-mysterie.mjs`. Elke andere taal is één bestand `rijk-talen/<taal>.txt` (`nummer|vertaling`, nummers uit `en.txt`). Is dat bestand volledig, dan bouwt de taal vanzelf mee, met de eigen coach. `9999` is de naam van de coach.
Nieuwe tekst: voeg `t('nl','en')` toe, zet de Engelse zin onderaan `en.txt` met een nieuw nummer, en vertaal dat nummer in elk bestand. De bouw stopt als er iets ontbreekt.

**Bouwen:** `node vertaling/build-uitleg.mjs && node vertaling/versie.mjs`. **Testen:** `node tests/test-rijk.mjs` (alle stellingen, routes, borden, raadsels en vertalingen).

**Voortgang** staat enkel op het toestel van de speler (`localStorage`, sleutel `realm-progress-v1`). Er worden geen leerlinggegevens bewaard of verstuurd.

**Bewust niet gemaakt:** klasopdrachten met bewaarde resultaten per leerling. Dat vraagt eerst een beslissing over privacy.

**Terugdraaien:** `git revert <commit>` en opnieuw publiceren. Het spel staat los van de rest: alleen `rijk.html`/`realm.html` en de balk bovenaan de startpagina (`ingang` in `build-rijk.mjs`) horen erbij.
