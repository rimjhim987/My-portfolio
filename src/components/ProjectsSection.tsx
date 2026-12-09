import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { portfolioConfig, type ProjectItem } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import { pastelBgMap } from '../utils/pastel'
import { DaisyFlower } from './Doodles'
import { ProjectArtwork } from './ProjectArtwork'

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { projectsSection, projects } = portfolioConfig
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      id="work"
      ref={ref}
      aria-labelledby="work-heading"
      className="relative px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div
          data-visible={visible}
          className="reveal-item flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-coral-text">
              {projectsSection.sectionLabel}
            </p>
            <h2
              id="work-heading"
              className="mt-3 font-serif text-3xl leading-[1.12] text-charcoal sm:text-5xl"
            >
              {projectsSection.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-[1.0625rem]">
              {projectsSection.supportingText}
            </p>
          </div>

          <div className="hidden items-center gap-2 rounded-full border-[1.5px] border-charcoal bg-cream-soft px-4 py-2 text-xs font-semibold text-charcoal md:inline-flex">
            <DaisyFlower className="h-5 w-5 animate-spin-slow" fill="#FBEBB5" />
            <span>Click any card for details</span>
          </div>
        </div>

        {/* Two-column responsive bento grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              data-visible={visible}
              style={{ '--reveal-delay': `${Math.min(index * 75, 360)}ms` } as CSSProperties}
              aria-label={`View details for ${project.title} (${project.category})`}
              className={`reveal-item editorial-card editorial-card-interactive group flex h-full w-full flex-col rounded-[2rem] p-5 text-left sm:p-6 ${pastelBgMap[project.pastel]} ${project.tiltClass}`}
            >
              {/* Top meta row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-charcoal bg-cream-soft text-xs font-bold text-charcoal">
                    {project.number}
                  </span>
                  <span className="rounded-full border border-charcoal bg-cream-soft px-3 py-0.5 text-xs font-semibold text-charcoal">
                    {project.category}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-charcoal bg-butter/85 px-3 py-0.5 text-xs font-semibold text-charcoal">
                  <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                  {project.status}
                </span>
              </div>

              {/* Abstract CSS visual */}
              <div className="mt-4">
                <ProjectArtwork visualId={project.visualId} compact />
              </div>

              {/* Content */}
              <div className="mt-5 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-2xl leading-snug text-charcoal sm:text-[1.75rem]">
                      {project.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-charcoal bg-cream-soft text-charcoal transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                    {project.description}
                  </p>
                </div>

                {/* Technology tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-charcoal/80 bg-cream-soft px-3 py-1 text-xs font-medium text-charcoal"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
