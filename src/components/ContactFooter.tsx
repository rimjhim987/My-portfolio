import { ArrowUpRight, Mail, Settings2 } from 'lucide-react'
import { portfolioConfig, type ContactChannel } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import { pastelBgMap } from '../utils/pastel'
import { DaisyFlower, FourPointStar } from './Doodles'

function GitHubIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

function LinkedInIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

function ChannelIcon({ id }: { id: ContactChannel['id'] }) {
  switch (id) {
    case 'email':
      return <Mail aria-hidden="true" className="h-5 w-5" />
    case 'github':
      return <GitHubIcon className="h-5 w-5" />
    case 'linkedin':
      return <LinkedInIcon className="h-5 w-5" />
  }
}

const CURRENT_YEAR = new Date().getFullYear()

export function ContactFooter() {
  const { contact, footer, identity } = portfolioConfig
  const { ref, visible } = useReveal<HTMLElement>()

  const githubChannel = contact.channels.find((c) => c.id === 'github')
  const linkedinChannel = contact.channels.find((c) => c.id === 'linkedin')

  return (
    <div className="mt-10 bg-charcoal text-cream">
      {/* CONTACT SECTION */}
      <section
        id="contact"
        ref={ref}
        aria-labelledby="contact-heading"
        className="relative overflow-hidden px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-24"
      >
        {/* Pastel decorative elements on dark charcoal */}
        <FourPointStar
          className="pointer-events-none absolute right-10 top-12 h-9 w-9 animate-float-drift"
          fill="#FBEBB5"
        />
        <DaisyFlower
          className="pointer-events-none absolute bottom-12 left-8 hidden h-12 w-12 animate-spin-slow sm:block"
          fill="#E7DFF8"
        />

        <div className="mx-auto max-w-6xl">
          <div data-visible={visible} className="reveal-item max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-butter">
              {contact.sectionLabel}
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-serif text-4xl leading-[1.08] text-cream sm:text-5xl lg:text-6xl"
            >
              {contact.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-cream/80 sm:text-lg">
              {contact.text}
            </p>
          </div>

          {/* Contact channels / placeholders */}
          <div
            data-visible={visible}
            className="reveal-item mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {contact.channels.map((channel) => {
              const isConfigured = Boolean(channel.href.trim())

              if (isConfigured) {
                const isExternal = !channel.href.startsWith('mailto:')
                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={`group flex flex-col justify-between rounded-3xl border-[1.5px] border-charcoal p-6 text-charcoal shadow-[4px_4px_0_#FAF5ED] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-1 hover:shadow-[7px_7px_0_#FAF5ED] ${pastelBgMap[channel.pastel]}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-charcoal bg-cream-soft">
                        <ChannelIcon id={channel.id} />
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                    <div className="mt-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-charcoal/75">
                        {channel.label}
                      </p>
                      <p className="mt-1 break-words font-serif text-lg text-charcoal lg:text-xl">
                        {channel.displayValue}
                      </p>
                    </div>
                  </a>
                )
              }

              return (
                <div
                  key={channel.id}
                  className={`flex flex-col justify-between rounded-3xl border-[1.5px] border-charcoal p-6 text-charcoal shadow-[4px_4px_0_#FAF5ED] ${pastelBgMap[channel.pastel]}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-charcoal bg-cream-soft">
                      <ChannelIcon id={channel.id} />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-charcoal bg-cream-soft px-2.5 py-0.5 text-[11px] font-semibold text-charcoal">
                      <Settings2 aria-hidden="true" className="h-3 w-3" />
                      Placeholder
                    </span>
                  </div>
                  <div className="mt-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-charcoal/75">
                      {channel.label}
                    </p>
                    <p className="mt-1 font-serif text-xl text-charcoal">{channel.displayValue}</p>
                    <p className="mt-1.5 text-xs font-medium text-charcoal/80">
                      {channel.placeholderText}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {contact.configNote && (
            <p className="mt-6 text-xs text-cream/70">{contact.configNote}</p>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-cream/15 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <a
              href="#top"
              aria-label={`${identity.name} — Back to top`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border-[1.5px] border-cream/80 bg-pink font-serif text-base text-charcoal transition-transform duration-200 hover:-rotate-3"
            >
              {identity.initials}
            </a>
            <p className="text-sm text-cream/85">{footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* GitHub & LinkedIn icon buttons */}
            <div className="flex items-center gap-2.5">
              {[
                {
                  channel: githubChannel,
                  label: 'GitHub',
                  hoverClass: 'hover:border-pink hover:bg-pink hover:text-charcoal',
                  Icon: GitHubIcon,
                },
                {
                  channel: linkedinChannel,
                  label: 'LinkedIn',
                  hoverClass: 'hover:border-mint hover:bg-mint hover:text-charcoal',
                  Icon: LinkedInIcon,
                },
              ].map(({ channel, label, hoverClass, Icon }) => {
                const href = channel?.href.trim()
                return (
                  <a
                    key={label}
                    href={href || '#contact'}
                    target={href ? '_blank' : undefined}
                    rel={href ? 'noopener noreferrer' : undefined}
                    aria-label={
                      href
                        ? `${label} profile`
                        : `${label} profile placeholder — configure in contact section`
                    }
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/40 bg-charcoal-soft text-cream transition-colors ${hoverClass}`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>

            <span className="text-xs text-cream/70">
              © {CURRENT_YEAR} {identity.name}
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
