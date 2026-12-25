import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { TELEFOON } from '@/lib/telefoon'
import { DonkerBlok, Garantie, Kennismaken, LeesVerder, PaginaKop, Punten, Vragen, h2Stijl, tekst } from './RethinkBlokken'
import CaseCarousel from './CaseCarousel'

// /marketingbureau-breda (W-860). Gemeten vraag (Keyword Planner, NL, 19 nov
// 2026): online marketing bureau breda 210, marketingbureau breda 170, website
// laten maken breda 170, seo bureau breda 50 per maand. Tot deze pagina stond
// het woord Breda op geen enkele commerciele pagina van de site.
//
// Positionering van Koen, 19 nov: "het bureau van Breda dat echt meedenkt in
// de hele flow", met koppelingen, automatiseringen en AI. De onderwerpen in
// HERKEN komen uit klantgesprekken van 12 tot 18 nov. De voorbeelden in FLOW
// zijn werk dat in de klantdossiers staat; namen staan er pas bij na akkoord
// van de klant.
//
// Niet nagekeken: de echte SERP voor "marketingbureau breda" (Google gaf een
// captcha, 19 nov). Het paginatype is dus een aanname tot die gelezen is.

const HERKEN = [
  {
    t: 'Je krijgt aanvragen, maar niet de goede',
    d: 'Het formulier loopt vol en de helft is spam of iemand die alleen een prijs wil weten. Google weet dat niet, en zoekt er meer van.',
  },
  {
    t: 'Je zit vol met werk',
    d: 'Dan wil je geen twintig aanvragen extra. Je wilt de vijf waar je het meest aan verdient, en de rest niet.',
  },
  {
    t: 'Elk systeem weet iets anders',
    d: 'De advertenties tellen een verkoop, de webshop telt er twee en de boekhouding ziet er anderhalf. Niemand weet welk getal klopt.',
  },
  {
    t: 'Je wilt een nieuwe site, maar je vindbaarheid niet kwijt',
    d: 'Een nieuwe site met standaardteksten van de bouwer kost je de plekken in Google die je nu hebt. Dat hoeft niet, als je vooraf vastlegt wat moet blijven.',
  },
]

// W-973 (Koen, 25 dec 2026: "Ja top!"): klein bureau naast groot bureau.
// Geen aantal klanten en geen concurrent (merkregels). Elke bewering staat al
// elders op de site: geen accountmanager, de 667 handelingen in de case van
// Sterker, per maand opzeggen en de garantie op Tarieven.
const KLEIN = [
  {
    t: 'Wie het werk doet',
    d: 'Je praat met de mensen die je campagnes bouwen en bijhouden. Er zit geen accountmanager tussen die je vraag doorgeeft.',
  },
  {
    t: 'Wat de software doet',
    d: 'We automatiseren zoveel mogelijk. Campagnes controleren, cijfers naast elkaar leggen en aanvragen sorteren doet onze software, elke dag. Zo gaat onze tijd naar de keuzes die je omzet bepalen.',
  },
  {
    t: 'Wat je terugziet',
    d: 'Alles wat we doen staat in je logboek, met datum en reden. Bij Sterker Witgoed waren dat 667 handelingen in acht weken.',
  },
  {
    t: 'Waar je aan vastzit',
    d: 'De eerste drie maanden liggen vast, daarna zeg je per maand op, met een maand opzegtermijn. Ben je na de eerste maand niet tevreden, dan betaal je die maand niet en stopt de opdracht. Je accounts staan op jouw naam.',
  },
]

const FLOW = [
  {
    t: 'Gevonden worden',
    d: 'Google Ads, social, Google zelf en ChatGPT. We werken eraan dat je ook genoemd wordt als iemand een AI-assistent om een bedrijf vraagt, en we meten elke week of dat lukt.',
  },
  {
    t: 'De aanvraag',
    d: 'Formulier, telefoon en WhatsApp komen op een plek binnen, met erbij uit welke advertentie de aanvraag kwam. Spam gaat eruit voordat jij hem ziet.',
  },
  {
    t: 'De opvolging',
    d: 'Wie niet binnen een dag antwoord krijgt, belt een ander. We regelen dat een aanvraag vanzelf bij de juiste persoon komt en dat er een herinnering volgt als niemand reageert.',
  },
  {
    t: 'De opdracht',
    d: 'Werd het een klant, en voor hoeveel? Dat koppelen we terug aan Google en Meta, zodat ze zoeken naar mensen die kopen in plaats van mensen die klikken.',
  },
  {
    t: 'De cijfers',
    d: 'Een overzicht dat rekent met betaalde orders en echte opdrachten. Niet met wat een advertentieplatform over zichzelf zegt.',
  },
  {
    t: 'Het saaie werk',
    d: 'Overtypen, doorsturen, lijstjes bijhouden. Waar een koppeling of AI dat betrouwbaar kan overnemen, bouwen we die. Waar het niet kan, zeggen we dat.',
  },
]

const VOORBEELDEN = [
  {
    t: 'Een meubelstoffeerder',
    d: 'De site stond live, maar Google Analytics telde nul bezoeken en het formulier meldde geen enkele aanvraag. Na het herstel komt elke aanvraag binnen, met erbij uit welke advertentie hij kwam. We rekenen nu met wat een opdracht waard is, niet met het aantal kliks.',
  },
  {
    t: 'Een webwinkel in witgoed',
    d: 'Google Ads telde op een dag de helft van de betaalde orders in de winkel. Wie op het eerste getal stuurt, zet campagnes uit die geld opleveren. De rapportage rekent nu met de orders uit de winkel.',
  },
]

// Namen en logo's: Hans Schepers en Sterker Witgoed staan al met toestemming
// in de logostrook op de homepagina (W-416, W-567). KBS Laurentius: logo van
// Koen, 19 nov. In deze strook alleen wat we doen, geen cijfers bij een naam.
// De cijfers bij een naam staan sinds W-914 in de kaartenstapel bovenaan de
// advertentieversie (CaseCarousel, alleen kaarten met openbaar: true).
const KLANTEN = [
  {
    src: '/logos/klanten/sterker-witgoed.webp',
    naam: 'Sterker Witgoed',
    d: 'Webwinkel in witgoed. Wij doen de advertenties, de meting en de rapportage.',
  },
  {
    src: '/logos/klanten/hans-schepers.svg',
    naam: 'Hans Schepers Stoffering',
    d: 'Meubelstoffeerder in Oirschot. Wij doen de Google Ads en zorgen dat elke aanvraag wordt geteld.',
  },
  {
    src: '/logos/klanten/kbs-laurentius.webp',
    naam: 'KBS Laurentius',
    d: 'Basisschool in Breda. Voor het lustrum bouwde Stevin de veilingsite. De opbrengst gaat naar het schoolreisje.',
  },
]

const VRAGEN = [
  {
    v: 'Zitten jullie echt in Breda?',
    a: 'Ja. Ons kantoor staat aan de Claudius Prinsenlaan 12 in Breda. We werken voor ondernemers in Breda en de rest van West-Brabant, en ook daarbuiten. Kennismaken kan op kantoor, bij jou of in een videogesprek.',
  },
  {
    v: 'Wat doet een marketingbureau dat ook koppelt en automatiseert?',
    a: 'Hetzelfde als een ander bureau, plus wat erna komt. We beheren je advertenties en je vindbaarheid, en we zorgen dat een aanvraag goed binnenkomt, wordt opgevolgd en als opdracht terug te zien is in je cijfers. Daarvoor koppelen we je site, je formulier, je CRM of webshop en je advertentieaccounts aan elkaar.',
  },
  {
    v: 'Maken jullie ook websites?',
    a: 'Ja, als je site je aanvragen kost. We zijn geen websitebouwer die een ontwerp oplevert en weer vertrekt. We bouwen of verbeteren een site als onderdeel van het geheel: hij moet gevonden worden, aanvragen opleveren en goed meten. Krijg je een nieuwe site, dan leggen we vooraf vast welke pagina\'s en plekken in Google moeten blijven.',
  },
  {
    v: 'Is AI iets voor een bedrijf als het mijne?',
    a: 'Soms. AI is handig voor werk dat vaak terugkomt en waar een fout niet duur is: aanvragen sorteren, spam eruit halen, een eerste antwoord klaarzetten, cijfers naast elkaar leggen. Voor een offerte of een klantgesprek blijf jij nodig. We beginnen bij wat jou tijd kost, niet bij de techniek.',
  },
  {
    v: 'Waarom zou ik het niet zelf met ChatGPT of Claude doen?',
    a: 'Kan. Maar ChatGPT ziet niet dat je concurrent gisteren zijn bod verdubbelde, of dat de helft van je aanvragen particulieren zijn terwijl je zakelijk wilt. Dat zien wij, elke week, met 20+ jaar ervaring. Daarnaast koppel je Stevin ook gewoon aan ChatGPT of Claude.',
  },
  {
    v: 'Van wie zijn de accounts en de data, en zit ik ergens aan vast?',
    a: 'Van jou. Advertentieaccounts, Analytics en de koppelingen staan op naam van jouw bedrijf en jij houdt beheerdersrechten. De eerste drie maanden liggen vast, daarna zeg je per maand op, met een maand opzegtermijn. Je accounts en je data blijven van jou.',
  },
  {
    v: 'Is een groot bureau met veel reviews niet veiliger?',
    a: 'Reviews zeggen hoe tevreden klanten zijn. Ze zeggen niet wie er aan jouw account werkt. Vraag dat bij elk bureau, en vraag ook wat je terugziet en hoe snel je kunt stoppen. Bij ons werk je met de mensen die het bouwen en zie je elke handeling in je logboek. De eerste drie maanden liggen vast, daarna zeg je per maand op, met een maand opzegtermijn.',
  },
  {
    v: 'Wat kost het?',
    a: 'Dat hangt af van het werk, niet van je advertentiebudget. Marketing en sales kan vanaf €1.499 per maand. Nemen we ook je opvolging, telefoon en automatisering op ons, dan is het vanaf €2.499. Beide bedragen zijn exclusief btw. Alle prijzen staan op de pagina Tarieven. Los werk rekenen we per uur en spreken we vooraf af.',
  },
]

// advertentie: de versie waar campagnes op landen (/lp/marketingbureau-breda).
// Zelfde inhoud, zonder links naar andere pagina's: een actie per pagina.
export default function RethinkBreda({ advertentie = false }: { advertentie?: boolean }) {
  return (
    <main className="bg-white">
      <PaginaKop
        brein="alles"
        eyebrow="Marketingbureau Breda"
        kop="Marketingbureau in Breda."
        accent="Dat meedenkt van klik tot opdracht."
        knop="breda_kop"
        lede={
          <p className="m-0">
            Je zoekt een bureau voor online marketing in Breda dat meer doet dan advertenties aanzetten. Wij kijken naar de hele weg: hoe iemand je
            vindt, hoe de aanvraag binnenkomt, wie hem opvolgt en of het een opdracht werd. Waar het hapert, koppelen of automatiseren
            we het. Je accounts staan op naam van je eigen bedrijf.
            {advertentie && (
              <>
                {' '}
                Liever bellen?{' '}
                <a href={TELEFOON.tel} data-cta="breda_kop_bellen" className="font-semibold underline underline-offset-4">
                  {TELEFOON.weergave}
                </a>
              </>
            )}
          </p>
        }
      />

      {/* W-914 (Koen, 28 nov 2026): de klantcases ook op de advertentiepagina. Wie op de
          LinkedIn-carrousel klikt, zag daar 667 handelingen en de case van Hans en moet
          die hier terugzien. Zelfde kaartstapel als op de homepagina, zonder doorklik en
          zonder knop naar het overzicht (W-860: een actie per pagina). Sterker en Hans
          voorop, in de volgorde van de carrousel. */}
      {advertentie && (
        <CaseCarousel bron="breda_lp_case" metOverzicht={false} metLink={false} eerst={['sterker-witgoed', 'hans-schepers']} />
      )}

      <section className="px-6 pt-20 sm:pt-24">
        <div className="mx-auto grid max-w-[1152px] items-start gap-8 sm:grid-cols-[160px_1fr] sm:gap-12">
          <Image
            src="/images/oprichter.png"
            alt="Koen Hoogenboom, oprichter van Stevin.AI"
            width={320}
            height={320}
            className="block h-[120px] w-[120px] sm:h-[160px] sm:w-[160px]"
          />
          <div>
            <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
              Ik ben Koen. Ik heb Stevin.AI opgericht.
            </h2>
            <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
              Ik kom uit een ondernemersfamilie en heb altijd een fascinatie gehad voor bedrijven, marketing en sales. Ik zit
              twintig jaar in online marketing. Ik werkte onder meer voor Etex, Hyundai, Cirque du Soleil, Goossens Wonen
              &amp; Slapen, JBL en Leen Bakker. Daar bouwde ik voor grote bedrijven wat ik nu voor ondernemers in Breda bouw.
              Zij betaalden er tienduizenden euro&apos;s per jaar voor, in uren, tech-fees en marges. AI heeft het bouwen zo
              veel goedkoper gemaakt dat het nu ook voor een gewone ondernemer kan.
            </p>
            <p className={`m-0 mt-5 max-w-[680px] ${tekst}`}>
              Ik ging soms met lood in mijn schoenen naar mijn eigen bedrijf, om weer een collega te overtuigen waarom
              bepaalde kanalen voor een klant niet werkten. De afgelopen jaren vroeg ik me af waar ik echt blij van word. Dat
              is samen resultaat boeken. Ondernemers helpen met hun groei, en met alles wat daarna komt: de aanvraag, de
              opvolging, de opdracht, de aftersales.
            </p>
            <p className={`m-0 mt-5 max-w-[680px] ${tekst}`}>
              Ik wil niet het grootste bureau worden. Ik wil het beste werk leveren. Je werkt met de mensen die het zelf
              bouwen, niet met een accountmanager die het doorgeeft. Vraag het onze klanten, die vertellen je graag waar
              Stevin voor staat.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-4 pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Klein bureau of groot bureau?
          </h2>
          <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
            Een groot bureau heeft veel mensen en veel reviews. Wij kiezen voor een klein, vast team en een beperkt aantal
            klanten. Dit merk je daarvan.
          </p>
          <Punten items={KLEIN} />
        </div>
      </section>

      <section className="px-6 pb-24 pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Wat ondernemers in Breda ons vertellen.
          </h2>
          <Punten items={HERKEN} />
          <p className={`m-0 mt-10 max-w-[640px] ${tekst}`}>
            Geen van deze vier los je op met meer advertentiebudget. Het zit in wat er na de klik gebeurt.
          </p>
        </div>
      </section>

      <DonkerBlok seed={31} label="De hele weg">
        <h2 className="m-0 max-w-[18ch] font-display font-extrabold text-white" style={h2Stijl}>
          Van gevonden worden tot betaald krijgen.
        </h2>
        <p className="m-0 mt-6 max-w-[620px] text-[18px] leading-[1.6] text-white/75">
          De meeste bureaus stoppen bij de aanvraag. Daar begint voor jou het werk pas. Wij denken mee over elke stap en maken het je
          makkelijker met de juiste koppelingen, automatiseringen en AI.
        </p>
        <Punten items={FLOW} donker kolommen={3} />
      </DonkerBlok>

      <section className="px-6" style={{ paddingTop: 104, paddingBottom: advertentie ? 104 : 0 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            AI is een verzamelnaam geworden. Dit is wat we echt doen.
          </h2>
          <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
            Veel van ons werk is geen AI. Het is systemen koppelen, handwerk automatiseren en al je klant- en verkoopcijfers op een
            plek zetten, zodat je ziet wat een advertentie heeft opgeleverd.
          </p>
          <p className={`m-0 mt-5 max-w-[680px] ${tekst}`}>
            AI zonder verstand van marketing levert een site op die live staat en niets telt. Daar gaat dan elke maand
            advertentiebudget naartoe, zonder dat iemand weet wat het oplevert. Dat zijn we letterlijk zo tegengekomen.
          </p>
          <p className={`m-0 mt-5 max-w-[680px] ${tekst}`}>
            Stevin.AI is vanaf de eerste dag rond AI gebouwd. We zijn geen bureau dat AI erbij is gaan doen en nu merkt dat
            het echt anders moet.
          </p>
        </div>
      </section>

      {/* W-914: niet op de advertentieversie. Daar staan dezelfde twee klanten al met naam
          en cijfers in de kaartenstapel bovenaan; anoniem erbij leest als twee andere klanten. */}
      {!advertentie && (
      <section className="px-6" style={{ paddingTop: 104, paddingBottom: 104 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Twee voorbeelden uit ons werk.
          </h2>
          <Punten items={VOORBEELDEN} />
          <p className={`m-0 mt-10 max-w-[680px] ${tekst}`}>
            Wil je alleen je advertenties uitbesteden? Dat kan ook. Lees verder over{' '}
            <Link href="/google-ads-uitbesteden" className="font-semibold text-accent underline-offset-4 hover:underline">
              Google Ads uitbesteden
            </Link>
            ,{' '}
            <Link href="/social-media-uitbesteden" className="font-semibold text-accent underline-offset-4 hover:underline">
              social media uitbesteden
            </Link>{' '}
            of{' '}
            <Link href="/leadopvolging" className="font-semibold text-accent underline-offset-4 hover:underline">
              leadopvolging
            </Link>
            . De prijzen staan op{' '}
            <Link href="/tarieven" className="font-semibold text-accent underline-offset-4 hover:underline">
              Tarieven
            </Link>
            .
          </p>
        </div>
      </section>
      )}

      <section className="px-6" style={{ paddingBottom: 104 }}>
        <div className="mx-auto grid max-w-[1152px] items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="m-0 max-w-[16ch] font-display font-extrabold text-primary" style={h2Stijl}>
              Kom langs in Breda.
            </h2>
            <p className={`m-0 mt-6 max-w-[520px] ${tekst}`}>
              Ons kantoor staat aan de Claudius Prinsenlaan 12, vlak bij het centrum. Kom langs, dan zie je meteen met wie je werkt.
            </p>
            <p className={`m-0 mt-4 max-w-[520px] ${tekst}`}>
              Liever bellen?{' '}
              <a href={TELEFOON.tel} data-cta="breda_bellen" className="font-semibold text-accent underline-offset-4 hover:underline">
                {TELEFOON.weergave}
              </a>
            </p>
          </div>
          <figure className="m-0">
            <Image
              src="/mail/kantoor-claudius-prinsenlaan.jpg"
              alt="Kantoor van Stevin.AI aan de Claudius Prinsenlaan 12 in Breda"
              width={1200}
              height={528}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="block h-auto w-full rounded-[14px] border border-border"
            />
            <figcaption className="mt-3 text-[13px] text-muted">Claudius Prinsenlaan 12, 4811 DK Breda.</figcaption>
          </figure>
        </div>
      </section>

      <section className="px-6" style={{ paddingBottom: 104 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Voor wie we werken.
          </h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {KLANTEN.map((k) => (
              <div key={k.naam} className="border-t border-border pt-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={k.src} alt={k.naam} height={48} loading="lazy" className="block h-[48px] w-auto" />
                <h3 className="m-0 mt-5 font-display text-[18px] font-bold text-primary">{k.naam}</h3>
                <p className="m-0 mt-2.5 text-[16px] leading-[1.55] text-[#2A3A54]">{k.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Vragen kop="Wat ondernemers uit Breda ons vragen" vragen={VRAGEN} />

      {/* Niet op de advertentiepagina (/lp/...): daar staat een actie, geen links naar andere pagina's (W-860). */}
      {!advertentie && (
        <LeesVerder
          items={[
            { label: 'Klantcase: Hans Schepers Stoffering', href: '/case-studies/hans-schepers', d: 'Bijna drie keer zoveel aanvragen, voor het werk dat hij het liefst doet.' },
            { label: 'Klantcase: Sterker Witgoed', href: '/case-studies/sterker-witgoed', d: 'Advertentiegeld ging naar de verkeerde klikken. Dat hebben we rechtgezet.' },
            { label: 'Alle klantcases', href: '/case-studies', d: 'Wat we voor klanten deden, met de cijfers erbij.' },
          ]}
        />
      )}

      <Garantie />

      <Kennismaken
        kop="Geloof je ons niet? Prima."
        zin="Er lopen veel cowboys rond in deze markt, ook cowboys die zeggen dat ze het niet zijn. Wij laten je de cijfers zien. Plan een gesprek, en bel daarna gerust een van onze klanten. Die staan je graag te woord."
      />
    </main>
  )
}
