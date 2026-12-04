// W-973: /werkspot-alternatief, per branche. Concept, noindex en niet in de sitemap
// tot Koen de tekst heeft gezien.
//
// Wat hier staat is bewust weinig. Een leadprijs verschilt per opdracht en staat
// bij Werkspot voor je reageert in de app, dus de rekensom vraagt de prijs van
// de bezoeker zelf. Het enige bedrag dat we noemen is de bandbreedte die Werkspot
// zelf publiceert (FAQ, bijgewerkt 24-08-2026, gelezen op 4 dec 2026).
// Bureau-schattingen van derden (Veentjer Agency, VakmanAI) staan niet op de pagina:
// het zijn eigen schattingen van partijen die leadgeneratie of een eigen product
// verkopen. De bronnenlijst staat in docs/WERKSPOT_ALTERNATIEF_W973.md.

export const WERKSPOT_LEADPRIJS = { van: 3, tot: 75, gelezen: '4 december 2026' } as const

export const STEVIN_PAKKET_JAAR = 1399
export const STEVIN_PAKKET_MAAND = 1499

export type Branche = {
  slug: string
  /** Meervoud, voor kop en tekst: "stoffeerders". */
  naam: string
  /** Enkelvoud met lidwoord: "een stoffeerder". */
  een: string
  titel: string
  omschrijving: string
  /** Voorbeeldgetallen in de rekensom, expliciet als voorbeeld getoond. */
  voorbeeld: { leads: number; prijs: number; gewonnen: number }
  /** Wat een eigen kanaal voor dit vak is, in woorden van het vak. */
  eigenKanaal: { t: string; d: string }[]
  zoekt: string
  case: { label: string; href: string; d: string }
}

export const BRANCHES: Branche[] = [
  {
    slug: 'stoffeerders',
    naam: 'stoffeerders',
    een: 'een stoffeerder',
    titel: 'Werkspot alternatief voor stoffeerders',
    omschrijving:
      'Reken uit wat een gewonnen opdracht je bij Werkspot kost, en wat je zelf in handen hebt als je een eigen naam opbouwt. Voor stoffeerders, met de rekensom erbij.',
    voorbeeld: { leads: 20, prijs: 25, gewonnen: 4 },
    zoekt: 'meubels laten bekleden of een trap laten stofferen',
    eigenKanaal: [
      {
        t: 'Gevonden op wat jij het liefst doet',
        d: 'Wie zijn eetkamerstoelen wil laten bekleden zoekt dat in Google, in jouw regio. Met eigen advertenties en een eigen pagina kies je het werk dat je wilt, in plaats van de klus die als eerste verschijnt.',
      },
      {
        t: 'Reviews die van jou blijven',
        d: 'Een review op je Google-bedrijfsprofiel staat bij jouw naam, ook als je morgen stopt met een platform. Dat is wat een nieuwe klant ziet voordat hij belt.',
      },
      {
        t: 'Weten welke advertentie een opdracht werd',
        d: 'Een aanvraag via je eigen site komt bij jou binnen met erbij waar hij vandaan kwam. Zo zie je welke advertentie een opdracht opleverde en welke alleen geld kostte.',
      },
    ],
    case: {
      label: 'Klantcase: Hans Schepers Stoffering',
      href: '/case-studies/hans-schepers',
      d: 'Wat we deden voor een meubelstoffeerder in Oirschot.',
    },
  },
  {
    slug: 'installateurs',
    naam: 'installateurs',
    een: 'een installateur',
    titel: 'Werkspot alternatief voor installateurs',
    omschrijving:
      'Reken uit wat een gewonnen opdracht je bij Werkspot kost, en wat je zelf in handen hebt als je een eigen naam opbouwt. Voor installateurs, met de rekensom erbij.',
    voorbeeld: { leads: 20, prijs: 40, gewonnen: 4 },
    zoekt: 'een warmtepomp, laadpaal, zonnepanelen of een nieuwe groepenkast',
    eigenKanaal: [
      {
        t: 'Gevonden in jouw werkgebied',
        d: 'Wie een laadpaal of thuisbatterij wil, zoekt op de dienst en de plaats. Een eigen pagina per dienst en per plaats, met wat daar echt geldt, wordt gevonden zonder dat je per aanvraag betaalt.',
      },
      {
        t: 'Reviews op je eigen naam',
        d: 'Bij installatiewerk kijkt een klant eerst naar de ervaringen van anderen. Reviews op je eigen Google-profiel blijven staan en werken voor elke aanvraag die daarna komt.',
      },
      {
        t: 'Meten welk werk geld oplevert',
        d: 'Een laadpaal en een groepenkast brengen niet evenveel op. Als elke aanvraag terug te zien is als opdracht met een bedrag, stuur je op het werk dat loont en niet op het aantal telefoonnummers.',
      },
    ],
    case: {
      label: 'Klantcase: Ecomy',
      href: '/case-studies/ecomy-energie',
      d: 'Wat we deden voor een installateur van zonnepanelen en thuisbatterijen in Wijchen.',
    },
  },
]

export const getBranche = (slug: string) => BRANCHES.find((b) => b.slug === slug)
