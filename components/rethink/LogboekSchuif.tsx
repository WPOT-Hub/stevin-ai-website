'use client'

import { useEffect, useRef } from 'react'

// W-964 (3 dec 2026, Koen: "moet snel net als in de video, en stoppen bij een
// aantal dingen steeds"). Het logboek schiet snel door de maand en blijft even
// staan op elke regel met data-stop. Daarna terug naar boven en opnieuw.
// Stil bij de knop Beweging uit (data-beweging op html), bij toetsenbordfocus
// en zolang het blok niet in beeld is. Onder prefers-reduced-motion springt hij.

// De regels staan hier, in het clientcomponent, zodat ze in de JS-bundel
// meegaan en niet nog eens als boom in de pagina-data (snelheidsgrens).
type Regel = { tijd: string; kanaal: string; wat: string; go: string; bewijs: string; terug: string; stop?: boolean }
type Dag = { dag: string; regels: Regel[] }

const DAGEN: Dag[] = [
  {
    dag: "30 nov 2026",
    regels: [
      { tijd: "21:55", kanaal: "Google Ads", wat: "Einde Cyber Monday voorbereid. De actieteksten gaan om middernacht terug naar de standaardversie.", go: "Consultant 21:55", bewijs: "Teruggelezen in Google Ads", terug: "Actieteksten uit back-up", stop: true },
      { tijd: "21:45", kanaal: "Overig", wat: "Budgetgrens van twee weken gelezen: hoeveel vertoningen we missen door budget en hoeveel door de advertentierang.", go: "Consultant 21:45", bewijs: "Notitie", terug: "Niet nodig" },
      { tijd: "21:40", kanaal: "Overig", wat: "Stand Cyber Monday gelezen: betaalde bestellingen, omzet en welk deel via Google Ads kwam.", go: "Consultant 21:40", bewijs: "Notitie", terug: "Niet nodig" },
      { tijd: "21:38", kanaal: "Mail", wat: "Mail met de link naar het werkbord verstuurd aan de klant.", go: "Consultant 21:38", bewijs: "Verzonden bericht", terug: "Niet nodig" },
      { tijd: "11:58", kanaal: "Appje", wat: "Screenshot van de klant ontvangen en bij de campagne gelegd.", go: "Alleen lezen", bewijs: "Chat", terug: "Niet nodig" },
    ],
  },
  {
    dag: "27 nov 2026",
    regels: [
      { tijd: "10:07", kanaal: "Telefoon", wat: "Telefoon: 2 gesprekken. Inhoud onbekend, geen opname.", go: "Alleen lezen", bewijs: "Belgeschiedenis", terug: "Niet nodig" },
    ],
  },
  {
    dag: "24 nov 2026",
    regels: [
      { tijd: "09:40", kanaal: "Telefoon", wat: "Telefoon: 2 gesprekken. Inhoud onbekend, geen opname.", go: "Alleen lezen", bewijs: "Belgeschiedenis", terug: "Niet nodig" },
    ],
  },
  {
    dag: "23 nov 2026",
    regels: [
      { tijd: "10:19", kanaal: "Mail", wat: "Mail over een wijziging in de koppeling verstuurd aan de klant, tekst ongewijzigd.", go: "Consultant 10:19", bewijs: "Verzonden bericht", terug: "Niet nodig" },
      { tijd: "10:14", kanaal: "Factuur", wat: "Maandfactuur als verkoopboeking vastgelegd en teruggelezen in de boekhouding.", go: "Consultant 10:14", bewijs: "Boeking", terug: "Niet nodig" },
    ],
  },
  {
    dag: "22 nov 2026",
    regels: [
      { tijd: "00:30", kanaal: "Google Ads", wat: "Eerste twee uur van de nieuwe campagne gemeten.", go: "Alleen lezen", bewijs: "Teruggelezen in Google Ads", terug: "Niet nodig" },
    ],
  },
  {
    dag: "21 nov 2026",
    regels: [
      { tijd: "22:49", kanaal: "Google Ads", wat: "Proef gestart op de nieuwe campagne.", go: "Consultant 22:49", bewijs: "Teruggelezen in Google Ads", terug: "Proef stoppen" },
      { tijd: "20:04", kanaal: "Mail", wat: "Nieuw concept aan de websitebouwer, alleen met wat vandaag is nagekeken.", go: "Consultant 20:04", bewijs: "Verzonden bericht", terug: "Niet nodig" },
      { tijd: "20:02", kanaal: "Mail", wat: "Beweringen in het concept nagekeken bij de bron.", go: "Alleen lezen", bewijs: "Mail", terug: "Niet nodig" },
      { tijd: "19:57", kanaal: "Mail", wat: "Concept vervangen door een kort verzoek om volledige beheerrechten op de site.", go: "Consultant 19:57", bewijs: "Verzonden bericht", terug: "Niet nodig" },
      { tijd: "19:55", kanaal: "Overig", wat: "Herinnering aan de websitebouwer over een ontbrekende instelling in de advertentietag.", go: "Consultant 19:55", bewijs: "Notitie", terug: "Niet nodig" },
      { tijd: "07:57", kanaal: "Overig", wat: "Eerste stand na de omzetting gelezen, sinds middernacht.", go: "Alleen lezen", bewijs: "Notitie", terug: "Niet nodig" },
      { tijd: "01:58", kanaal: "Google Ads", wat: "Displaycampagne hernoemd naar de nieuwe naamgeving.", go: "Consultant 01:58", bewijs: "Teruggelezen in Google Ads", terug: "Vorige naam staat in de wijzigingsgeschiedenis" },
      { tijd: "01:24", kanaal: "Google Ads", wat: "Zoekcampagne op de merknaam uitgebreid naar heel Nederland.", go: "Consultant 01:24", bewijs: "Teruggelezen in Google Ads", terug: "Vorige instelling uit back-up", stop: true },
    ],
  },
  {
    dag: "20 nov 2026",
    regels: [
      { tijd: "23:54", kanaal: "Google Ads", wat: "Stap 1 uitgevoerd: nieuwe campagne aangemaakt.", go: "Consultant 23:54", bewijs: "Teruggelezen in Google Ads", terug: "Campagne verwijderen" },
      { tijd: "12:31", kanaal: "Telefoon", wat: "Telefoon: 3 gesprekken. Inhoud onbekend, geen opname.", go: "Alleen lezen", bewijs: "Belgeschiedenis", terug: "Niet nodig" },
    ],
  },
  {
    dag: "18 nov 2026",
    regels: [
      { tijd: "23:40", kanaal: "Overig", wat: "Open punt bijgewerkt na een afgeronde wijziging.", go: "Consultant 23:40", bewijs: "Notitie", terug: "Niet nodig" },
      { tijd: "23:35", kanaal: "Besluit", wat: "Open punt over Microsoft Ads bijgewerkt na het besluit van vanavond.", go: "Consultant 23:35", bewijs: "Chat met de klant", terug: "Niet nodig" },
      { tijd: "22:08", kanaal: "Toegang", wat: "Afspraak aangescherpt: de klant krijgt nog geen toegang tot het dashboard.", go: "Consultant 22:08", bewijs: "Toegangslijst", terug: "Niet nodig" },
      { tijd: "21:55", kanaal: "Overig", wat: "Nieuwe kennis over de klant vastgelegd in het klantdossier.", go: "Consultant 21:55", bewijs: "Notitie", terug: "Niet nodig" },
    ],
  },
  {
    dag: "17 nov 2026",
    regels: [
      { tijd: "18:02", kanaal: "Appje", wat: "Klant: \"Oké, graag.\"", go: "Alleen lezen", bewijs: "Chat", terug: "Niet nodig" },
      { tijd: "17:34", kanaal: "Appje", wat: "Appje aan de klant: we pakken het deze week op, eerst een goed plan.", go: "Consultant 17:34", bewijs: "Chat", terug: "Niet nodig" },
      { tijd: "17:07", kanaal: "Appje", wat: "Klant: \"Het moet allemaal makkelijker.\"", go: "Alleen lezen", bewijs: "Chat", terug: "Niet nodig" },
      { tijd: "16:46", kanaal: "Toegang", wat: "Uitgelogd bij het facturenportaal van de klant.", go: "Consultant 16:46", bewijs: "Inlogpagina", terug: "Niet nodig" },
    ],
  },
  {
    dag: "13 nov 2026",
    regels: [
      { tijd: "16:35", kanaal: "Google Ads", wat: "Biedingsuitsluiting voor een meetstoring verwijderd: de meting bleek in orde.", go: "Consultant 16:35", bewijs: "Teruggelezen in Google Ads", terug: "Uitsluiting opnieuw aanmaken", stop: true },
      { tijd: "12:29", kanaal: "Telefoon", wat: "Telefoon: 5 gesprekken. Inhoud onbekend, geen opname.", go: "Alleen lezen", bewijs: "Belgeschiedenis", terug: "Niet nodig" },
    ],
  },
  {
    dag: "12 nov 2026",
    regels: [
      { tijd: "14:57", kanaal: "Toegang", wat: "Koppeling met het boekhoudpakket geweigerd. Nog geen gegevens gelezen.", go: "Alleen lezen", bewijs: "Foutmelding", terug: "Niet nodig" },
      { tijd: "13:05", kanaal: "Overig", wat: "Bestellingen per week naast elkaar gezet, met het deel via Google Ads.", go: "Alleen lezen", bewijs: "Notitie", terug: "Niet nodig" },
    ],
  },
  {
    dag: "9 nov 2026",
    regels: [
      { tijd: "16:06", kanaal: "Telefoon", wat: "Telefoon: 2 gesprekken. Inhoud onbekend, geen opname.", go: "Alleen lezen", bewijs: "Belgeschiedenis", terug: "Niet nodig" },
    ],
  },
  {
    dag: "8 nov 2026",
    regels: [
      { tijd: "13:58", kanaal: "Overig", wat: "WhatsApp-koppeling losgeraakt: de appjes van vandaag zijn niet te lezen.", go: "Alleen lezen", bewijs: "Status van de koppeling", terug: "Niet nodig" },
    ],
  },
  {
    dag: "7 nov 2026",
    regels: [
      { tijd: "10:31", kanaal: "Appje", wat: "WhatsApp-bericht van de klant.", go: "Alleen lezen", bewijs: "Chat", terug: "Niet nodig" },
    ],
  },
  {
    dag: "6 nov 2026",
    regels: [
      { tijd: "19:10", kanaal: "Tag Manager", wat: "Correctiemail aan de websitebouwer: pagina’s laden via een oud meetadres.", go: "Consultant 19:10", bewijs: "Versie in Tag Manager", terug: "Niet nodig" },
      { tijd: "14:44", kanaal: "Google Ads", wat: "Avondcampagne weer aan, met een lager budget.", go: "Klant 14:44", bewijs: "Teruggelezen in Google Ads", terug: "Vorige instelling uit back-up", stop: true },
      { tijd: "14:35", kanaal: "Factuur", wat: "Klant accepteert de gesplitste bedragen van een factuur.", go: "Alleen lezen", bewijs: "Factuur en boeking", terug: "Niet nodig" },
      { tijd: "14:16", kanaal: "Appje", wat: "WhatsApp: 16 berichten. Samenvatting weggelaten, nakijken in de bron.", go: "Alleen lezen", bewijs: "Chat", terug: "Niet nodig" },
    ],
  },
  {
    dag: "4 nov 2026",
    regels: [
      { tijd: "17:20", kanaal: "Overig", wat: "Bestellingen van vandaag gelezen: alle drie via Google Ads, geen geannuleerde.", go: "Alleen lezen", bewijs: "Webwinkel", terug: "Niet nodig" },
      { tijd: "17:01", kanaal: "Telefoon", wat: "Telefoon: 1 gesprek. Inhoud onbekend, geen opname.", go: "Alleen lezen", bewijs: "Belgeschiedenis", terug: "Niet nodig" },
    ],
  },
  {
    dag: "2 nov 2026",
    regels: [
      { tijd: "16:24", kanaal: "Telefoon", wat: "Telefoon: 1 gesprek. Inhoud onbekend, geen opname.", go: "Alleen lezen", bewijs: "Belgeschiedenis", terug: "Niet nodig" },
      { tijd: "10:00", kanaal: "Meting", wat: "Pakket van de servermeting nagekeken: actief, gebruik 1 procent.", go: "Alleen lezen", bewijs: "Notitie", terug: "Niet nodig" },
      { tijd: "09:56", kanaal: "Appje", wat: "Bericht met een wachtwoord ontvangen: door de koppeling weggelaten, niet gelezen.", go: "Alleen lezen", bewijs: "Chat", terug: "Niet nodig" },
      { tijd: "09:16", kanaal: "Meting", wat: "Klant gevraagd over te stappen naar een groter meetpakket, maandelijks opzegbaar.", go: "Consultant 09:16", bewijs: "Chat", terug: "Niet nodig" },
    ],
  },
  {
    dag: "1 nov 2026",
    regels: [
      { tijd: "20:42", kanaal: "Google Ads", wat: "Doel-ROAS verlaagd, zoals afgesproken met de klant.", go: "Klant 26 okt", bewijs: "Teruggelezen in Google Ads", terug: "Vorige instelling uit back-up", stop: true },
      { tijd: "20:14", kanaal: "Appje", wat: "WhatsApp: 21 berichten. Klant deelt bespreekpunten, morgen samen doornemen.", go: "Alleen lezen", bewijs: "Chat", terug: "Niet nodig" },
      { tijd: "19:31", kanaal: "Overig", wat: "Periodeknop in het klantportaal gelijkgetrokken en op de telefoon nagekeken.", go: "Consultant 19:31", bewijs: "Productiedata", terug: "Niet nodig" },
    ],
  },
]

function Lijst() {
  return (
    <div>
      {DAGEN.map((d) => (
        <div key={d.dag} className="lgb-dag">
          <p className="lgb-datum">{d.dag}</p>
          <ul className="lgb-lijst">
            {d.regels.map((r) => (
              <li key={d.dag + r.tijd + r.wat} className="lgb-rij" data-stop={r.stop ? '' : undefined}>
                <div>
                  <p className="lgb-kop">
                    <b>{r.tijd}</b>
                    <span>{r.kanaal}</span>
                  </p>
                  <p className="lgb-wat">{r.wat}</p>
                </div>
                <dl className="lgb-velden">
                  <div><dt>Akkoord</dt><dd>{r.go}</dd></div>
                  <div><dt>Bewijs</dt><dd>{r.bewijs}</dd></div>
                  <div><dt>Terugdraaien</dt><dd>{r.terug}</dd></div>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

const SNELHEID = 1600 // pixels per seconde tijdens het doorschieten
const MIN_RIT = 0.7 // seconden, ook voor een korte afstand
const PAUZE = 2600 // milliseconden stilstand op een stopregel
const BOVEN_PAUZE = 1400 // milliseconden stilstand bovenaan

function glad(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function LogboekSchuif() {
  const venster = useRef<HTMLDivElement>(null)
  const spoor = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const v = venster.current
    const s = spoor.current
    if (!v || !s) return
    const reduceer = window.matchMedia('(prefers-reduced-motion: reduce)')

    let y = 0
    let doel = 0
    let van = 0
    let ritStart = 0
    let ritDuur = 0
    let wachtTot = 0
    let stap = -1 // -1 is bovenaan, daarna de index van de stopregel
    let zichtbaar = false
    let vast = false
    let frame = 0
    let vorige = 0
    let actief: Element | null = null

    // Alleen de knop Beweging uit zet hem echt stil. Onder prefers-reduced-motion
    // springt hij van stop naar stop zonder te schuiven (Koen 3 dec: op zijn Mac
    // stond hij helemaal stil).
    const stil = () => document.documentElement.dataset.beweging === 'uit'
    const stops = () => Array.from(s.querySelectorAll<HTMLElement>('[data-stop]'))
    const max = () => Math.max(0, s.scrollHeight - v.clientHeight)
    const zet = (n: number) => {
      y = n
      s.style.transform = `translate3d(0, ${-n}px, 0)`
    }
    const markeer = (el: Element | null) => {
      if (actief) actief.removeAttribute('data-actief')
      actief = el
      if (el) el.setAttribute('data-actief', '')
    }
    const volgende = (nu: number) => {
      const lijst = stops()
      stap = stap + 1 >= lijst.length ? -1 : stap + 1
      const el = stap >= 0 ? lijst[stap] : null
      doel = el ? Math.min(max(), Math.max(0, el.offsetTop - v.clientHeight * 0.3)) : 0
      van = y
      ritStart = nu
      ritDuur = reduceer.matches ? 1 : Math.max(MIN_RIT, Math.abs(doel - van) / SNELHEID) * 1000
      markeer(null)
    }

    const tik = (nu: number) => {
      frame = requestAnimationFrame(tik)
      const pauzeVan = vorige ? nu - vorige : 0
      vorige = nu
      if (stil()) {
        // De klassen in STIJL maken het venster dan met de hand scrollbaar.
        // Opnieuw beginnen bovenaan zodra beweging weer mag, zonder sprong.
        y = 0
        stap = -1
        ritDuur = 0
        wachtTot = nu + BOVEN_PAUZE
        s.style.transform = ''
        markeer(null)
        return
      }
      if (!zichtbaar || vast) {
        // Geen tijd laten doorlopen terwijl het blok stilstaat.
        ritStart += pauzeVan
        wachtTot += pauzeVan
        return
      }
      if (nu < wachtTot) return
      if (ritDuur === 0) {
        volgende(nu)
        return
      }
      const t = Math.min(1, (nu - ritStart) / ritDuur)
      zet(van + (doel - van) * glad(t))
      if (t === 1) {
        ritDuur = 0
        const lijst = stops()
        if (stap >= 0) markeer(lijst[stap] ?? null)
        wachtTot = nu + (stap >= 0 ? PAUZE : BOVEN_PAUZE)
      }
    }

    const kijker = new IntersectionObserver(([e]) => {
      zichtbaar = e.isIntersecting
    })
    kijker.observe(v)
    const op = () => (vast = true)
    // Alleen toetsenbordfocus pauzeert, de muis niet: het blok is bijna
    // schermbreed, dus de muis staat er vrijwel altijd boven.
    const af = () => (vast = v.contains(document.activeElement))
    v.addEventListener('focusin', op)
    const los = () => setTimeout(af, 0)
    v.addEventListener('focusout', los)
    wachtTot = performance.now() + BOVEN_PAUZE
    frame = requestAnimationFrame(tik)

    return () => {
      cancelAnimationFrame(frame)
      kijker.disconnect()
      v.removeEventListener('focusin', op)
      v.removeEventListener('focusout', los)
      markeer(null)
    }
  }, [])

  return (
    <div ref={venster} className="lgb-venster" tabIndex={0} aria-label="Logboek van een klant, schuift vanzelf door">
      <div ref={spoor} className="lgb-spoor">
        <Lijst />
      </div>
    </div>
  )
}
