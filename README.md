# Dronetest

Øveprøve og studieverktøy for droneeksamen A2 og STS: [dronetest.ertvag.no](https://dronetest.ertvag.no)

© 2026 Stian Ertvåg

## Innhold

| Fil | Hva |
|---|---|
| `index.html` | Selve løsningen (kode, utseende og logikk) |
| `questions.json` | Spørsmålsbanken, med forklaringer og hvilke prøver hvert spørsmål hører til |
| `cards.json` | Emnekortene i studiemodus |
| `LICENSE` | Lisens for koden (AGPL-3.0) |
| `LICENSE-CONTENT` | Lisens for spørsmål og emnekort (CC BY-SA 4.0) |
| `manifest.webmanifest`, `sw.js` | Gjør at nettsiden kan installeres som app og brukes uten nett |
| `icons/` | App-ikoner og favicon |
| `logo/` | Logoen i SVG (mørk og lys tekst, og merket alene) |
| `CNAME` | Eget domene for GitHub Pages |

## Lisens

Dronetest er åpen kildekode med to lisenser:

- **Koden** (`index.html`) er lisensiert under GNU Affero General Public License versjon 3 (AGPL-3.0-only). Se `LICENSE`.
- **Innholdet** (`questions.json` og `cards.json`: spørsmål, forklaringer og emnekort) er lisensiert under Creative Commons Navngivelse-DelPåSammeVilkår 4.0 Internasjonal (CC BY-SA 4.0). Se `LICENSE-CONTENT`.

Du kan kopiere, endre, videreutvikle og publisere Dronetest, også i en egen versjon, så lenge du følger lisensene. Det betyr blant annet:

1. **Opphavsangivelsen skal beholdes:** «Dronetest © Stian Ertvåg» med lenke til https://dronetest.ertvag.no.
2. **Samme lisens:** Endrede versjoner skal ha samme lisens, AGPL-3.0 for koden og CC BY-SA 4.0 for innholdet. Kildekoden skal være tilgjengelig for brukerne.
3. **Endringer skal gå fram:** Det skal være tydelig at versjonen er endret, og av hvem.

### Tilleggsvilkår etter AGPL-3.0 § 7 b)

Alle kopier og endrede versjoner av koden skal vise opphavsangivelsen «Dronetest © Stian Ertvåg» med lenke til https://dronetest.ertvag.no synlig i brukergrensesnittet, sammen med informasjon om lisensene.

### Navn og logo (tilleggsvilkår etter AGPL-3.0 § 7 e)

Navnet «Dronetest» og logoen tilhører Stian Ertvåg og er ikke omfattet av lisensene. De kan brukes i uendrede kopier og i opphavsangivelsen, men ikke som navn eller logo på en endret versjon. Gi din versjon et eget navn og en egen logo, og behold opphavsangivelsen.

### Annen bruk

Ønsker du å bruke Dronetest på andre vilkår enn lisensene gir, må du ha skriftlig tillatelse fra Stian Ertvåg.

## Ansvarsfraskrivelse

Dronetest er en uoffisiell øveprøve og er ikke tilknyttet Luftfartstilsynet eller Statens vegvesen. Spørsmålene er laget etter EASAs pensum og regelverket for droner, og er ikke hentet fra Statens vegvesens oppgavebank. Sjekk alltid gjeldende regler hos Luftfartstilsynet. Løsningen leveres uten garanti, se lisensene.

## Kjøre lokalt

Spørsmålene og emnekortene lastes fra JSON-filene, så siden må åpnes via en webserver, ikke rett fra disken:

```
npx serve
```

eller

```
python3 -m http.server
```

Åpne deretter adressen som vises i terminalen.
