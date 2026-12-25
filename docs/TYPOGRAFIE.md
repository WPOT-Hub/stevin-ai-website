# Typografie stevin.ai: de heading-ladder

Datum: 2 augustus 2026, koppen op de pagina's herzien op 25 december 2026 (W-1070).
Dit is de bron van waarheid voor koppen op de hele site. Wie aan headings
werkt (mens, Claude of Codex) volgt dit document; afwijken = eerst dit
document aanpassen.

## De huisstijl op de pagina's (W-1070, 25 december 2026)

Volgt de huisstijlgids van 23 december 2026. Gaat voor op alles hieronder,
behalve in de Journal-leeskolom (`.journal-body` en de titel van een artikel).
Die blijft zoals hij was. De vier klassen staan in `app/globals.css`.

| Klasse | Waarvoor | Letter |
|---|---|---|
| `.kop` | elke H1 en elke sectiekop (H2) op een pagina | InterDisplay 800, hoofdletters, regelafstand 0.95, tracking -0.031em |
| `.kop-rust` | het tweede deel van een lange kop, op een eigen regel eronder | Inter 400, gewone letters, 0.7 van de kop |
| `.koplabel` | het blauwe label boven een kop | InterDisplay 500, hoofdletters, 12 tot 14px, spatie 2px |
| `.citaat` | een uitspraak van een klant of van Simon Stevin | InterDisplay 700 cursief, regelafstand 1.1, links uitgelijnd |

Koen vond een lange kop van vijf regels hoofdletters te druk en koos op
25 december 2026 voor twee letters: vet met rustige Inter eronder. Een kop die
op een telefoon meer dan drie regels hoofdletters wordt, krijgt een `.kop-rust`.
Een korte kop blijft helemaal in hoofdletters. Staat de kop in een tekstveld,
gebruik dan `KopTekst` uit `components/rethink/RethinkBlokken.tsx`.

Kleine tussenkoppen van 19 tot 24px houden InterDisplay Bold in gewone letters,
ook als het in de code een H2 is. Voorbeelden: "Lees verder", "Stel je vraag",
de kaarten op /case-studies en de uitslag- en wachtschermen van de scan.

De klassen zetten de letter, de pagina zet de maat en de kleur. Zet geen
`font-extrabold`, `lineHeight` of `letterSpacing` meer naast `.kop`.

Let op lange woorden. "Tevredenheidsgarantie" past in hoofdletters op een
telefoon alleen als de maat meeschaalt met het scherm.

## Het principe

In een brede kolom maak je hierarchie met massa. In een smalle leeskolom
maak je hierarchie met ruimte. De Journal-leeskolom is 680px; daar gaat
een kop een stap omlaag in formaat en twee stappen in gewicht, en
compenseert hij met witruimte erboven.

Tweede principe: **de ruimte boven een kop is ongeveer 3x de ruimte
eronder.** Dat bindt een kop aan de tekst die hij aankondigt.

Aanleiding: de Journal-H2 stond op 32/800, hetzelfde gewicht als de H1.
In de smalle kolom las elke tussenkop daardoor als een tweede titel.

Besluit 2 aug 2026 (Koen, na live beoordeling): de landingssecties
HOUDEN hun oorspronkelijke massa (48/800). Een verlaging naar 34/600 en
40/700 is geprobeerd en viel weg tegen de rest van de pagina. De regel
geldt dus letterlijk: alleen in de smalle leeskolom kalmeert de kop;
in de brede kolom doet massa het werk. H2 "nooit zwaarder dan 600"
geldt ALLEEN binnen .journal-body.

## De letter

**InterDisplay voor alle koppen, InterVariable voor alle lopende tekst.**
Zelf-gehost via next/font in `app/[locale]/layout.tsx`, bestanden in
`public/fonts/`. Beschikbare display-gewichten: 500, 600, 700, 800, 900.

Besluit 2 aug 2026 (Koen): geen nieuwe letter. Kandidaten (Schibsted
Grotesk, Cabinet Grotesk, General Sans, Bricolage Grotesque) zijn
bekeken en afgewezen ten gunste van de al gehoste InterDisplay.
Het onderscheid komt uit de ladder, niet uit de familie.

De oude situatie (Plus Jakarta Sans via een blokkerende Google-import op
regel 1 van `globals.css`, terwijl InterDisplay wel geladen maar nergens
gebruikt werd) is opgeruimd in commit `1cdb242`. Voeg NOOIT opnieuw een
Google Fonts-import toe.

## De ladder (desktop)

| Niveau | Context | Grootte | Gewicht | Line-height | Tracking | Marge boven/onder |
|---|---|---|---|---|---|---|
| H1 | hero | 64px | 700 | 1.05 | -0.035em | 0 / 24px |
| H1 | pagina zonder hero | 48px | 700 | 1.08 | -0.03em | 0 / 20px |
| H1 | Journal-titel | clamp(36,4.6vw,56) | 700 | 1.06 | -0.03em | 0 / 24px |
| H2 | landing, dienst, product | clamp(30,3.4vw,48) | 800 | 1.08 | -0.03em | sectie-padding / 20px |
| H2 | Journal-body | 27px | 600 | 1.25 | -0.02em | 48px / 16px |
| H3 | subsectie, kaart | 21px | 600 | 1.30 | -0.01em | 32px / 8px |
| H3 | Journal-body | 21px | 600 | 1.35 | -0.01em | 32px / 8px |

## Mobiel (onder 640px)

| Niveau | Grootte | Line-height | Tracking | Marge boven |
|---|---|---|---|---|
| H1 hero | 40px | 1.08 | -0.03em | 0 |
| H1 pagina | 34px | 1.10 | -0.028em | 0 |
| H2 landing | 28px | 1.18 | -0.022em | 64px |
| H2 Journal | 24px | 1.28 | -0.018em | 40px |
| H3 | 19px | 1.35 | -0.005em | 28px |

## Bron van waarheid in de code

1. **`app/globals.css`** is de enige plek waar heading-waarden staan.
   - `.journal-body h2 / h3`: bestaat, draagt de Journal-waarden. LIVE.
   - `@theme`-tokens plus drie semantische klassen `.h-hero`,
     `.h-section`, `.h-sub`: NOG TE BOUWEN (stap 2).
2. De globale regel `h1, h2, h3` blijft een vangnet: alleen font-family
   en een neutrale tracking, geen maten.
3. Landingspagina's gebruiken nu ~200 losse Tailwind-declaraties met
   negen verschillende tracking-waarden. Die worden in stap 3 pagina
   voor pagina vervangen door de drie klassen. Tot die tijd: geen nieuwe
   losse heading-stijlen toevoegen; nieuw werk gebruikt de klassen zodra
   ze bestaan.

## Harde randvoorwaarden

- **Geen enkele heading-TAG wijzigen.** Dit is presentatie. De regels
  van de release-audit (precies een H1, drie H2's per Journal-dispatch,
  Article/Breadcrumb-schema) staan los hiervan en blijven gelden.
- Binnen `.journal-body` is de H2 nooit zwaarder dan 600. Buiten de
  Journal dragen sectiekoppen bewust massa (800), zie het besluit
  hierboven.
- Overshoot, optische correcties en per-pagina uitzonderingen: eerst
  hier vastleggen, dan bouwen.

## Status

| Stap | Wat | Status |
|---|---|---|
| 1 | Font-swap naar InterDisplay + Journal-H2/H3-waarden | LIVE, commit `1cdb242`, 2 aug 2026 |
| 2 | Ladder-klassen `.h-hero` / `.h-page` / `.h-section` / `.h-sub` in globals.css | gedaan, 2 aug 2026 |
| 3 | Pagina's omgezet (185+ koppen, drie geautomatiseerde passes plus homepage handmatig) | gedaan, 2 aug 2026 |

Aantekeningen bij stap 3:

- **De klassen zetten bewust geen marges.** Ongelaagde CSS wint van
  Tailwinds utility-layer; marges zouden elke mb-* overrulen. Verticaal
  ritme blijft bij secties en spacing-utilities.
- **Juridische pagina's (terms, dpa, privacy, nda) zijn bewust niet
  omgezet**: documentmaten zijn daar correct.
- **Kleine label-koppen** (footerkopjes, eyebrows) zonder display-maat
  zijn bewust ongemoeid.
- **Legacy**: op veel koppen staat nog `font-extrabold` in de className
  terwijl inline `fontWeight: 600` wint. Rendert correct; de klasse is
  dode tekst. Opruimen mag, maar is cosmetisch.
- H1-onderscheid: wit-op-donker = hero (64), donker-op-licht =
  paginatitel (48).
