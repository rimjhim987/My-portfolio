import type { ProjectVisualId } from '../data/portfolio'

interface ProjectArtworkProps {
  visualId: ProjectVisualId
  compact?: boolean
}

/**
 * Pure CSS + geometric SVG editorial illustrations for each project card and modal.
 */
export function ProjectArtwork({ visualId, compact = false }: ProjectArtworkProps) {
  const heightClass = compact ? 'h-44 sm:h-48' : 'h-48 sm:h-56'

  switch (visualId) {
    case 'recipe':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border-[1.5px] border-charcoal bg-cream-soft p-4 flex items-center justify-center`}
        >
          {/* Decorative soft dots */}
          <div className="absolute -left-4 -top-4 h-20 w-20 rounded-full bg-butter/80 border border-charcoal/20" />
          <div className="absolute right-4 bottom-3 h-10 w-10 rounded-full bg-mint/90 border border-charcoal" />

          {/* Stacked recipe cards */}
          <div className="relative flex items-center gap-3 w-full max-w-[270px]">
            <div className="w-28 h-28 rounded-2xl border-[1.5px] border-charcoal bg-pink p-3 -rotate-3 shadow-[2px_2px_0_#1E1C1A] flex flex-col justify-between shrink-0">
              <div className="flex items-center justify-between">
                <span className="h-3 w-3 rounded-full bg-coral border border-charcoal" />
                <span className="text-[10px] font-semibold tracking-wide text-charcoal">25m</span>
              </div>
              <div className="mx-auto h-11 w-11 rounded-full bg-butter border-[1.5px] border-charcoal flex items-center justify-center">
                <span className="h-5 w-5 rounded-full border-[1.5px] border-charcoal bg-cream-soft" />
              </div>
              <div className="h-2 w-14 rounded-full bg-charcoal/80" />
            </div>

            <div className="flex-1 rounded-2xl border-[1.5px] border-charcoal bg-cream p-3 rotate-2 shadow-[2px_2px_0_#1E1C1A] space-y-2">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-8 rounded-full bg-butter border border-charcoal" />
                <span className="h-2.5 w-6 rounded-full bg-lavender border border-charcoal" />
              </div>
              <div className="h-2.5 w-full rounded-full bg-charcoal/85" />
              <div className="h-2 w-4/5 rounded-full bg-charcoal/30" />
              <div className="pt-1 flex items-center justify-between">
                <div className="flex gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                  <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                  <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                </div>
                <span className="h-4 w-4 rounded-full bg-pink border border-charcoal" />
              </div>
            </div>
          </div>
        </div>
      )

    case 'expense':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border-[1.5px] border-charcoal bg-cream-soft p-4 flex items-center justify-center`}
        >
          <div className="absolute right-5 top-3 h-7 w-7 rounded-full bg-butter border border-charcoal" />
          <div className="w-full max-w-[270px] rounded-2xl border-[1.5px] border-charcoal bg-cream p-3.5 shadow-[3px_3px_0_#1E1C1A]">
            <div className="flex items-center justify-between pb-2.5 border-b border-charcoal/15">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-mint-deep border border-charcoal" />
                <span className="h-2 w-16 rounded-full bg-charcoal/80" />
              </div>
              <span className="rounded-full border border-charcoal bg-butter px-2 py-0.5 text-[10px] font-semibold">
                Firestore
              </span>
            </div>
            {/* Mini CSS bar chart */}
            <div className="mt-3 flex items-end justify-between gap-2 h-16 px-1">
              <div className="flex-1 h-7 rounded-t-lg border-[1.5px] border-charcoal bg-pink" />
              <div className="flex-1 h-12 rounded-t-lg border-[1.5px] border-charcoal bg-butter" />
              <div className="flex-1 h-9 rounded-t-lg border-[1.5px] border-charcoal bg-lavender" />
              <div className="flex-1 h-14 rounded-t-lg border-[1.5px] border-charcoal bg-mint-deep" />
              <div className="flex-1 h-10 rounded-t-lg border-[1.5px] border-charcoal bg-coral/80" />
            </div>
          </div>
        </div>
      )

    case 'movie':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border-[1.5px] border-charcoal bg-cream-soft p-4 flex items-center justify-center`}
        >
          {/* Film strip & poster cards */}
          <div className="relative flex items-center justify-center gap-3 w-full max-w-[270px]">
            <div className="w-24 h-32 rounded-xl border-[1.5px] border-charcoal bg-lavender -rotate-6 shadow-[2px_2px_0_#1E1C1A] p-2 flex flex-col justify-between">
              <div className="h-14 rounded-lg border border-charcoal bg-cream-soft flex items-center justify-center">
                <div className="w-0 h-0 border-y-[7px] border-y-transparent border-l-[12px] border-l-charcoal ml-0.5" />
              </div>
              <div className="space-y-1">
                <div className="h-2 w-12 rounded-full bg-charcoal/80" />
                <div className="h-1.5 w-8 rounded-full bg-charcoal/35" />
              </div>
            </div>

            <div className="w-28 h-34 rounded-xl border-[1.5px] border-charcoal bg-pink rotate-3 shadow-[3px_3px_0_#1E1C1A] p-2.5 flex flex-col justify-between">
              <div className="flex justify-between items-center">
                <span className="h-2.5 w-8 rounded-full bg-butter border border-charcoal" />
                <span className="h-3 w-3 rounded-full bg-coral border border-charcoal" />
              </div>
              <div className="h-14 rounded-lg border border-charcoal bg-charcoal flex items-center justify-center">
                <div className="h-7 w-7 rounded-full border-2 border-butter flex items-center justify-center">
                  <div className="w-0 h-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-butter ml-0.5" />
                </div>
              </div>
              <div className="h-2 w-16 rounded-full bg-charcoal/85" />
            </div>
          </div>
        </div>
      )

    case 'youtube-ai':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border-[1.5px] border-charcoal bg-cream-soft p-4 flex items-center justify-center`}
        >
          <div className="w-full max-w-[280px] space-y-2.5">
            {/* Transcript & Vector nodes */}
            <div className="flex items-center gap-2">
              <div className="h-12 w-16 rounded-xl border-[1.5px] border-charcoal bg-coral flex items-center justify-center shadow-[2px_2px_0_#1E1C1A]">
                <div className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[10px] border-l-cream-soft ml-0.5" />
              </div>
              <div className="flex-1 h-[1.5px] border-t-2 border-dashed border-charcoal/50" />
              <div className="h-12 w-14 rounded-xl border-[1.5px] border-charcoal bg-butter grid grid-cols-2 gap-1 p-2 shadow-[2px_2px_0_#1E1C1A]">
                <span className="rounded-sm bg-charcoal/80" />
                <span className="rounded-sm bg-lavender-deep border border-charcoal" />
                <span className="rounded-sm bg-mint-deep border border-charcoal" />
                <span className="rounded-sm bg-charcoal/40" />
              </div>
            </div>

            {/* Chat answer bubble */}
            <div className="rounded-2xl border-[1.5px] border-charcoal bg-lavender p-2.5 shadow-[2px_2px_0_#1E1C1A]">
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-mint-deep border border-charcoal" />
                <span className="text-[10px] font-semibold text-charcoal">FAISS + Ollama</span>
              </div>
              <div className="h-2 w-11/12 rounded-full bg-charcoal/80 mb-1" />
              <div className="h-2 w-2/3 rounded-full bg-charcoal/40" />
            </div>
          </div>
        </div>
      )

    case 'action-nest':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border-[1.5px] border-charcoal bg-cream-soft p-4 flex items-center justify-center`}
        >
          <div className="relative flex items-center gap-3 w-full max-w-[270px]">
            {/* PDF sheet */}
            <div className="w-24 h-30 rounded-xl border-[1.5px] border-charcoal bg-cream p-2.5 -rotate-3 shadow-[2px_2px_0_#1E1C1A] flex flex-col justify-between shrink-0">
              <span className="inline-block w-fit rounded border border-charcoal bg-coral/90 px-1.5 py-0.5 text-[9px] font-bold text-cream-soft">
                PDF
              </span>
              <div className="space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-charcoal/70" />
                <div className="h-1.5 w-4/5 rounded-full bg-charcoal/40" />
                <div className="h-1.5 w-full rounded-full bg-charcoal/70" />
              </div>
              <div className="h-3 w-10 rounded-full bg-butter border border-charcoal" />
            </div>

            {/* Extracted Action checklist */}
            <div className="flex-1 rounded-xl border-[1.5px] border-charcoal bg-mint p-2.5 rotate-2 shadow-[2px_2px_0_#1E1C1A] space-y-2">
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span
                    className={`h-3.5 w-3.5 rounded border border-charcoal shrink-0 ${
                      idx === 0 ? 'bg-butter' : idx === 1 ? 'bg-pink' : 'bg-cream-soft'
                    }`}
                  />
                  <span className="h-2 flex-1 rounded-full bg-charcoal/75" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )

    case 'resume':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border-[1.5px] border-charcoal bg-cream-soft p-4 flex items-center justify-center`}
        >
          {/* Layered A4 pages */}
          <div className="relative flex items-center justify-center w-full max-w-[260px] h-32">
            <div className="absolute left-6 w-24 h-28 rounded-lg border-[1.5px] border-charcoal bg-lavender -rotate-6 shadow-[2px_2px_0_#1E1C1A]" />
            <div className="absolute right-6 w-24 h-28 rounded-lg border-[1.5px] border-charcoal bg-butter rotate-6 shadow-[2px_2px_0_#1E1C1A]" />
            <div className="relative z-10 w-28 h-32 rounded-lg border-[1.5px] border-charcoal bg-cream p-2.5 shadow-[3px_3px_0_#1E1C1A] flex flex-col justify-between">
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-full border border-charcoal bg-pink shrink-0" />
                <div className="space-y-1 flex-1">
                  <div className="h-2 w-full rounded-full bg-charcoal/85" />
                  <div className="h-1.5 w-2/3 rounded-full bg-charcoal/40" />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-charcoal/30" />
                <div className="h-1.5 w-5/6 rounded-full bg-charcoal/30" />
                <div className="h-1.5 w-4/6 rounded-full bg-charcoal/30" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold tracking-wide text-charcoal">A4 × 5</span>
                <span className="rounded-full border border-charcoal bg-mint px-2 py-0.5 text-[9px] font-semibold">
                  PDF
                </span>
              </div>
            </div>
          </div>
        </div>
      )
  }
}
