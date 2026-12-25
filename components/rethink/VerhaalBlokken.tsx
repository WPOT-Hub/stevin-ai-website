import { DonkerBlok, Punten, h2Stijl, tekst } from './RethinkBlokken'

// Het verhaal als agentic agency op de homepage (W-1058, Koen 25 dec 2026):
// van eerste contact tot opvolging, elk traject begint ergens anders, het
// Stevin-brein vanaf dag 1, de ketel om 22:21, en niet voor iedereen.

const h2 = 'm-0 font-display font-extrabold text-primary'

const STARTPUNTEN = [
  { t: 'Marketing en sales', d: 'Hier beginnen we meestal. Meer aanvragen, en je ziet welke aanvraag een opdracht werd.' },
  { t: 'Opvolging', d: 'Je offertes blijven liggen, of niemand belt terug.' },
  { t: 'Automatisering', d: 'Je team typt elke dag gegevens over van het ene systeem in het andere.' },
  { t: 'Je eigen company brain', d: 'De kennis van je bedrijf zit in een paar hoofden.' },
]

export function Traject() {
  return (
    <section className="bg-white px-6 py-24 sm:py-28" aria-labelledby="traject">
      <div className="mx-auto max-w-[1152px]">
        <h2 id="traject" className={`${h2} max-w-[18ch]`} style={h2Stijl}>
          Van eerste contact tot opvolging.
        </h2>
        <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
          Een advertentie verdient zich pas terug als iemand de telefoon opneemt, de offerte verstuurt en een week later nog eens belt. Daar
          gaat het vaak mis. Wij pakken het hele stuk aan.
        </p>
        <h3 className="m-0 mt-16 font-display text-[24px] font-extrabold text-primary sm:text-[28px]" style={{ letterSpacing: '-0.02em' }}>
          Elk traject is anders.
        </h3>
        <p className={`m-0 mt-3 max-w-[680px] ${tekst}`}>Een standaardpakket hebben we niet. We beginnen waar het jou het meeste oplevert.</p>
        <Punten items={STARTPUNTEN} />
        <p className={`m-0 mt-12 max-w-[760px] ${tekst}`}>
          <strong className="font-semibold text-primary">Het Stevin-brein werkt vanaf dag 1 mee.</strong> Het onthoudt wat we voor je doen,
          waarom we dat doen en wat het opleverde. Hoe langer we samenwerken, hoe beter het je bedrijf kent.
        </p>
      </div>
    </section>
  )
}

export function Ketel() {
  return (
    <DonkerBlok seed={59} label="Het is 22:21">
      <h2 className="m-0 max-w-[16ch] font-display font-extrabold text-white" style={h2Stijl}>
        Het is 22:21 en de ketel valt uit.
      </h2>
      <p className="m-0 mt-6 max-w-[640px] text-[18px] leading-[1.6] text-white/75">
        Je klant belt. Krijgt hij je voicemail, of plant hij meteen een afspraak met je monteur? Veel ondernemers vinden AI onpersoonlijk. Wij
        vinden een voicemail onpersoonlijker.
      </p>
      <h3 className="m-0 mt-16 font-display text-[24px] font-extrabold text-white sm:text-[28px]" style={{ letterSpacing: '-0.02em' }}>
        Vanaf de grond agentic opgebouwd.
      </h3>
      <p className="m-0 mt-3 max-w-[640px] text-[18px] leading-[1.6] text-white/75">
        We hebben jarenlang gewerkt zoals het niet moet. Met zes man aan tafel over één campagne, en dan nog niet weten wat die opleverde. Met
        Stevin.AI zijn we opnieuw begonnen, met agents vanaf de eerste dag.
      </p>
      <p className="m-0 mt-5 max-w-[640px] text-[18px] leading-[1.6] text-white/75">
        Wie ons &apos;s avonds laat een appje stuurt, kan meteen een kennismaking inplannen. Onze agents bewaken dag
        en nacht de campagnes van onze klanten. We houden ons team bewust klein. Wat bij ons werkt, bouwen we daarna bij jou.
      </p>
    </DonkerBlok>
  )
}

export function VoorWie() {
  return (
    <section className="bg-white px-6 py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1152px] gap-14 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className={h2} style={h2Stijl}>
            Wachten kost ook geld.
          </h2>
          <p className={`m-0 mt-6 ${tekst}`}>
            Een klant die vanavond niemand te pakken krijgt, belt morgen een ander. Dat zie je in geen enkele rapportage terug. Begin met het
            werk dat je nu de meeste tijd of omzet kost.
          </p>
        </div>
        <div>
          <h2 className={h2} style={h2Stijl}>
            Dit is niet voor iedereen.
          </h2>
          <p className={`m-0 mt-6 ${tekst}`}>
            Wil je alles houden zoals het is, dan passen we niet bij elkaar. Wil je dat je team tijd overhoudt voor het werk waar je mensen voor
            nodig hebt, dan wel.
          </p>
        </div>
      </div>
    </section>
  )
}
