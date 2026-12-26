// W-078, 13 sep 2026. Klantlogos, met toestemming van alle genoemde bedrijven.
// Label bewust "Bedrijven waarvoor we werken": voor een deel van deze bedrijven
// bouwden wij de website, niet allemaal draaien op het platform. Een onjuist
// label is precies het soort claim dat de site-audit van 12 sep aanwijst.
// Herkomst per bestand staat in de HERKOMST-notities bij de bronbestanden.
// W-416, 1 okt 2026: Hans Schepers, Totaallobby en Autorijschool Bart erbij,
// op Koens verzoek. Dat draait twee eerdere keuzes terug: Bart stond eruit om
// de JPG met zwarte achtergrond, Totaallobby omdat het een boektitel van
// Parrhesia is en als tweede klant kan lezen. Koen wil hem er nu wel bij.
// - hans-schepers.svg: het nieuwe logo, richting "1. Evolutie" uit Stevin-Hub
//   clients/hansschepers/merk/logo-richtingen.html (Koen 1 okt: "hans moet
//   echt het nieuwe logo zijn"). Stoel plus naam, tekst als paden in Plus
//   Jakarta Sans zodat er geen font laadt.
// - autorijschool-bart.png: stevin-sites clients/bart/logo.jpg, zwarte
//   achtergrond omgezet naar transparant, wit en blauw beeld naar donker
//   (het blauw viel in grijstinten weg).
// - totaallobby.svg: de titel zoals op het omslag, gezet in Anton (het
//   lettertype van de Parrhesia-site), als paden zodat er geen font laadt.
// W-567, 17 okt 2026: Rigo Bouw en Sterker Witgoed erbij, op Koens verzoek.
// - rigo-bouw.png: rigobouwbv.nl, /manus-storage/FullLogo_Transparent3, al
//   transparant; alleen de lege rand eraf en verkleind naar 160 hoog.
// - sterker-witgoed.png: sterkerwitgoed.nl, wp-content/uploads/2025/03/
//   logo-sterkerwitgoed.png. Wit beeld op een gekleurd vierkant; dat vierkant
//   wordt in grijstinten een zwaar blok, dus net als bij Bart alleen het witte
//   beeld bewaard en donker gemaakt op transparant.
//   Bijgesteld na Koens blik op de live strook ("verhoudingen kloppen niet"):
//   Rigo werd in grijstinten fletser dan de rest, dus ook donker gemaakt zoals
//   Bart; de webadresregel onder Sterker eraf (onleesbaar op 44 hoog); beide
//   lager en lichter gezet zodat ze even zwaar ogen als Hans Schepers en Boersma.
// W-861, 23 nov 2026: Ecomy Energie erbij, op Koens verzoek (Marcel, klant).
// - ecomy.webp: het logo dat wij maakten (Stevin-company legal/klanten/
//   mbe-ecomy/logo/ecomy-logobundel/logo/ecomy-logo-donkergroen.png), lege
//   rand eraf en verkleind naar 160 hoog. Met negen logo's klopt de
//   rijindeling hieronder weer: telefoon 2, 3, 2, 2, tablet 5 en 4.
// 1 dec 2026: KBS Laurentius (Breda) erbij, op Koens verzoek, alleen het
// logo. kbs-laurentius.webp stond al op de Breda-pagina (officieel logo van
// de school, transparant, groen); hier grijs zoals de rest. Tien logo's:
// telefoon 2, 3, 3, tablet 5 en 5, desktop een regel zolang die past.
// W-1062, 25 dec 2026: Aqua Hersteldienst erbij, op Koens verzoek.
// - aqua-hersteldienst.webp: het logo dat wij maakten, lege rand eraf en verkleind
//   naar 160 hoog, niet vervormd. Elf logo's: telefoon 2, 3, 2, 2, 2, vanaf
//   768 breed 5 en 6.

type Klant = { src: string; naam: string; h: number; o: number }

// Hoogte EN dekking per logo met de hand gezet. Optisch even zwaar is iets
// anders dan even veel pixels: Tonissteiner is zwart en breed en drukt de rij
// plat, Antwerp Drone is lichtgrijs en valt juist weg. Daarom staat het zwarte
// woordmerk lager en lichter, en het grijze beeldmerk hoger en voller.
// mix-blend-mode multiply haalt de witte achtergrond uit de bestanden die er
// een hebben (Parrhesia), zonder de originelen te bewerken.
const KLANTEN: Klant[] = [
  { src: '/logos/klanten/antwerp-drone-company.webp', naam: 'Antwerp Drone Company', h: 44, o: 1 },
  { src: '/logos/klanten/tonissteiner.svg', naam: 'Tonissteiner', h: 23, o: 0.62 },
  { src: '/logos/klanten/parrhesia.webp', naam: 'Parrhesia', h: 40, o: 0.82 },
  { src: '/logos/klanten/totaallobby.svg', naam: 'Totaallobby', h: 36, o: 0.7 },
  { src: '/logos/klanten/hans-schepers.svg', naam: 'Hans Schepers Stoffering', h: 40, o: 0.75 },
  { src: '/logos/klanten/autorijschool-bart.webp', naam: 'Autorijschool Bart', h: 40, o: 0.9 },
  { src: '/logos/klanten/rigo-bouw.webp', naam: 'Rigo Bouw', h: 42, o: 0.7 },
  { src: '/logos/klanten/sterker-witgoed.webp', naam: 'Sterker Witgoed', h: 44, o: 0.65 },
  { src: '/logos/klanten/aqua-hersteldienst.webp', naam: 'Aqua Hersteldienst', h: 34, o: 0.75 },
  { src: '/logos/klanten/ecomy.webp', naam: 'Ecomy Energie', h: 25, o: 0.6 },
  { src: '/logos/klanten/kbs-laurentius.webp', naam: 'KBS Laurentius', h: 42, o: 0.95 },
]

const COPY = {
  nl: { label: 'Bedrijven waarvoor we werken' },
  en: { label: 'Companies we work for' },
} as const

function Logo({ src, naam, h, o }: Klant) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={naam}
      loading="lazy"
      decoding="async"
      style={{ height: `${h}px`, width: 'auto', maxWidth: '170px', objectFit: 'contain', filter: 'grayscale(1)', opacity: o, mixBlendMode: 'multiply' }}
    />
  )
}

// Vijf logo's op de homepage in plaats van elf (W-1076, Koen 26 dec 2026: "Ik
// wil ook vooral rust"). De volledige strook staat op de andere pagina's.
const VIJF = ['Hans Schepers Stoffering', 'Sterker Witgoed', 'Tonissteiner', 'Ecomy Energie', 'Aqua Hersteldienst']

export function KlantRij() {
  return (
    <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-10 gap-y-8 p-0 lg:justify-between">
      {VIJF.map((naam) => KLANTEN.find((k) => k.naam === naam)).map(
        (k) =>
          k && (
            <li key={k.src}>
              <Logo {...k} />
            </li>
          ),
      )}
    </ul>
  )
}

export default function KlantLogos({ locale }: { locale: string }) {
  const c = COPY[locale === 'en' ? 'en' : 'nl']

  return (
    <div className="bg-white border-y border-border">
      <div className="mx-auto max-w-[1200px] px-6 py-10">
        <p className="text-[11px] font-display font-bold text-muted uppercase tracking-[0.08em] text-center mb-6">
          {c.label}
        </p>
        {/* Rijen met de hand gebroken (W-535, 11 okt): de rij liep vrij af en
            liet op 980 en 1024 breed een logo alleen op de tweede regel staan,
            en op een telefoon rijen van twee, drie, een en een. Nu op een
            telefoon 2, 3, 2, op een tablet 4 en 3, en vanaf 900px alles op een
            regel (met kleinere tussenruimte tot 1024). De breuken zijn lege
            elementen van een hele regel breed. Breekpunt tussen (900px) staat
            in app/globals.css.
            W-567, 17 okt: met negen logo's past een regel pas vanaf 1280 breed
            (samen ca. 790px logo plus 8 keer 40px ruimte). Daarom nu op een
            telefoon 2, 3, 2, 2, van tablet tot 1280 5 en 4, en vanaf xl een
            regel. Breekpunt tussen is hier niet meer nodig.
            W-1062, 25 dec: elf logo's passen niet op een regel (de laatste viel
            alleen op de tweede). Daarom vanaf tablet overal 5 en 6. */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:gap-x-14">
          {KLANTEN.map((k, i) => [
            <Logo key={k.src} {...k} />,
            (i === 1 || i === 6 || i === 8) && <span key={`breuk-${i}`} aria-hidden="true" className="h-0 basis-full md:hidden" />,
            i === 4 && <span key="breuk-4" aria-hidden="true" className="h-0 basis-full" />,
          ])}
        </div>
      </div>
    </div>
  )
}
