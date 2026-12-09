import type { CSSProperties } from 'react'
import { Compass, GraduationCap, Sparkles } from 'lucide-react'
import { portfolioConfig } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import { pastelBgMap } from '../utils/pastel'
import { FourPointStar } from './Doodles'

export function AboutSection() {
  const { about } = portfolioConfig
  const { ref, visible } = useReveal<HTMLElement>()

  const iconMap = {
    graduation: GraduationCap,
    focus: Sparkles,
    location: Compass,
  } as const

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className="relative px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div
          data-visible={visible}
          className="reveal-item grid gap-10 lg:grid-cols-12 lg:items-start"
        >
          {/* Left editorial intro */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-coral-text">
              {about.sectionLabel}
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-serif text-3xl leading-[1.12] text-charcoal sm:text-5xl"
            >
              {about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-[1.0625rem]">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right interactive pastel bento cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {about.bentoCards.map((card, index) => {
              const Icon = iconMap[card.id as keyof typeof iconMap] ?? Sparkles
              const spanFull = index === 2 ? 'sm:col-span-2' : ''

              return (
                <article
                  key={card.id}
                  data-visible={visible}
                  style={{ '--reveal-delay': `${index * 90}ms` } as CSSProperties}
                  className={`reveal-item editorial-card editorial-card-interactive relative rounded-3xl p-6 ${pastelBgMap[card.pastel]} ${card.tiltClass} ${spanFull}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex items-center rounded-full border border-charcoal bg-cream-soft px-3 py-1 text-xs font-semibold text-charcoal">
                      {card.eyebrow}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border-[1.5px] border-charcoal bg-cream-soft text-charcoal">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3
                      className={`font-serif text-charcoal ${
                        card.id === 'graduation' ? 'text-5xl sm:text-6xl' : 'text-2xl sm:text-3xl'
                      }`}
                    >
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-charcoal">{card.subtitle}</p>
                    <p className="mt-1 text-xs font-medium text-muted">{card.detail}</p>
                  </div>

                  {card.id === 'graduation' && (
                    <FourPointStar
                      className="pointer-events-none absolute bottom-4 right-5 h-6 w-6 animate-float-gentle"
                      fill="#FADCE4"
                    />
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
