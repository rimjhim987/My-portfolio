import { Menu, ArrowUpRight } from 'lucide-react'
import { portfolioConfig } from '../data/portfolio'

interface NavbarProps {
  onOpenMobileMenu: () => void
  mobileMenuOpen: boolean
}

export function Navbar({ onOpenMobileMenu, mobileMenuOpen }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b-[1.5px] border-charcoal/15 bg-cream/95 backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        {/* RS Monogram Logo */}
        <a
          href="#top"
          aria-label={`${portfolioConfig.identity.name} — Back to top`}
          className="group inline-flex items-center gap-2.5 rounded-full focus-visible:outline-offset-4"
        >
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border-[1.5px] border-charcoal bg-pink font-serif text-lg tracking-tight text-charcoal shadow-[2px_2px_0_#1E1C1A] transition-transform duration-200 group-hover:-rotate-3">
            {portfolioConfig.identity.initials}
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-charcoal sm:inline">
            {portfolioConfig.identity.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {portfolioConfig.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-1.5 text-sm font-medium text-charcoal transition-colors hover:text-coral-text after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-coral-text after:transition-all after:duration-200 hover:after:w-full"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="group inline-flex min-h-[42px] items-center gap-1.5 rounded-full border-[1.5px] border-charcoal bg-cream-soft px-5 py-2 text-sm font-semibold text-charcoal shadow-[2px_2px_0_#1E1C1A] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-butter hover:shadow-[4px_4px_0_#1E1C1A]"
          >
            <span>{portfolioConfig.ctaNavLabel}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-dialog"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border-[1.5px] border-charcoal bg-butter px-3.5 text-sm font-semibold text-charcoal shadow-[2px_2px_0_#1E1C1A] transition-colors hover:bg-pink md:hidden"
        >
          <Menu aria-hidden="true" className="h-5 w-5" />
          <span>Menu</span>
        </button>
      </div>
    </header>
  )
}
