import PijlKnop from '@/components/PijlKnop'

interface CTABlockProps {
  title: string
  description: string
  buttonText?: string
  buttonHref?: string
  light?: boolean
}

export default function CTABlock({
  title,
  description,
  buttonText = 'Plan een gesprek',
  buttonHref = '/contact',
  light = false,
}: CTABlockProps) {
  return (
    <div className={`relative rounded-3xl px-8 py-16 sm:px-16 sm:py-20 text-center overflow-hidden ${light ? 'bg-white border border-border' : 'bg-[#0A1628]'}`}>
      {!light && (
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #3D8EFF 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }} />
      )}
      <div className="relative">
        <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight ${light ? 'text-primary' : 'text-white'}`}>
          {title}
        </h2>
        <p className={`mt-5 text-lg max-w-xl mx-auto leading-relaxed ${light ? 'text-muted' : 'text-slate-300'}`}>
          {description}
        </p>
        <PijlKnop href={buttonHref} donker={!light} className="mt-10">
          {buttonText}
        </PijlKnop>
      </div>
    </div>
  )
}
