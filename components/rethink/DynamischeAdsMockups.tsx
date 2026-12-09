import { MessageCircle, Share2, ThumbsUp } from 'lucide-react'
import StevinAd from './StevinAd'

/**
 * De drie plekken waar dezelfde Stevin-advertentie staat: een abri langs de
 * straat, de feed van Meta en een display-plek op een nieuwssite.
 *
 * Geen merklogo's van derden en geen echte krantenkoppen: de feedkaart en de
 * nieuwssite zijn neutraal opgebouwd, alleen herkenbaar als plek. De straatfoto
 * is een gegenereerde foto van een abri met een leeg paneel; de advertentie
 * ligt in de verhouding van dat paneel eroverheen.
 */

/** Buitenreclame: foto van een abri, de advertentie op het lichtpaneel. */
export function MockupBuiten() {
  return (
    <figure className="m-0">
      <div className="relative aspect-video w-full overflow-hidden rounded-[14px] bg-[#1b2230]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/dynamische-ads/abri-straat.jpg"
          alt="Abri langs een straat met een groot lichtpaneel waar de Stevin-advertentie in staat"
          width={1600}
          height={900}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Het lege paneel op de foto: 40,0% van links, 19,8% van boven, 19,9% breed, 57,3% hoog. */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: '40.04%',
            top: '19.8%',
            width: '19.92%',
            height: '57.3%',
            boxShadow: '0 0 28px 6px rgba(190,215,255,0.35)',
          }}
        >
          <StevinAd vorm="staand" />
          {/* Gloed van het lichtpaneel: een zachte verlichting van boven. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 40%)' }}
          />
        </div>
      </div>
    </figure>
  )
}

/** Meta-advertentie in de feed, binnen een telefoon. */
export function MockupFeed() {
  return (
    <figure className="m-0 flex justify-center">
      <div className="w-full max-w-[340px] rounded-[38px] border-[8px] border-primary bg-primary p-0 shadow-[0_18px_50px_rgba(10,22,40,0.25)]">
        <div className="overflow-hidden rounded-[30px] bg-white">
          {/* Statusbalk */}
          <div className="flex items-center justify-between px-5 pb-2 pt-3 text-[11px] font-semibold text-primary">
            <span>9:41</span>
            <span className="h-[6px] w-[54px] rounded-full bg-primary/85" />
            <span className="h-[8px] w-[18px] rounded-[3px] bg-primary/60" />
          </div>
          {/* Kop van de advertentie */}
          <div className="flex items-center gap-2.5 px-3.5 pb-2.5 pt-1">
            <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary">
              <svg viewBox="6 7 36 34" className="h-[18px] w-[18px]">
                <rect x="6" y="7" width="30" height="14" rx="4" fill="#3D8EFF" />
                <rect x="12" y="27" width="30" height="14" rx="4" fill="#3D8EFF" />
              </svg>
            </span>
            <div className="min-w-0 leading-tight">
              <p className="m-0 text-[13px] font-bold text-primary">Stevin.AI</p>
              <p className="m-0 text-[11px] text-[#5A6A85]">Gesponsord</p>
            </div>
          </div>
          <p className="m-0 px-3.5 pb-2.5 text-[13px] leading-[1.4] text-primary">
            Weten wat je marketing opleverde. Per aanvraag, per opdracht, per euro.
          </p>
          <StevinAd vorm="feed" />
          {/* Link onder de afbeelding */}
          <div className="flex items-center justify-between gap-3 bg-[#F3F7FF] px-3.5 py-2.5">
            <div className="min-w-0 leading-tight">
              <p className="m-0 text-[10.5px] uppercase tracking-wide text-[#5A6A85]">stevin.ai</p>
              <p className="m-0 truncate text-[12.5px] font-bold text-primary">Plan een kennismaking</p>
            </div>
            <span className="shrink-0 rounded-md bg-[#DCE6F6] px-3 py-1.5 text-[12px] font-bold text-primary">Meer info</span>
          </div>
          <div className="flex items-center justify-around px-3.5 py-2.5 text-[#5A6A85]">
            <span className="flex items-center gap-1.5 text-[12px]"><ThumbsUp size={16} aria-hidden="true" /> Leuk</span>
            <span className="flex items-center gap-1.5 text-[12px]"><MessageCircle size={16} aria-hidden="true" /> Reageer</span>
            <span className="flex items-center gap-1.5 text-[12px]"><Share2 size={16} aria-hidden="true" /> Deel</span>
          </div>
        </div>
      </div>
    </figure>
  )
}

function Streep({ b, h = 8, donker = false }: { b: string; h?: number; donker?: boolean }) {
  return <span className="block rounded-full" style={{ width: b, height: h, background: donker ? '#C5CFE0' : '#E3E8F1' }} />
}

function AdLabel() {
  return (
    <span className="mb-1 block text-right text-[9px] font-semibold uppercase tracking-wide text-[#8794AB]">Advertentie</span>
  )
}

/** Display op een nieuwssite: een brede plek bovenaan en een blok naast het artikel. */
export function MockupDisplay() {
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-[14px] border border-border bg-white shadow-[0_14px_40px_rgba(10,22,40,0.12)]">
        {/* Browserbalk */}
        <div className="flex items-center gap-3 border-b border-border bg-[#F3F5F9] px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#D0D6E2]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#D0D6E2]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#D0D6E2]" />
          </span>
          <span className="flex-1 rounded-md bg-white px-3 py-1 text-[11px] text-[#5A6A85]">nieuwssite.nl</span>
        </div>
        <div className="px-4 pb-5 pt-3 sm:px-6">
          {/* Kop van de site: alleen grijze vlakken, geen merk */}
          <div className="mb-3 flex items-center justify-between" aria-hidden="true">
            <span className="block h-5 w-28 rounded bg-[#1F2933]" />
            <span className="flex gap-3"><Streep b="38px" /><Streep b="38px" /><Streep b="38px" /></span>
          </div>
          {/* Brede plek, 970 x 250 */}
          <div>
            <AdLabel />
            <StevinAd vorm="breed" />
          </div>
          <div className="mt-5 grid grid-cols-[1fr_31%] gap-5" aria-hidden="true">
            {/* Artikel als skelet */}
            <div className="flex flex-col gap-2.5">
              <Streep b="92%" h={16} donker />
              <Streep b="70%" h={16} donker />
              <div className="mt-1 aspect-[16/8] w-full rounded-lg bg-[#E3E8F1]" />
              <Streep b="100%" />
              <Streep b="96%" />
              <Streep b="88%" />
              <Streep b="60%" />
            </div>
            {/* Blok naast het artikel, 300 x 250 */}
            <div className="flex flex-col gap-3">
              <div>
                <AdLabel />
                <StevinAd vorm="blok" />
              </div>
              <Streep b="100%" />
              <Streep b="82%" />
              <Streep b="94%" />
            </div>
          </div>
        </div>
      </div>
    </figure>
  )
}
