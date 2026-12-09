import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { portfolioConfig } from '../data/portfolio'
import { DaisyFlower, FourPointStar } from './Doodles'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  const handleLinkClick = () => {
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      id="mobile-nav-dialog"
      aria-label="Mobile navigation"
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="mobile-menu-dialog fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-cream p-0 text-charcoal"
    >
      <div className="relative flex min-h-dvh flex-col justify-between overflow-y-auto px-6 py-5 sm:px-10">
        {/* Decorative pastel shapes */}
        <FourPointStar
          className="pointer-events-none absolute right-14 top-24 h-8 w-8 animate-float-gentle"
          fill="#FBEBB5"
        />
        <DaisyFlower
          className="pointer-events-none absolute bottom-28 right-8 h-12 w-12 animate-spin-slow"
          fill="#FADCE4"
        />

        {/* Top bar */}
        <div className="flex items-center justify-between">
          <a
            href="#top"
            onClick={handleLinkClick}
            aria-label={`${portfolioConfig.identity.name} — Back to top`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border-[1.5px] border-charcoal bg-pink font-serif text-lg text-charcoal shadow-[2px_2px_0_#1E1C1A]"
          >
            {portfolioConfig.identity.initials}
          </a>

          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full border-[1.5px] border-charcoal bg-cream-soft px-4 text-sm font-semibold text-charcoal shadow-[2px_2px_0_#1E1C1A] transition-colors hover:bg-butter"
          >
            <X aria-hidden="true" className="h-4 w-4" />
            <span>Close</span>
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Mobile sections" className="my-10">
          <ul className="space-y-4">
            {portfolioConfig.navigation.map((item, idx) => {
              const badgeColors = ['bg-pink', 'bg-butter', 'bg-lavender']
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className="group flex items-center justify-between rounded-3xl border-[1.5px] border-charcoal bg-cream-soft px-5 py-4 shadow-[3px_3px_0_#1E1C1A] transition-colors hover:bg-butter"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-charcoal text-xs font-bold ${badgeColors[idx % badgeColors.length]}`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-serif text-3xl text-charcoal">{item.label}</span>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-5 w-5 text-charcoal transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              )
            })}

            <li>
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="group flex items-center justify-between rounded-3xl border-[1.5px] border-charcoal bg-mint px-5 py-4 shadow-[3px_3px_0_#1E1C1A] transition-colors hover:bg-butter"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-charcoal bg-cream-soft text-xs font-bold">
                    04
                  </span>
                  <span className="font-serif text-3xl text-charcoal">
                    {portfolioConfig.ctaNavLabel}
                  </span>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 text-charcoal transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </li>
          </ul>
        </nav>

        {/* Bottom availability summary */}
        <div className="rounded-2xl border-[1.5px] border-charcoal bg-lavender/70 p-4">
          <div className="flex items-center gap-2.5 text-sm font-medium text-charcoal">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-coral" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral" />
            </span>
            <span>{portfolioConfig.identity.availabilityPill}</span>
          </div>
          <p className="mt-1 text-xs text-muted">
            {portfolioConfig.identity.subtitle} · {portfolioConfig.identity.location}
          </p>
        </div>
      </div>
    </dialog>
  )
}
