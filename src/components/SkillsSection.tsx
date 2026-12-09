import type { CSSProperties } from 'react'
import { portfolioConfig } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import { pastelBgMap } from '../utils/pastel'
import { FourPointStar } from './Doodles'

export function SkillsSection() {
  const { skillsSection } = portfolioConfig
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      id="skills"
      ref={ref}
      aria-labelledby="skills-heading"
      className="relative px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div data-visible={visible} className="reveal-item max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-coral-text">
            {skillsSection.sectionLabel}
          </p>
          <h2
            id="skills-heading"
            className="mt-3 font-serif text-3xl leading-[1.12] text-charcoal sm:text-5xl"
          >
            {skillsSection.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-[1.0625rem]">
            {skillsSection.supportingText}
          </p>
        </div>

        {/* Four Pastel Skill Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillsSection.groups.map((group, index) => (
            <article
              key={group.id}
              data-visible={visible}
              style={{ '--reveal-delay': `${index * 80}ms` } as CSSProperties}
              className={`reveal-item editorial-card relative rounded-[2rem] p-6 sm:p-7 ${pastelBgMap[group.pastel]} ${group.tiltClass}`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-serif text-2xl text-charcoal sm:text-[1.75rem]">
                  {group.title}
                </h3>
                <FourPointStar className="h-5 w-5 shrink-0" fill="#FAF5ED" />
              </div>

              <ul className="mt-5 flex flex-wrap gap-2.5" aria-label={`${group.title} skills`}>
                {group.items.map((skill) => {
                  const isLearning = skill.includes('Learning')
                  return (
                    <li key={skill}>
                      <span
                        className={`inline-flex items-center rounded-full border-[1.5px] border-charcoal px-3.5 py-1.5 text-sm font-medium text-charcoal transition-all duration-200 hover:-translate-y-0.5 hover:bg-butter hover:shadow-[2px_2px_0_#1E1C1A] ${
                          isLearning ? 'bg-cream-soft/85 border-dashed' : 'bg-cream-soft'
                        }`}
                      >
                        {skill}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
