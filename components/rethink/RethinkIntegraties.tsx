import { Mail, MessageSquareText, Phone, ShoppingBag, type LucideIcon } from 'lucide-react'
import { Kennismaken, PaginaKop, h2Stijl, tekst } from './RethinkBlokken'

// /integraties (W-964, herbouwd 2 dec 2026 na Koens "slechte site"). Eerlijk
// in twee delen: wat elke dag draait en wat we op verzoek koppelen.
// "Elke dag" is nagekeken in sync_state op 2 dec 2026 21:22 UTC: laatste
// geslaagde sync binnen drie dagen. Shopify, HubSpot, Mailchimp, Klaviyo,
// Pinterest, TikTok en Snapchat hebben code maar geen verse sync (laatste
// run 12 aug of nooit), dus die staan onder "op verzoek".

type Kanaal = { naam: string; logo?: string; icoon?: LucideIcon; regel?: string }
type Groep = { kop: string; kanalen: Kanaal[] }

const ELKE_DAG: Groep[] = [
  {
    kop: 'Advertenties',
    kanalen: [
      { naam: 'Google Ads', logo: '/logos/merken/google-ads.svg', regel: 'Uitgaven, klikken en aanvragen per campagne, met je wijzigingen erbij.' },
      { naam: 'Meta', logo: '/logos/merken/meta.svg', regel: 'Uitgaven en resultaat op Facebook en Instagram.' },
      { naam: 'LinkedIn', logo: '/logos/merken/linkedin.svg', regel: 'Wat je op LinkedIn uitgeeft en wat het oplevert.' },
      { naam: 'Merchant Center', icoon: ShoppingBag, regel: 'Je producten en promoties in Google Shopping.' },
    ],
  },
  {
    kop: 'Website en vindbaarheid',
    kanalen: [
      { naam: 'Google Analytics', logo: '/logos/merken/google-analytics.svg', regel: 'Bezoek, gedrag en aanvragen op je site.' },
      { naam: 'Search Console', logo: '/logos/merken/google-search-console.svg', regel: 'Waarop je gevonden wordt en op welke positie.' },
      { naam: 'Tag Manager', logo: '/logos/tools/google-tag-manager.svg', regel: 'Of de meting op je site nog klopt.' },
      { naam: 'YouTube', logo: '/logos/merken/youtube.svg', regel: 'Bereik en weergaven van je video\u2019s.' },
      { naam: 'WooCommerce', logo: '/logos/tools/woocommerce.svg', regel: 'Bestellingen en omzet van je webshop.' },
    ],
  },
  {
    kop: 'Aanvragen en gesprekken',
    kanalen: [
      { naam: 'Telefonie', icoon: Phone, regel: 'Telefoontjes die uit je marketing komen, met de bron erbij.' },
      { naam: 'Websiteformulieren', icoon: MessageSquareText, regel: 'Aanvragen via je site, direct in je overzicht.' },
      { naam: 'Aanvragen per mail', icoon: Mail, regel: 'Mails van nieuwe klanten, gekoppeld aan de campagne.' },
    ],
  },
]

// Hier bouwen we de koppeling voor je zodra je het gebruikt.
const OP_VERZOEK: Kanaal[] = [
  { naam: 'ChatGPT Ads', logo: '/logos/merken/chatgpt.svg' },
  { naam: 'Microsoft Ads', logo: '/logos/merken/microsoft.svg' },
  { naam: 'TikTok', logo: '/logos/merken/tiktok.svg' },
  { naam: 'Pinterest', logo: '/logos/tools/pinterest.svg' },
  { naam: 'Snapchat', logo: '/logos/tools/snapchat.svg' },
  { naam: 'DV360', logo: '/logos/tools/dv360.svg' },
  { naam: 'Adform' },
  { naam: 'X Ads' },
  { naam: 'Spotify Ads' },
  { naam: 'Amazon Ads', logo: '/logos/merken/amazon.svg' },
  { naam: 'bol', logo: '/logos/merken/bol.svg' },
  { naam: 'Shopify', logo: '/logos/merken/shopify.svg' },
  { naam: 'HubSpot', logo: '/logos/merken/hubspot.svg' },
  { naam: 'Mailchimp', logo: '/logos/tools/mailchimp.svg' },
  { naam: 'Klaviyo' },
  { naam: 'Amplitude' },
  { naam: 'Hotjar' },
  { naam: 'Microsoft Clarity' },
  { naam: 'Cookiebot' },
  { naam: 'Trustpilot' },
  { naam: 'Exact Online', logo: '/logos/merken/exact-online.svg' },
  { naam: 'Moneybird', logo: '/logos/merken/moneybird.svg' },
]

function Logo({ k }: { k: Kanaal }) {
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-surface">
      {k.logo ? (
        <img src={k.logo} alt="" width={24} height={24} className="h-6 w-6 object-contain" loading="lazy" />
      ) : k.icoon ? (
        <k.icoon className="h-5 w-5 text-primary" strokeWidth={1.8} aria-hidden="true" />
      ) : (
        <span className="font-display text-[16px] font-extrabold text-primary" aria-hidden="true">
          {k.naam.charAt(0)}
        </span>
      )}
    </span>
  )
}

// Het adres van de koppeling komt uit de thread 'Bouw Claude-koppeling voor klanten'
// zodra die live en getest is. Niet mergen met dit tijdelijke adres.
const KOPPEL_ADRES = 'ADRES VOLGT NA TEST'
// Zet op true zodra de koppeling live en getest is. Dan verschijnt het blok
// op /integraties en de regel op de homepage.
export const KOPPELING_LIVE = false

export default function RethinkIntegraties() {
  return (
    <main className="bg-white">
      <PaginaKop
        brein="bol"
        eyebrow="Integraties"
        kop="Alles wat je gebruikt,"
        accent="in één brein."
        lede={<p className="m-0">Je advertenties, je website, je aanvragen en je gesprekken. Zo zie je welke bron echt klanten oplevert.</p>}
      />

      <section className="bg-white px-6 pb-8 pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Dit staat elke dag in het brein.
          </h2>
          <p className={`m-0 mt-5 max-w-[620px] ${tekst}`}>Per account, met de wijzigingen erbij.</p>
          <div className="mt-12 space-y-12">
            {ELKE_DAG.map((g) => (
              <div key={g.kop}>
                <h3 className="m-0 font-display text-[13px] font-bold uppercase tracking-[0.12em] text-accent">{g.kop}</h3>
                <ul className="m-0 mt-4 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
                  {g.kanalen.map((k) => (
                    <li key={k.naam} className="flex gap-4 rounded-[14px] border border-border bg-white p-5 shadow-[0_1px_2px_rgba(10,22,40,0.04)]">
                      <Logo k={k} />
                      <div>
                        <p className="m-0 font-display text-[17px] font-bold text-primary">{k.naam}</p>
                        <p className="m-0 mt-1 text-[15px] leading-[1.5] text-[#2A3A54]">{k.regel}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="chatgpt-claude" hidden={!KOPPELING_LIVE} className="scroll-mt-24 bg-[#F3F7FF] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Stevin in ChatGPT of Claude.
          </h2>
          <p className={`m-0 mt-5 max-w-[620px] ${tekst}`}>Vraag hoe je campagnes lopen, in je eigen woorden.</p>
          <ol className="m-0 mt-10 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-3">
            {[
              ['1', 'Open je instellingen', 'Ga in Claude of ChatGPT naar Connectors en kies een eigen connector toevoegen.'],
              ['2', 'Plak het adres van Stevin', KOPPEL_ADRES],
              ['3', 'Log in en keur goed', 'Log in met je Portal-account en keur de koppeling goed. Daarna stel je gewoon je vraag.'],
            ].map(([n, kop, tekstje]) => (
              <li key={n} className="rounded-[14px] bg-white p-6">
                <p className="m-0 font-display text-[13px] font-bold text-accent">Stap {n}</p>
                <p className="m-0 mt-2 font-display text-[18px] font-bold text-primary">{kop}</p>
                <p className="m-0 mt-2 break-words text-[16px] leading-[1.55] text-[#2A3A54]">{tekstje}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Gebruik je een van deze? Dan koppelen we hem.
          </h2>
          <p className={`m-0 mt-5 max-w-[620px] ${tekst}`}>
            Deze draaien nog niet elke dag voor elke klant. Gebruik je er een, dan bouwen we de koppeling voor je.
          </p>
          <ul className="m-0 mt-10 flex list-none flex-wrap gap-3 p-0">
            {OP_VERZOEK.map((k) => (
              <li key={k.naam} className="flex items-center gap-2.5 rounded-full border border-border bg-white py-2 pl-2.5 pr-4">
                {k.logo ? (
                  <img src={k.logo} alt="" width={22} height={22} className="h-[22px] w-[22px] object-contain" loading="lazy" />
                ) : (
                  <span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-surface font-display text-[12px] font-extrabold text-primary" aria-hidden="true">
                    {k.naam.charAt(0)}
                  </span>
                )}
                <span className="whitespace-nowrap text-[14px] font-medium text-[#2A3A54]">{k.naam}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Kennismaken kop="Iets anders?" zin="Heeft het een API of een export, dan koppelen we het." />
    </main>
  )
}
