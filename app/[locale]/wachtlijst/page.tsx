import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import WaitlistForm from './WaitlistForm'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'wachtlijst' })
  return {
    title: t('h1'),
    description: t('sub'),
    robots: 'noindex',
  }
}

export default async function WaitlistPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('wachtlijst')

  return (
    <>
      {/* HERO */}
      <section className="bg-white px-6 pb-16 pt-28 sm:pt-32">
        <div className="mx-auto max-w-[1200px]">
          <p className="m-0 mb-5 font-display text-[12px] font-bold uppercase tracking-[0.12em] text-accent">
            {t('hero_eyebrow')}
          </p>

          <h1
            className="m-0 text-balance font-display font-extrabold text-primary"
            style={{ fontSize: 'clamp(34px, 4vw, 56px)', letterSpacing: '-0.03em', lineHeight: '1.08', maxWidth: '16ch' }}
          >
            {t('hero_h1')}{' '}
            <span className="text-accent">{t('hero_h1_accent')}</span>
          </h1>

          <p
            className="m-0 mt-6 max-w-[640px] text-[18px] leading-[1.6] text-[#2A3A54]"
          >
            {t('hero_sub')}
          </p>
        </div>
      </section>

      {/* FORM */}
      <section className="bg-surface" style={{ padding: '80px 24px 120px' }}>
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-accent text-[12px] font-display font-bold tracking-[0.12em] uppercase mb-6 flex items-center gap-[14px]">
                {t('form_eyebrow')}
              </p>
              <h2
                className="font-display font-extrabold text-primary leading-[1.08] tracking-[-0.025em] mb-4"
                style={{ fontWeight: 800, fontSize: 'clamp(30px, 3.4vw, 48px)' }}
              >
                {t('form_h2')}
              </h2>
              <p className="text-muted text-[16px] leading-relaxed mt-4">
                {t('form_sub')}
              </p>

              <div className="mt-8 pt-8 border-t border-border">
                <p className="text-[13px] text-muted">
                  {t('email_fallback_label')}{' '}
                  <a href="mailto:info@stevin.ai" className="text-accent hover:underline font-medium">
                    info@stevin.ai
                  </a>
                </p>
              </div>
            </div>

            <div>
              <WaitlistForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
