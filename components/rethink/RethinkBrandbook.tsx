import Image from 'next/image'
import { DonkerBlok, Kennismaken, PaginaKop, Punten, h2Stijl, tekst } from './RethinkBlokken'

// /brandbook (W-972). Tekst van Koen, 4 dec 2026. Nog niet live: Koen leest
// de tekst eerst. Het "na"-voorbeeld is een verzonnen vestiging, geen klant.

const KADERS = [
  { t: 'Wat de medewerker aanpast', d: 'Locatie, datum en tijd. Meer niet.' },
  { t: 'Wat vastligt', d: 'Het logo, de lettertypes, de kleuren en de opmaak van het bureau.' },
  { t: 'Waar marketing eerst meekijkt', d: 'Een nieuwe aanbieding of campagneclaim.' },
]

const GEHEUGEN = [
  { t: 'Merkregels', d: 'Logo, kleuren, lettertypes, toon en wat nooit mag.' },
  { t: 'Goedgekeurde bestanden', d: 'Logo’s, beelden en sjablonen die het bureau heeft vrijgegeven.' },
  { t: 'Sjablonen', d: 'Poster, social post, mail, met de velden die een vestiging mag invullen.' },
  { t: 'Bedrijfsgegevens', d: 'Vestigingen, openingstijden, aanbod, contactpersonen.' },
  { t: 'Wat werkte per vestiging', d: 'Welke boodschap aanvragen en opdrachten opleverde.' },
]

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

      <section className="px-6 pb-8 pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1152px]">
          <p className="m-0 max-w-[820px] font-display text-[22px] font-bold leading-[1.45] text-primary sm:text-[26px]">
            Je kent ze wel, de marketeers die proberen te scoren over de rug van een lokale vestiging met een functionele, met AI gemaakte poster aan de deur.
          </p>
          <p className={`m-0 mt-5 max-w-[720px] ${tekst}`}>
            Niet elke vestigingsmanager of vloermedewerker heeft tijd en kunde voor een merkstijl. Dat begrijpen wij, en daar hebben we de
            oplossing voor: een MCP van jouw brandbook, die we koppelen aan je eigen AI-assistent. Die blijft dan altijd binnen de kaders.
          </p>
          <p className={`m-0 mt-5 max-w-[720px] ${tekst}`}>
            We koppelen je brandbook via MCP aan Stevin. Zo kan je team in gewone taal om een ontwerp vragen. Het juiste logo, de lettertypes,
            de toon en de goedgekeurde opmaak staan al klaar.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24 pt-12">
        <div className="mx-auto max-w-[1152px]">
          <figure className="m-0 mb-16 max-w-[760px]">
            <div className="overflow-hidden rounded-[14px] border border-border">
              <Image
                src="/brandbook/voor-poster.webp"
                alt="Twee posters achter glas over een verbouwing, in het Engels en het Nederlands, met 'Fuck AI' erop geschreven. Logo's zijn onscherp gemaakt."
                width={1600}
                height={1200}
                sizes="(min-width: 1024px) 760px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-[15px] leading-[1.5] text-[#2A3A54]">
              Een verbouwingsposter van een grote keten, in twee talen met AI gemaakt. Iemand schreef er een reactie op. Dit gebeurt als
              een vestiging zelf een uiting maakt zonder de kaders van het merk.
            </figcaption>
          </figure>
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Van dit, naar dit
          </h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <figure className="m-0">
              <div className="overflow-hidden rounded-[14px] border border-border">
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
            </figure>

            <figure className="m-0">
              <div
                className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-[14px] bg-[#F7F8FA] p-6 sm:p-8"
                role="img"
                aria-label="Voorbeeldposter in de huisstijl van Sterker Witgoed: Hoeveel kg wasmachine heb ik nodig, met vier gezinsmaten en het telefoonnummer"
              >
                <Image src="/brandbook/sterker-logo.webp" alt="" width={412} height={118} className="h-auto w-[150px] sm:w-[190px]" />
                <div className="rounded-[14px] bg-[#0B3A6B] p-5 text-white sm:p-7">
                  <p className="m-0 font-display text-[clamp(26px,3.6vw,42px)] font-extrabold leading-[1.05] tracking-[-0.02em]">
                    Hoeveel kg wasmachine <span className="text-[#6CB8FF]">heb ik nodig?</span>
                  </p>
                  <p className="m-0 mt-4 text-[clamp(14px,1.6vw,17px)] text-white/80">
                    1 persoon 7 kg &middot; 2 personen 8 kg &middot; 3 tot 4 personen 9 kg &middot; 5 of meer 10 kg
                  </p>
                </div>
                <p className="m-0 text-[clamp(13px,1.5vw,16px)] font-bold text-[#0B3A6B]">Betrouwbaar in elk huis &middot; 085 0602717</p>
              </div>
              <figcaption className="mt-3 text-[15px] leading-[1.5] text-[#2A3A54]">
                Dezelfde uiting met het brandbook: vaste kleuren, een vraag, het antwoord en de pay-off. Voorbeeld, nog niet door Sterker gezien.
              </figcaption>
            </figure>
          </div>
          <div className="mt-10 grid gap-8 border-t border-border pt-8 lg:grid-cols-2">
            <ul className={`m-0 list-none space-y-3 p-0 ${tekst}`}>
              <li>Vijf dingen vragen tegelijk om aandacht: kop, pictogrammen, foto, voordelen en telefoonnummer.</li>
              <li>Een beeld dat er elke keer anders uitziet, ook als het logo klopt.</li>
              <li>Niemand heeft gecontroleerd of het bij het merk past.</li>
            </ul>
            <ul className={`m-0 list-none space-y-3 p-0 ${tekst}`}>
              <li>Eén vraag en het antwoord, in de vaste kleuren van het merk.</li>
              <li>Logo en pay-off komen uit het brandbook, niet uit een prompt.</li>
              <li>De medewerker past alleen aan wat het bureau heeft vrijgegeven.</li>
            </ul>
          </div>
        </div>
      </section>

      <DonkerBlok seed={41} label="Van één vraag naar een poster">
        <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-white" style={h2Stijl}>
          Van één vraag naar een poster voor de deur
        </h2>
        <blockquote className="m-0 mt-8 max-w-[680px] border-l-2 border-accent pl-5 text-[20px] leading-[1.5] text-white">
          &ldquo;Vrijdag sluiten we in Breda om 16.00 uur. Maak een A4 voor op de deur en een bericht voor Instagram.&rdquo;
        </blockquote>
        <p className="m-0 mt-8 max-w-[680px] text-[18px] leading-[1.6] text-white/75">
          Stevin gebruikt het postersjabloon van je bureau en schrijft een korte tekst. De dag en sluitingstijd staan groot genoeg om ze bij de
          ingang te lezen. Voor Instagram krijgt dezelfde boodschap het juiste formaat. De medewerker controleert de tijd, print de poster en
          zet het bericht klaar.
        </p>
        <p className="m-0 mt-5 max-w-[680px] text-[18px] leading-[1.6] text-white/75">
          Dat scheelt een briefing, een zoektocht naar het juiste logo en een correctieronde over iets wat al in het brandbook staat.
        </p>
      </DonkerBlok>

      <section className="px-6" style={{ paddingTop: 104, paddingBottom: 32 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            De beste modellen voor jouw werk
          </h2>
          <p className={`m-0 mt-8 max-w-[720px] ${tekst}`}>
            Via de MCP van je brandbook haalt Stevin de merkregels en goedgekeurde bestanden op. Via de MCP van Stevin komen daar de
            bedrijfsgegevens bij die je team mag gebruiken. MCP is de standaard waarmee een AI-toepassing zulke bronnen en hulpmiddelen kan
            raadplegen.{' '}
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
        </div>
      </section>

      <section className="px-6 pb-8" style={{ paddingTop: 96 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Wat er in het geheugen van je merk komt
          </h2>
          <Punten items={GEHEUGEN} kolommen={3} />
        </div>
      </section>

      <section className="px-6 pb-24" style={{ paddingTop: 80 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Jouw bureau bepaalt de kaders
          </h2>
          <p className={`m-0 mt-8 max-w-[720px] ${tekst}`}>
            Je bureau of marketingteam legt vast wat een medewerker zelf mag aanpassen. Bij een poster over openingstijden kan dat de locatie,
            datum en tijd zijn. Het logo en de opmaak liggen vast. Wil iemand een nieuwe aanbieding of campagneclaim gebruiken? Dan kun je
            afspreken dat marketing eerst meekijkt.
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
