import { PrivacyRij, Tellers, Tijdlijn, WieZietWat } from '@/components/rethink/CaseVisuals'
import Image from 'next/image'
import type { Case } from '@/components/rethink/RethinkCase'

// W-946. Case van de lustrumveiling van KBS Laurentius (1 dec 2026, Koen: "case
// pagina voor stevin.ai bouwen, let ook op de privacy die we hebben ingebouwd").
// Zelfde regel als de andere cases: een klant bij naam, alleen cijfers uit het
// dossier, en de pagina staat op noindex en niet in de sitemap, het overzicht of
// de carrousel tot de school akkoord is op de naam en het bedrag.
//
// Bronnen: Stevin-company/legal/klanten/kbs-laurentius/LOGBOEK.md (uitslag uit de
// database, alleen gelezen, 30 nov 2026 19:11: 500 geldige biedingen, 129 van 129
// kavels met een bod, 77 winnaars, som van de hoogste geldige biedingen 5786),
// de eigen CLAUDE.md en spelregelspagina van laurentius-veiling, en de migraties
// in die repo (tabelrechten dicht voor anon en authenticated, tellers zonder IP).
// Privacyclaims zijn tegen de code gelezen, niet uit het plan: het plan en de
// bouw liepen op twee punten uit elkaar (minimale verhoging, back-up van de mini).
//
// Wat hier niet staat: bedragen over onze eigen inzet, de naam van de contactpersoon,
// namen van ouders, de AI-leverancier, en de namen van de hosting- en databaseleverancier.
export const CASE: Case = {
  eyebrow: 'Klantcase: KBS Laurentius, Breda',
  kop: 'Een veiling voor een hele school.',
  accent: 'Zonder dat ouders gevolgd werden.',
  knop: 'case_laurentius_kop',
  lede: 'Voor het lustrum van KBS Laurentius bouwden we een online veiling voor het schoolreisje. Ouders boden met hun eigen naam en mailadres, dus de privacy moest kloppen voordat het eerste bod viel. Op 30 november sloot de veiling om 19:00. Alle 129 kavels hadden een bod.',
  boven: (
    <div className="mb-10 inline-flex max-w-full flex-wrap items-center gap-x-8 gap-y-4 rounded-2xl border border-border bg-white px-6 py-5 shadow-[0_8px_30px_rgba(10,22,40,0.08)]">
      <Image
        src="/images/cases/kbs-laurentius-logo.png"
        alt="Logo van KBS Laurentius, met de tekst Met zin naar school"
        width={900}
        height={386}
        className="h-auto w-[170px] sm:w-[210px]"
        priority
      />
      <div className="border-l-4 border-[#38B048] pl-5">
        <p className="m-0 font-display text-[13px] font-bold uppercase tracking-[0.1em] text-[#024773]">Lustrumveiling voor het schoolreisje</p>
        <p className="m-0 mt-1 text-[15px] text-[#2A3A54]">13 tot 30 november 2026, gebouwd door Stevin.AI</p>
      </div>
    </div>
  ),
  beeld: <WieZietWat voorbeeld="Voorbeeld met verzonnen gegevens: zo ziet een bod er voor een andere ouder uit, en zo voor de commissie." />,
  probleemKop: 'Waar de school mee zat.',
  problemen: [
    {
      t: 'Ouders laten bieden met hun naam en mailadres',
      d: 'Een veiling kan niet zonder gegevens van bieders. Het zijn gegevens van ouders van kinderen die op school zitten, dus ze mogen nergens terechtkomen waar ze niet horen.',
    },
    {
      t: 'Bereikbaar voor de school, onzichtbaar voor de rest',
      d: 'Kavels, foto’s en namen zijn voor ouders en bekenden met de veilingcode. Niemand die toevallig zoekt mag er via Google op uitkomen.',
    },
    {
      t: 'Een commissie van vrijwilligers die het zelf moet kunnen beheren',
      d: 'Kavels toevoegen, foto’s plaatsen, een bod weghalen bij een vergissing en op het eind de winnaars downloaden. Zonder dat daar iemand voor hoeft te programmeren.',
    },
    {
      t: 'Eerlijk tot op de seconde',
      d: 'In de laatste minuut bieden honderden gezinnen tegelijk. Dan mag een bod niet kwijtraken of dubbel tellen, en er is geen verlenging.',
    },
  ],
  aanpakKop: 'Eerst de privacy, dan pas de veiling.',
  aanpakZin: 'De belangrijkste keuzes over gegevens stonden vast voordat we gingen bouwen. Dit is wat er in de site zit.',
  aanpak: [
    {
      t: 'Dicht voor zoekmachines en onbekenden',
      d: 'Je komt alleen binnen met de veilingcode uit de schoolapp of via de QR-code. Elke pagina en elke foto zit achter die inlog en vraagt zoekmachines om er niet in te komen. We testen dat zelf, als Google en als gewone bezoeker, voordat de site open gaat.',
    },
    {
      t: 'Zo weinig mogelijk gegevens',
      d: 'Bij een bod vragen we alleen je naam en je mailadres. Geen telefoonnummer en geen gegevens van kinderen. Andere ouders zien je voornaam, de eerste letter van je achternaam en het bedrag. Je mailadres en volledige naam ziet alleen de commissie.',
    },
    {
      t: 'Geen tracking',
      d: 'Geen Google Analytics, geen heatmaps en geen cookiebanner. De site zet één cookie, om je ingelogd te houden. De meting bestaat uit tellers per dag: hoeveel bezoeken, hoeveel biedingen, hoeveel geweigerde codes. Geen naam, geen cookie en geen IP-adres in die tellers. Je telefoon onthoudt je naam en mailadres voor het formulier, en dat blijft op je telefoon.',
    },
    {
      t: 'Een database waar de browser niet bij kan',
      d: 'Alleen de server praat met de database. Met de openbare sleutel geeft elke tabel een weigering, en dat hebben we in productie gecontroleerd. De foto’s staan in een privé-opslag en gaan alleen via de site naar ingelogde ouders. Bij het uploaden verdwijnen de locatie en het toestel uit de foto: een foto van een klimrek bleek in onze eigen test een GPS-locatie te dragen.',
    },
    {
      t: 'Eén winnaar per kavel, ook bij gelijke biedingen',
      d: 'In onze test kwamen tien gelijke biedingen op hetzelfde moment binnen. Er werd er precies één geplaatst en negen kregen te horen dat het bod te laag was. Een flink hoger bod vraagt een extra bevestiging, zodat een typefout niet stil doorgaat.',
    },
    {
      t: 'Een mail bij overboden worden, met afmeldlink',
      d: 'Wie wordt overboden, krijgt een mailtje met de kavel en het nieuwe hoogste bod. Hooguit één per uur (in de laatste drie uur vaker), niet ’s nachts, en onder elk mailtje staat een afmeldlink. In die link staat geen mailadres.',
    },
    {
      t: 'Duidelijke rollen en een einddatum',
      d: 'De school is verantwoordelijk voor de gegevens. Wij verwerken ze in opdracht van de school, in een database in Frankfurt. De veiligheidskopie staat versleuteld op een computer van ons in Nederland. Na de overdracht aan de winnaars, uiterlijk eind december 2026, wissen we alles, ook die kopie.',
    },
  ],
  aanpakBeeld: (
    <PrivacyRij
      items={[
        { icoon: 'slot', getal: 'Inlog', label: 'voor elke pagina en elke foto' },
        { icoon: 'oog', getal: '0', label: 'trackers en heatmaps' },
        { icoon: 'koekje', getal: '1', label: 'cookie, alleen voor de inlog' },
        { icoon: 'database', getal: 'Dicht', label: 'voor de openbare sleutel, alleen de server erbij' },
        { icoon: 'klok', getal: 'Eind dec', label: 'alle gegevens gewist, ook de kopie' },
      ]}
    />
  ),
  uitkomstKop: 'Wat het opleverde.',
  uitkomstBeeld: (
    <div>
      <Tellers
        items={[
          { getal: '129 van 129', label: 'kavels kregen een bod' },
          { getal: '500', label: 'geldige biedingen in zeventien dagen' },
          { getal: '77', label: 'winnaars, die de school zelf mailt over ophalen en betalen' },
        ]}
      />
      <div className="mt-12">
        <Tijdlijn
          stappen={[
            { datum: '13 november', t: 'Open', d: 'Ouders komen binnen met de veilingcode, om 15:00.' },
            { datum: '30 november', t: 'Dicht', d: 'Om 19:00 precies op de klok van de site. Laatste bod om 18:59:59.' },
            { datum: '1 tot 9 december', t: 'Betalen en ophalen', d: 'Op school. De school mailt de winnaars zelf.' },
            { datum: 'Eind december', t: 'Alles gewist', d: 'Database, foto’s en de veiligheidskopie.' },
          ]}
        />
      </div>
      <figure className="m-0 mt-12 flex flex-col gap-6 sm:flex-row sm:items-center">
        <Image
          src="/images/cases/kbs-laurentius-albert-heijn.jpg"
          alt="Het team van Albert Heijn Valkeniersplein voor de winkel"
          width={387}
          height={516}
          className="h-auto w-full max-w-[240px] rounded-2xl object-cover shadow-[0_8px_30px_rgba(10,22,40,0.08)]"
        />
        <figcaption className="max-w-[460px] text-[16px] leading-[1.55] text-[#2A3A54]">
          <strong className="block font-display text-[18px] text-primary">Ook de buurt deed mee.</strong>
          Albert Heijn Valkeniersplein is een trouwe sponsor van de school dit schooljaar. Het team stond op de foto die de school op de veilingsite zette.
        </figcaption>
      </figure>
    </div>
  ),
  cijfers: [
    {
      getal: '€ 5.786',
      uitleg: 'is de som van de hoogste biedingen, voor het schoolreisje. Betalen en ophalen gebeurt op school.',
    },
    {
      getal: '0',
      uitleg: 'trackers, heatmaps en cookiebanners op de site. Een cookie voor de inlog, meer niet.',
    },
  ],
  bron: 'Bron: de veilingdatabase, alleen gelezen op 30 november 2026 om 19:11, na de sluiting om 19:00. De som is het hoogste geldige bod per kavel, opgeteld. Betalen en ophalen loopt van 1 tot en met 9 december, dus wat er is binnengekomen is nog niet nagekeken. Het wissen eind december was op 1 december 2026 nog niet gedaan. De tellers van de meting bevatten geen IP-adres; een aparte teller tegen het raden van de veilingcode kijkt wel per minuut naar het adres van de aanvraag, en of die regels worden opgeruimd is niet nagekeken. Of alle mails over een overbod zijn aangekomen is ook niet nagekeken.',
}

export const META = {
  path: '/case-studies/lustrumveiling',
  title: 'Klantcase KBS Laurentius: een veiling zonder tracking',
  description: 'Een online veiling voor een basisschool: 129 kavels, 500 biedingen en de privacy ingebouwd. Zo pakten we het aan.',
}
