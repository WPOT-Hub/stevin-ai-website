import Image from 'next/image'
import { Tellers } from '@/components/rethink/CaseVisuals'
import type { Case } from '@/components/rethink/RethinkCase'

// W-946. Case van de lustrumveiling van KBS Laurentius (1 dec 2026, Koen: "case
// pagina voor stevin.ai bouwen, let ook op de privacy die we hebben ingebouwd").
// Zelfde regel als de andere cases: een klant bij naam, alleen cijfers uit het
// dossier, en de pagina staat op noindex en niet in de sitemap, het overzicht of
// de carrousel tot de school akkoord is op de naam en het bedrag. Idem Albert
// Heijn Valkeniersplein en de mensen op de foto.
//
// Bronnen: Stevin-company/legal/klanten/kbs-laurentius/LOGBOEK.md (uitslag uit de
// database, alleen gelezen, 30 nov 2026 19:11), de CLAUDE.md en spelregelspagina
// van laurentius-veiling en de migraties in die repo. Privacyclaims zijn tegen de
// code gelezen, niet uit het plan.
// Koen 1 dec: "beetje ai slop geworden". Daarom bewust kaal: geen iconenkaarten, geen
// verzonnen voorbeeldgegevens, geen genummerde stapels. Korte, concrete zinnen.
export const CASE: Case = {
  eyebrow: 'Klantcase: KBS Laurentius, Breda',
  kop: 'Een online veiling voor een basisschool.',
  accent: 'Zonder dat iemand gevolgd werd.',
  knop: 'case_laurentius_kop',
  boven: (
    <Image
      src="/images/cases/kbs-laurentius-logo.png"
      alt="Logo van KBS Laurentius"
      width={900}
      height={386}
      className="mb-10 h-auto w-[180px] sm:w-[220px]"
      priority
    />
  ),
  lede: 'KBS Laurentius in Breda vierde een lustrum en veilde 129 kavels voor het schoolreisje. Wij bouwden de site. Ouders boden met hun naam en mailadres, dus we bewaarden zo weinig mogelijk en volgden niemand. Op 30 november sloot de veiling om 19:00. Elk kavel had een bod gekregen.',
  probleemKop: 'Waar het om draaide.',
  problemen: [
    {
      t: 'Gegevens van ouders',
      d: 'Wie biedt, geeft een naam en een mailadres. Dat zijn ouders van kinderen die op school zitten.',
    },
    {
      t: 'Alleen voor de school',
      d: 'Wie de code niet had, mocht niets zien. Ook Google niet.',
    },
    {
      t: 'Beheer door vrijwilligers',
      d: 'Kavels plaatsen, een fout bod weghalen en de winnaars downloaden moest kunnen zonder programmeur.',
    },
  ],
  aanpakKop: 'Zo hebben we het gebouwd.',
  aanpakZin: 'De keuzes over gegevens lagen vast voordat we begonnen.',
  aanpak: [
    {
      t: 'Alles achter een code',
      d: 'Je komt binnen met de code uit de schoolapp of via de QR-code. Elke pagina en elke foto zit daarachter en vraagt zoekmachines om weg te blijven. Dat testen we zelf, als Google en als gewone bezoeker.',
    },
    {
      t: 'Zo weinig mogelijk bewaard',
      d: 'Bij een bod: naam en mailadres. Geen telefoonnummer, niets over kinderen. Andere ouders zien je voornaam, de eerste letter van je achternaam en het bedrag. Je mailadres ziet alleen de commissie.',
    },
    {
      t: 'Niets gevolgd',
      d: 'Geen Google Analytics, geen heatmaps, geen cookiebanner. Eén cookie, voor de inlog. De meting telt alleen: bezoeken, biedingen en geweigerde codes per dag.',
    },
    {
      t: 'Database en foto’s dicht',
      d: 'Alleen de server praat met de database, de browser niet. De openbare sleutel krijgt overal een weigering, ook in productie. Bij het uploaden gaat de locatie uit de foto: een foto van een klimrek had in onze test een GPS-locatie.',
    },
    {
      t: 'Mail die je kunt stoppen',
      d: 'Wie wordt overboden, krijgt een mail. Hooguit één per uur, niet ’s nachts en met een afmeldlink waar geen mailadres in staat.',
    },
    {
      t: 'Alles weg na afloop',
      d: 'De school is verantwoordelijk voor de gegevens en wij verwerken ze, in een database in Frankfurt. De veiligheidskopie staat versleuteld op een computer van ons in Nederland. Uiterlijk eind december 2026 wissen we alles, ook die kopie.',
    },
  ],
  uitkomstKop: 'Wat het opleverde.',
  uitkomstBeeld: (
    <div>
      <Tellers
        items={[
          { getal: '129 van 129', label: 'kavels kregen een bod' },
          { getal: '500', label: 'geldige biedingen in zeventien dagen' },
          { getal: '77', label: 'winnaars' },
        ]}
      />
      <blockquote className="m-0 mt-12 max-w-[720px]">
        <p className="m-0 text-[20px] leading-[1.5] text-[#1f2933]">
          “Voor onze school heeft Koen een prachtige veilingwebsite gebouwd. De communicatie was geweldig: snel, prettig en duidelijk. Hij dacht proactief met ons mee, kwam met goede ideeën en zorgde voor een website die er niet alleen heel aantrekkelijk uitzag, maar ook ontzettend prettig en gebruiksvriendelijk werkte. We zijn ontzettend blij met het resultaat en de fijne samenwerking. Een absolute aanrader!”
        </p>
        <footer className="mt-4 text-[16px] leading-[1.55] text-[#2A3A54]">
          Irene D’Achard Van Enschut, leerkracht groep 8.1 van KBS Laurentius, in haar Google-review van 1 december 2026
        </footer>
      </blockquote>
      <figure className="m-0 mt-12">
        <Image
          src="/images/cases/kbs-laurentius-veilingsite.png"
          alt="De veilingsite van KBS Laurentius na sluiting: bovenaan de som van de hoogste biedingen, daaronder de categorieën en de eerste kavels"
          width={1204}
          height={992}
          className="h-auto w-full max-w-[720px] rounded-2xl border border-[#d6dde8]"
        />
        <figcaption className="mt-4 max-w-[560px] text-[16px] leading-[1.55] text-[#2A3A54]">
          De veilingsite op 1 december, na sluiting. Alleen kavels en bedragen, geen namen van ouders.
        </figcaption>
      </figure>
    </div>
  ),
  cijfers: [
    {
      getal: '€ 5.786',
      uitleg: 'is de som van de hoogste biedingen, voor het schoolreisje. Betalen en ophalen gebeurt op school.',
    },
  ],
  bron: 'Bron: de veilingdatabase, alleen gelezen op 30 november 2026 om 19:11, na de sluiting. De som is het hoogste geldige bod per kavel, opgeteld. Betalen en ophalen loopt van 1 tot en met 9 december, dus wat er is binnengekomen is nog niet nagekeken. Het wissen eind december was op 1 december 2026 nog niet gedaan. De tellers van de meting bevatten geen IP-adres; een aparte teller tegen het raden van de veilingcode kijkt wel per minuut naar het adres van de aanvraag, en of die regels worden opgeruimd is niet nagekeken. Of alle mails over een overbod zijn aangekomen is ook niet nagekeken.',
}

export const META = {
  path: '/case-studies/lustrumveiling',
  title: 'Klantcase KBS Laurentius: een veiling zonder tracking',
  description: 'Een online veiling voor een basisschool: 129 kavels en 500 biedingen, zonder dat iemand gevolgd werd. Zo bouwden we het.',
}
