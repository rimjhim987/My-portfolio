import type { CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { portfolioConfig } from '../data/portfolio'
import { DaisyFlower, FourPointStar, SparkleDots, SquiggleUnderline } from './Doodles'

export function HeroSection() {
  const { identity, hero } = portfolioConfig

  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:pt-20"
    >
      {/* Background decorative elements */}
      <FourPointStar
        className="pointer-events-none absolute left-6 top-8 hidden h-7 w-7 animate-float-gentle md:block"
        fill="#FBEBB5"
      />
      <DaisyFlower
        className="pointer-events-none absolute bottom-10 left-[44%] hidden h-10 w-10 animate-spin-slow lg:block"
        fill="#E7DFF8"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial column */}
        <div className="lg:col-span-7">
          {/* Eyebrow + pulsing availability */}
          <div
            className="hero-stagger mb-6 flex flex-wrap items-center gap-3"
            style={{ '--stagger-delay': '40ms' } as CSSProperties}
          >
            <span className="inline-flex items-center rounded-full border-[1.5px] border-charcoal bg-cream-soft px-3.5 py-1.5 text-xs font-semibold tracking-wide text-charcoal">
              {identity.eyebrow}
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-charcoal bg-mint px-3.5 py-1.5 text-xs font-semibold text-charcoal">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-coral" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral" />
              </span>
              <span>{identity.availabilityPill}</span>
            </span>
          </div>

          {/* Oversized serif headline */}
          <h1
            className="hero-stagger font-serif text-[2.65rem] leading-[1.06] tracking-tight text-charcoal sm:text-6xl lg:text-[4.25rem]"
            style={{ '--stagger-delay': '120ms' } as CSSProperties}
          >
            {hero.headlineBefore}
            <span className="relative inline-block italic text-coral">
              {hero.headlineHighlight}
              <SquiggleUnderline className="absolute -bottom-1.5 left-0 h-3 w-full" />
            </span>
            {hero.headlineAfter}
          </h1>

          {/* Description */}
          <p
            className="hero-stagger mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ '--stagger-delay': '200ms' } as CSSProperties}
          >
            {hero.description}
          </p>

          {/* Actions */}
          <div
            className="hero-stagger mt-9 flex flex-wrap items-center gap-5"
            style={{ '--stagger-delay': '280ms' } as CSSProperties}
          >
            <a
              href={hero.primaryCta.href}
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full border-[1.5px] border-charcoal bg-coral px-6 py-3 text-sm font-semibold text-cream-soft shadow-[3px_3px_0_#1E1C1A] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#1E1C1A]"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            <a
              href={hero.secondaryLink.href}
              className="group inline-flex min-h-[44px] items-center gap-1.5 py-2 text-sm font-semibold text-charcoal underline decoration-charcoal/40 decoration-[1.5px] underline-offset-4 transition-colors hover:text-coral-text hover:decoration-coral-text"
            >
              <span>{hero.secondaryLink.label}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Subtitle micro-meta */}
          <p
            className="hero-stagger mt-6 text-xs font-medium uppercase tracking-[0.12em] text-muted"
            style={{ '--stagger-delay': '340ms' } as CSSProperties}
          >
            {identity.subtitle} · {identity.location}
          </p>
        </div>

        {/* Right abstract pastel portrait card */}
        <div
          className="hero-stagger relative mx-auto w-full max-w-md lg:col-span-5"
          style={{ '--stagger-delay': '220ms' } as CSSProperties}
        >
          {/* Floating decorations around portrait card */}
          <FourPointStar
            className="pointer-events-none absolute -right-3 -top-5 z-20 h-9 w-9 animate-float-drift"
            fill="#FBEBB5"
          />
          <DaisyFlower
            className="pointer-events-none absolute -bottom-5 -left-4 z-20 h-12 w-12 animate-spin-reverse-slow"
            fill="#FADCE4"
          />
          <SparkleDots className="pointer-events-none absolute -right-5 bottom-14 z-20 h-11 w-11 animate-float-gentle" />

          {/* Main pastel portrait bento card */}
          <div className="editorial-card relative rotate-1 rounded-[2rem] bg-lavender p-6 sm:p-8">
            {/* Inner orbit artwork */}
            <div className="relative overflow-hidden rounded-[1.5rem] border-[1.5px] border-charcoal bg-cream-soft p-6">
              {/* Orbit lines SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 280"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <ellipse
                  cx="160"
                  cy="140"
                  rx="132"
                  ry="88"
                  transform="rotate(-14 160 140)"
                  stroke="#1E1C1A"
                  strokeOpacity="0.22"
                  strokeWidth="1.4"
                  strokeDasharray="5 5"
                />
                <ellipse
                  cx="160"
                  cy="140"
                  rx="108"
                  ry="68"
                  transform="rotate(18 160 140)"
                  stroke="#E9624B"
                  strokeOpacity="0.55"
                  strokeWidth="1.4"
                />
                <circle cx="48" cy="112" r="5" fill="#FBEBB5" stroke="#1E1C1A" strokeWidth="1.4" />
                <circle cx="274" cy="176" r="6" fill="#D2EFE0" stroke="#1E1C1A" strokeWidth="1.4" />
              </svg>

              {/* Top mini header inside card */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-charcoal bg-butter px-2.5 py-1 text-[11px] font-semibold text-charcoal">
                  <Sparkles aria-hidden="true" className="h-3 w-3 text-coral-text" />
                  Portfolio ’27
                </span>

                {/* Small decorative chart element */}
                <div
                  aria-hidden="true"
                  className="flex items-end gap-1 rounded-xl border border-charcoal bg-pink px-2.5 py-1.5"
                >
                  <span className="h-2.5 w-1.5 rounded-t-sm bg-charcoal/70" />
                  <span className="h-4 w-1.5 rounded-t-sm bg-coral" />
                  <span className="h-3 w-1.5 rounded-t-sm bg-charcoal/70" />
                  <span className="h-5 w-1.5 rounded-t-sm bg-mint-deep border border-charcoal/40" />
                </div>
              </div>

              {/* Center pastel portrait badge with "R" */}
              <div className="relative z-10 my-7 flex justify-center">
                <div className="relative flex h-40 w-40 items-center justify-center rounded-[1.75rem] border-[1.5px] border-charcoal bg-pink -rotate-3 shadow-[4px_4px_0_#1E1C1A]">
                  <div className="absolute -right-2 -top-2 h-8 w-8 rounded-full border-[1.5px] border-charcoal bg-butter" />
                  <div className="absolute -bottom-2 -left-2 h-6 w-12 rounded-full border-[1.5px] border-charcoal bg-mint" />
                  <span className="font-serif text-8xl leading-none text-charcoal select-none">
                    {hero.portraitLetter}
                  </span>
                </div>
              </div>

              {/* Bottom caption + mini sparkline chart */}
              <div className="relative z-10 flex items-end justify-between gap-3 pt-1">
                <div>
                  <p className="font-serif text-xl text-charcoal">{identity.name}</p>
                  <p className="text-xs font-medium text-muted">{identity.location}</p>
                </div>

                <div
                  aria-hidden="true"
                  className="rounded-xl border border-charcoal bg-mint/85 px-3 py-1.5"
                >
                  <svg viewBox="0 0 64 20" className="h-4 w-14" fill="none">
                    <path
                      d="M2 16C10 15 14 7 22 9C30 11 35 3 44 5C51 6.5 56 2 62 3"
                      stroke="#1E1C1A"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <circle cx="62" cy="3" r="2.2" fill="#E9624B" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
