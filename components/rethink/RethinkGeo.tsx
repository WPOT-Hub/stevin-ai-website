import { Link } from '@/i18n/navigation'
import { DonkerBlok, Garantie, Kennismaken, LeesVerder, PaginaKop, Punten, Vragen, h2Stijl, tekst } from './RethinkBlokken'
import { ECOMY_METING, GEO_GELEZEN } from '@/data/geo-meting'

// W-973: /geo-optimalisatie. Concept, noindex tot Koen de tekst heeft gezien.
//
// Aanleiding (25 dec 2026): Perplexity liet Stevin.AI van een shortlist van
// "bureaus met AI en GEO voor het mkb in Breda" af, met als reden dat GEO niet
// duidelijk op de homepage staat. Er was alleen een blog
// (/blog/zichtbaar-in-ai-antwoorden-aeo-geo), geen dienstpagina, en /geo stuurde
// door naar /platform.
//
// Soort pagina: de SERP van "geo optimalisatie" (480 per maand, gelezen 5 dec
// 2026, Stevin-Hub/docs/zoekintentie/stevin.ai.md) is uitleg met bureaus
// ertussen. Een dienstpagina met alleen een case verliest daar op soort, dus
// deze pagina legt eerst uit en laat daarna een eigen meting zien.
//
// Google: "optimizing for generative AI search is optimizing for the search
// experience", geen speciale schema-opmaak nodig (developers.google.com/search/
// docs/fundamentals/ai-optimization-guide, bijgewerkt 2 dec 2026, gelezen
// 25 dec 2026).
//
// Cijfers alleen uit data/geo-meting.ts. Geen belofte van een plek: niemand kan
// garanderen dat een AI-assistent je noemt.

const BRONNEN = [
  {
    t: 'Je eigen site',
    d: 'Een pagina per dienst en per plaats, die de vraag van je klant in gewone taal beantwoordt. Wat je doet, waar, voor wie en wat het ongeveer kost. Een AI-assistent noemt je niet als hij moet raden wat je doet.',
  },
  {
    t: 'Wat anderen over je zeggen',
    d: 'Google-reviews, vergelijkingssites, brancheoverzichten en lokale nieuwssites. Een AI-assistent noemt vaker een bedrijf dat hij op meerdere plekken tegenkomt.',
  },
  {
    t: 'Je bedrijfsgegevens',
    d: 'Naam, adres en telefoonnummer overal hetzelfde: op je site, je Google-profiel en in gidsen. Twee adressen of twee namen maken het voor een AI-assistent onduidelijk wie je bent.',
  },
  {
    t: 'Gewoon goed vindbaar in Google',
    d: 'Google zegt zelf dat vindbaar worden in de AI-antwoorden van Google hetzelfde werk is als SEO. Er is geen geheime code en geen speciale opmaak die je erin zet.',
  },
]

const AANPAK = [
  {
    t: '1. Nulpunt',
    d: 'We stellen de vragen die jouw klanten stellen aan drie AI-assistenten, waaronder ChatGPT en Gemini. Per plaats en per dienst. Zo zie je waar je nu genoemd wordt en wie er wel staat.',
  },
  {
    t: '2. Je site',
    d: 'Pagina\'s die de vragen beantwoorden waar je nu ontbreekt. Per dienst, per plaats, met echte prijzen en echte foto\'s.',
  },
  {
    t: '3. Vermeldingen',
    d: 'Je Google-profiel, reviews en de vergelijkers en gidsen die in de antwoorden als bron staan. We kijken welke bronnen een AI-assistent gebruikt en zorgen dat je daar goed staat.',
  },
  {
    t: '4. Elke week meten',
    d: 'Elke maandag dezelfde vragen opnieuw. Je ziet per vraag of je genoemd wordt, of je site als bron staat en welke concurrenten erbij staan.',
  },
]

const VRAGEN = [
  {
    v: 'Wat is GEO?',
    a: 'GEO staat voor generative engine optimization. Het betekent dat je ervoor zorgt dat AI-assistenten zoals ChatGPT, Gemini en Perplexity jouw bedrijf noemen als iemand vraagt wie hij moet bellen. Je hoort ook de termen AEO en AI-SEO. Ze bedoelen bijna hetzelfde.',
  },
  {
    v: 'Wat is het verschil met SEO?',
    a: 'Bij SEO wil je hoog staan in de lijst met links in Google. Bij GEO wil je in het antwoord zelf staan, vaak zonder dat iemand doorklikt. Het werk overlapt grotendeels: een site die goed vindbaar is in Google, wordt ook vaker gebruikt door AI-assistenten.',
  },
  {
    v: 'Kunnen jullie garanderen dat ChatGPT ons noemt?',
    a: 'Nee. Niemand kan dat. Een AI-assistent geeft niet twee keer hetzelfde antwoord, en wie hij noemt verschilt per vraag. Wat we wel doen: we meten elke week dezelfde vragen, zodat je ziet of het beter wordt.',
  },
  {
    v: 'Hoe meten jullie of het werkt?',
    a: 'We stellen elke maandag dezelfde vragen aan drie AI-assistenten, met zoeken aan, en elke vraag twee keer. Per antwoord leggen we vast of je genoemd wordt, of je site als bron staat en welke concurrenten erbij staan. Zo vergelijk je week met week op dezelfde vragen.',
  },
  {
    v: 'Hoe lang duurt het?',
    a: 'Een nieuwe pagina kan binnen enkele weken in de antwoorden opduiken. Reviews en vermeldingen op andere sites bouw je over maanden op. Reken op een kwartaal voor je een betrouwbaar beeld hebt.',
  },
  {
    v: 'Is dit iets voor mijn bedrijf?',
    a: 'Als je klanten vragen "wie kan dit bij mij in de buurt", dan wel. Bij een van onze klanten, een meubelstoffeerder, kwam van 15 augustus tot 13 november 2026 al 3,5 procent van het bezoek via een AI-assistent. Verkoop je alleen via een webwinkel, dan telt Google Shopping vaak zwaarder.',
  },
]

export default function RethinkGeo() {
  const e = ECOMY_METING
  return (
    <main className="bg-white">
      <PaginaKop
        brein="alles"
        eyebrow="GEO optimalisatie"
        kop="Word genoemd als iemand het aan ChatGPT vraagt."
        knop="geo_kop"
        lede={
          <p className="m-0">
            Steeds meer mensen vragen een AI-assistent welk bedrijf ze moeten bellen. Het antwoord noemt drie of vier namen. Wij zorgen dat
            jouw naam erbij kan staan, en we meten elke week of dat lukt.
          </p>
        }
      />

      <section className="px-6 pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Wat is GEO optimalisatie?
          </h2>
          <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
            GEO staat voor generative engine optimization. ChatGPT, Gemini, Perplexity en de AI bovenaan in Google lezen websites en vatten
            samen wat ze vinden. Ze noemen de bedrijven die ze op meerdere plekken tegenkomen, met duidelijke informatie over wat ze doen en
            waar.
          </p>
          <p className={`m-0 mt-5 max-w-[680px] ${tekst}`}>
            Bij SEO wil je bovenaan in de lijst met links. Bij GEO wil je in het antwoord zelf staan. Vaak klikt niemand meer door: wie in het
            antwoord staat, wordt gebeld.
          </p>
        </div>
      </section>

      <section className="px-6" style={{ paddingTop: 80, paddingBottom: 96 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Waar haalt een AI-assistent zijn antwoord vandaan?
          </h2>
          <Punten items={BRONNEN} />
        </div>
      </section>

      <DonkerBlok seed={41} label="Eigen meting">
        <p className="m-0 font-display text-[12px] font-bold uppercase tracking-[0.12em] text-accent">Eigen meting</p>
        <h2 className="m-0 mt-4 max-w-[24ch] font-display font-extrabold text-white" style={h2Stijl}>
          Een nieuw merk, elke week gemeten.
        </h2>
        <p className="m-0 mt-6 max-w-[680px] text-[18px] leading-[1.6] text-white/75">
          Voor Ecomy, installateur van zonnepanelen, thuisbatterijen en laadpalen rond Nijmegen, ging de nieuwe site live op {e.live}. Vanaf
          {e.nulpunt.datum} stellen we elke maandag 36 vragen, zoals de vraag welk bedrijf zonnepanelen kan plaatsen in Wijchen, aan drie AI-assistenten.
        </p>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <div className="border-t border-white/12 pt-5">
            <p className="m-0 font-display text-[44px] font-extrabold text-white">
              {e.nulpunt.genoemd} <span className="text-[20px] font-bold text-white/60">van {e.nulpunt.van}</span>
            </p>
            <p className="m-0 mt-2 text-[16px] leading-[1.55] text-white/70">antwoorden noemden Ecomy bij de eerste meting, {e.nulpunt.datum}.</p>
          </div>
          <div className="border-t border-white/12 pt-5">
            <p className="m-0 font-display text-[44px] font-extrabold text-white">
              {e.laatste.genoemd} <span className="text-[20px] font-bold text-white/60">van {e.laatste.van}</span>
            </p>
            <p className="m-0 mt-2 text-[16px] leading-[1.55] text-white/70">antwoorden noemden Ecomy op {e.laatste.datum}.</p>
          </div>
        </div>
        <p className="m-0 mt-8 max-w-[680px] text-[18px] leading-[1.6] text-white/75">
          Op de vraag &ldquo;{e.voorbeeld.vraag}&rdquo; noemden {e.voorbeeld.nulpunt} van de {e.voorbeeld.van} antwoorden Ecomy bij de eerste
          meting. Op {e.laatste.datum} waren dat er {e.voorbeeld.laatste} van de {e.voorbeeld.van}. Voor een groepenkast noemt nog geen enkel
          antwoord Ecomy. Daar zit het volgende werk.
        </p>
        <p className="m-0 mt-6 max-w-[680px] text-[14px] leading-[1.55] text-white/55">
          Twee metingen zijn te weinig om een trend te noemen. Gelezen op {GEO_GELEZEN}. Elke vraag twee keer per assistent, met zoeken aan.
          Perplexity zit niet in deze meting. Lees ook <Link href="/case-studies/ecomy-energie" className="underline underline-offset-4">de hele case van Ecomy</Link>.
        </p>
      </DonkerBlok>

      <section className="px-6" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Zo pakken we het aan.
          </h2>
          <Punten items={AANPAK} />
        </div>
      </section>

      <Garantie />
      <Vragen kop="Wat ondernemers ons vragen over GEO" vragen={VRAGEN} />
      <LeesVerder
        items={[
          {
            label: 'Zichtbaar zijn in AI-antwoorden',
            href: '/blog/zichtbaar-in-ai-antwoorden-aeo-geo',
            d: 'Wat werkt en wat tijdverspilling is, volgens Google zelf.',
          },
          { label: 'Case Ecomy', href: '/case-studies/ecomy-energie', d: 'Een nieuw merk voor zonnepanelen en laadpalen rond Nijmegen.' },
          { label: 'Tarieven', href: '/tarieven', d: 'Vaste maandprijs, geen percentage van je budget.' },
        ]}
      />
      <Kennismaken kop="Word jij al genoemd?" zin="In een half uur kijken we samen wat ChatGPT nu zegt als iemand in jouw plaats naar jouw vak vraagt." />
    </main>
  )
}
