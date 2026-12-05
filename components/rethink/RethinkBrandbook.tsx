import Image from 'next/image'
import { User } from 'lucide-react'
import { DonkerBlok, Kennismaken, PaginaKop, Punten, h2Stijl, tekst } from './RethinkBlokken'

// /brandbook (W-972). Tekst van Koen, 4 dec 2026. Nog niet live: Koen leest
// de tekst eerst. Volgorde: probleem, voor en na, hoe het werkt, wat we
// koppelen, kaders, kennismaking. Het Sterker-voorbeeld vraagt toestemming
// van Sterker voor het live gaat.

const STAPPEN = [
  { t: 'Je vraagt', d: 'In gewone taal, in je eigen AI-assistent: wat, waar, wanneer en voor welk kanaal.' },
  { t: 'Stevin pakt het brandbook', d: 'Het sjabloon, het logo, de lettertypes en de toon van je bureau, plus de gegevens van je vestiging.' },
  { t: 'De medewerker controleert', d: 'Tijd, tekst en formaat nakijken, printen of inplannen. Klaar.' },
]

const GEHEUGEN = [
  { t: 'Merkregels', d: 'Logo, kleuren, lettertypes, toon en wat nooit mag.' },
  { t: 'Goedgekeurde bestanden', d: 'Logo’s, beelden en sjablonen die het bureau heeft vrijgegeven.' },
  { t: 'Sjablonen', d: 'Poster, social post, mail, met de velden die een vestiging mag invullen.' },
  { t: 'Bedrijfsgegevens', d: 'Vestigingen, openingstijden, aanbod, contactpersonen.' },
  { t: 'Wat werkte per vestiging', d: 'Welke boodschap aanvragen en opdrachten opleverde.' },
]

const KADERS = [
  { t: 'Wat de medewerker aanpast', d: 'Locatie, datum en tijd. Meer niet.' },
  { t: 'Wat vastligt', d: 'Het logo, de lettertypes, de kleuren en de opmaak van het bureau.' },
  { t: 'Waar marketing eerst meekijkt', d: 'Een nieuwe aanbieding of campagneclaim.' },
]

const MATEN = [
  { kg: 7, n: 1, wie: '1 persoon' },
  { kg: 8, n: 2, wie: '2 personen' },
  { kg: 9, n: 3, wie: '3 tot 4' },
  { kg: 10, n: 4, wie: '5 of meer' },
]

const FOUT = [
  'Vijf dingen vragen tegelijk om aandacht: kop, pictogrammen, foto, voordelen en telefoonnummer.',
  'Een beeld dat er elke keer anders uitziet, ook als het logo klopt.',
  'Niemand heeft gecontroleerd of het bij het merk past.',
]

const GOED = [
  'Eén vraag en in één oogopslag het antwoord: vier maten, vier getallen.',
  'Logo, kleuren en lettertype komen uit het brandbook, niet uit een prompt.',
  'De medewerker past alleen aan wat het bureau heeft vrijgegeven.',
]

function Lijst({ items }: { items: string[] }) {
  return (
    <ul className={`m-0 list-none space-y-3 p-0 ${tekst}`}>
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-[11px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          {i}
        </li>
      ))}
    </ul>
  )
}

export default function RethinkBrandbook() {
  return (
    <main className="bg-white">
      <PaginaKop
        brein="alles"
        eyebrow="Brandbook"
        kop="Jouw brandbook"
        accent="× Stevin.AI"
        knop="brandbook_kop"
        lede={
          <p className="m-0">
            Je vestiging heeft vandaag een poster nodig. Je bureau heeft de huisstijl al uitgewerkt. Met Stevin kan een medewerker die poster
            zelf maken, binnen de kaders die jullie hebben afgesproken.
          </p>
        }
      />

      {/* 1. Het probleem, met het voorbeeld. */}
      <section className="px-6 pb-24 pt-20 sm:pt-24">
        <div className="mx-auto grid max-w-[1152px] items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div>
            <h2 className="m-0 max-w-[18ch] font-display font-extrabold text-primary" style={h2Stijl}>
              Een poster aan de deur, zonder de kaders van het merk
            </h2>
            <p className={`m-0 mt-6 ${tekst}`}>
              Je kent ze wel, de marketeers die proberen te scoren over de rug van een lokale vestiging met een functionele, met AI gemaakte
              poster aan de deur.
            </p>
            <p className={`m-0 mt-5 ${tekst}`}>
              Niet elke vestigingsmanager of vloermedewerker heeft tijd en kunde voor een merkstijl. Dat begrijpen wij, en daar hebben we de
              oplossing voor: een MCP van jouw brandbook, die we koppelen aan je eigen AI-assistent. Die blijft dan altijd binnen de kaders.
            </p>
          </div>
          <figure className="m-0">
            <div className="overflow-hidden rounded-[14px] border border-border">
              <Image
                src="/brandbook/voor-poster.webp"
                alt="Twee posters achter glas over een verbouwing, in het Engels en het Nederlands, met 'Fuck AI' erop geschreven. Logo's zijn onscherp gemaakt."
                width={1600}
                height={1200}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-[15px] leading-[1.5] text-[#2A3A54]">
              Een verbouwingsposter van een grote keten, in twee talen met AI gemaakt. Iemand schreef er een reactie op.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2. Voor en na. */}
      <section className="bg-[#F7F8FA] px-6 py-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Van dit, naar dit
          </h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <figure className="m-0">
              <div className="overflow-hidden rounded-[14px] border border-border bg-white">
                <Image
                  src="/brandbook/voor-sterker.webp"
                  alt="Banner voor een witgoedwinkel met de vraag hoeveel kg wasmachine je nodig hebt, met veel tekst, pictogrammen en beeld tegelijk"
                  width={1400}
                  height={788}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="aspect-[4/3] h-auto w-full object-cover object-left"
                />
              </div>
              <figcaption className="mt-3 text-[15px] leading-[1.5] text-[#2A3A54]">
                Snel gemaakt met AI zonder de kaders van het merk. Veel tegelijk, alles even luid.
              </figcaption>
              <div className="mt-6">
                <Lijst items={FOUT} />
              </div>
            </figure>

            <figure className="m-0">
              <div
                className="relative flex aspect-[4/3] flex-col overflow-hidden rounded-[14px] border border-border bg-white"
                role="img"
                aria-label="Voorbeeld in de huisstijl van Sterker Witgoed: Hoeveel kg wasmachine heb ik nodig, met vier gezinsmaten van 7 tot 10 kg"
              >
                <div className="flex flex-1 flex-col justify-between px-[6%] pb-[4%] pt-[5%]">
                  <Image src="/brandbook/sterker-logo.webp" alt="" width={824} height={236} className="h-auto w-[34%]" />
                  <p className="m-0 font-display text-[clamp(22px,3.3vw,40px)] font-extrabold leading-[1.04] tracking-[-0.025em] text-[#0A2A52]">
                    Hoeveel kg wasmachine
                    <br />
                    <span className="text-[#1565C0]">heb ik nodig?</span>
                  </p>
                  <div className="grid grid-cols-4 gap-[3%]">
                    {MATEN.map((m) => (
                      <div key={m.kg} className="rounded-[10px] bg-[#EEF4FB] px-2 py-[10%] text-center">
                        <div className="flex h-4 items-end justify-center gap-px text-[#1565C0] sm:h-5">
                          {Array.from({ length: m.n }).map((_, i) => (
                            <User key={i} className="h-full w-auto" strokeWidth={2.4} aria-hidden="true" />
                          ))}
                        </div>
                        <p className="m-0 mt-1 font-display text-[clamp(22px,3.2vw,40px)] font-extrabold leading-none tracking-[-0.03em] text-[#0A2A52]">
                          {m.kg}
                          <span className="ml-0.5 text-[0.45em] font-bold tracking-normal">kg</span>
                        </p>
                        <p className="m-0 mt-1.5 text-[clamp(10px,1.15vw,14px)] leading-tight text-[#3B5373]">{m.wie}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between bg-[#0A2A52] px-[6%] py-[3.2%] text-[clamp(11px,1.3vw,15px)] text-white">
                  <span className="font-bold">Refurbished met garantie</span>
                  <span className="text-white/75">Advies? Bel 085 0602717</span>
                </div>
              </div>
              <figcaption className="mt-3 text-[15px] leading-[1.5] text-[#2A3A54]">
                Dezelfde uiting met het brandbook. Voorbeeld, nog niet door Sterker gezien.
              </figcaption>
              <div className="mt-6">
                <Lijst items={GOED} />
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. Hoe het werkt. */}
      <DonkerBlok seed={41} label="Zo werkt het">
        <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-white" style={h2Stijl}>
          Van één vraag naar een poster voor de deur
        </h2>
        <blockquote className="m-0 mt-8 max-w-[680px] border-l-2 border-accent pl-5 text-[20px] leading-[1.5] text-white">
          &ldquo;Vrijdag sluiten we in Breda om 16.00 uur. Maak een A4 voor op de deur en een bericht voor Instagram.&rdquo;
        </blockquote>
        <p className="m-0 mt-8 max-w-[680px] text-[18px] leading-[1.6] text-white/75">
          Stevin gebruikt het postersjabloon van je bureau en schrijft een korte tekst. De dag en sluitingstijd staan groot genoeg om ze bij de
          ingang te lezen. Voor Instagram krijgt dezelfde boodschap het juiste formaat.
        </p>
        <Punten items={STAPPEN} donker kolommen={3} />
        <p className="m-0 mt-10 max-w-[680px] text-[18px] leading-[1.6] text-white/75">
          Dat scheelt een briefing, een zoektocht naar het juiste logo en een correctieronde over iets wat al in het brandbook staat.
        </p>
      </DonkerBlok>

      {/* 4. Wat we koppelen. */}
      <section className="px-6" style={{ paddingTop: 104, paddingBottom: 32 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            De beste modellen voor jouw werk
          </h2>
          <p className={`m-0 mt-8 max-w-[720px] ${tekst}`}>
            We koppelen je brandbook via MCP aan Stevin. Via de MCP van je brandbook haalt Stevin de merkregels en goedgekeurde bestanden op.
            Via de MCP van Stevin komen daar de bedrijfsgegevens bij die je team mag gebruiken. MCP is de standaard waarmee een AI-toepassing
            zulke bronnen en hulpmiddelen kan raadplegen.{' '}
            <a
              href="https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro"
              className="text-accent underline underline-offset-4"
              rel="noopener"
            >
              modelcontextprotocol.io
            </a>
          </p>
          <p className={`m-0 mt-5 max-w-[720px] ${tekst}`}>
            Welke modellen we inzetten, hangt af van de klus. Voor een deurposter telt vooral dat de tekst helder is en de opmaak klopt. Voor
            een lokale campagne wil je ook weten welke boodschap eerder opdrachten opleverde. Dan gebruikt Stevin een datamodel dat campagnes,
            aanvragen en opdrachten aan elkaar koppelt. Zo kan je team een nieuwe uiting baseren op wat er in die vestiging werkt.
          </p>
          <h3 className="m-0 mt-14 font-display text-[22px] font-bold text-primary">Wat er in het geheugen van je merk komt</h3>
          <Punten items={GEHEUGEN} kolommen={3} />
        </div>
      </section>

      {/* 5. Kaders. */}
      <section className="px-6 pb-24" style={{ paddingTop: 96 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Jouw bureau bepaalt de kaders
          </h2>
          <p className={`m-0 mt-8 max-w-[720px] ${tekst}`}>
            Je bureau of marketingteam legt vast wat een medewerker zelf mag aanpassen. Wil iemand een nieuwe aanbieding of campagneclaim
            gebruiken? Dan kun je afspreken dat marketing eerst meekijkt.
          </p>
          <Punten items={KADERS} kolommen={3} />
          <p className={`m-0 mt-10 max-w-[720px] ${tekst}`}>
            Zo kan de vestiging door als er vandaag iets op de deur moet. En kan je bureau zijn tijd besteden aan het concept voor de volgende
            campagne.
          </p>
        </div>
      </section>

      <Kennismaken
        kop="Probeer het met je eigen brandbook"
        zin="Welke uiting vraagt jouw team steeds opnieuw aan bij marketing? Neem die mee naar de demo. Dan bekijken we samen wat je kunt vastleggen, wat je medewerkers zelf kunnen doen en waar je goedkeuring wilt houden."
      />
    </main>
  )
}
