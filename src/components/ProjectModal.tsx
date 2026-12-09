import { useEffect, useRef } from 'react'
import { ArrowUpRight, CheckCircle2, FolderGit2, X } from 'lucide-react'
import type { ProjectItem } from '../data/portfolio'
import { pastelBgMap } from '../utils/pastel'
import { FourPointStar } from './Doodles'
import { ProjectArtwork } from './ProjectArtwork'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const pressedOutsideRef = useRef(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project && !dialog.open) {
      dialog.showModal()
    } else if (!project && dialog.open) {
      dialog.close()
    }
  }, [project])

  // Fallback light-dismiss for browsers without `closedby="any"` support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if ('closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect()
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      )
    }

    const onPointerDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e)
    }

    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e)) {
        dialog.close()
      }
      pressedOutsideRef.current = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={project ? 'project-modal-title' : undefined}
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="project-dialog m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-[2rem] border-2 border-charcoal bg-cream p-0 text-charcoal shadow-[8px_8px_0_#1E1C1A]"
    >
      {project && (
        <div>
          {/* Pastel header strip */}
          <div
            className={`relative border-b-[1.5px] border-charcoal px-6 py-5 sm:px-8 ${pastelBgMap[project.pastel]}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-charcoal bg-cream-soft text-xs font-bold text-charcoal">
                  {project.number}
                </span>
                <span className="rounded-full border border-charcoal bg-cream-soft px-3 py-1 text-xs font-semibold text-charcoal">
                  {project.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-charcoal bg-butter px-3 py-1 text-xs font-semibold text-charcoal">
                  <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                  {project.status}
                </span>
              </div>

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                autoFocus
                aria-label={`Close ${project.title} details`}
                className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-charcoal bg-cream-soft text-charcoal shadow-[2px_2px_0_#1E1C1A] transition-colors hover:bg-butter"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <h1
                id="project-modal-title"
                className="font-serif text-3xl leading-tight text-charcoal sm:text-4xl"
              >
                {project.title}
              </h1>
              <FourPointStar className="h-6 w-6 shrink-0" fill="#FBEBB5" />
            </div>
          </div>

          {/* Modal Body */}
          <div className="space-y-6 p-6 sm:p-8">
            <ProjectArtwork visualId={project.visualId} />

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-coral-text">
                Overview
              </h2>
              <p className="mt-2 text-base leading-relaxed text-charcoal">{project.description}</p>
            </div>

            {project.features && project.features.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-coral-text">
                  Key Features
                </h2>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 rounded-2xl border border-charcoal/20 bg-cream-soft px-3.5 py-2.5 text-sm text-charcoal"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-coral-text"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-coral-text">
                Built With
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border-[1.5px] border-charcoal bg-cream-soft px-3.5 py-1 text-xs font-semibold text-charcoal"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {(project.repositoryName || project.repositoryUrl) && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-charcoal bg-mint/60 px-4 py-3">
                <div className="flex items-center gap-2.5 text-sm text-charcoal">
                  <FolderGit2 aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <span>
                    Repository:{' '}
                    {project.repositoryName && (
                      <code className="rounded bg-cream-soft px-1.5 py-0.5 font-mono text-xs font-semibold">
                        {project.repositoryName}
                      </code>
                    )}
                  </span>
                </div>

                {project.repositoryUrl ? (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-charcoal bg-cream-soft px-3.5 py-1 text-xs font-semibold text-charcoal shadow-[2px_2px_0_#1E1C1A] transition-colors hover:bg-butter"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ) : (
                  <span className="text-xs font-medium text-muted">
                    Link configurable in portfolio.ts
                  </span>
                )}
              </div>
            )}

            <div className="flex justify-end border-t border-charcoal/15 pt-4">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-charcoal bg-butter px-6 py-2 text-sm font-semibold text-charcoal shadow-[2px_2px_0_#1E1C1A] transition-colors hover:bg-pink"
              >
                Close project
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
