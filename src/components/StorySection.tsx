import { useEffect, useRef, useState } from 'react'
import { EDITOR_SCENES, EXPORT_SCENES, RECORD_SCENES } from '../data/studio'
import { ExportReframer } from './ExportReframer'
import { Icon, type IconName } from './Icons'
import { RecordMonitor } from './RecordMonitor'
import { TimelineEditor } from './TimelineEditor'

interface Chapter {
  id: 'record' | 'edit' | 'export'
  step: string
  kicker: string
  title: string
  copy: string
  detail: string
  icon: IconName
}

const CHAPTERS: Chapter[] = [
  {
    id: 'record',
    step: '01',
    kicker: 'Record together',
    title: 'Capture screen & reaction in sync.',
    copy: 'Film gameplay or app screens alongside live facecam commentary on supported devices—or import a clip and record your take beside it.',
    detail: 'Dual streams stay time-aligned, with recovery ready when a session is interrupted.',
    icon: 'screen',
  },
  {
    id: 'edit',
    step: '02',
    kicker: 'Edit independently',
    title: 'Every track stays yours to shape.',
    copy: 'Because your source, facecam and audio live on separate layers, you can nudge framing, drop in keyframes and balance commentary against game or clip sound.',
    detail: 'Scrub the playhead below the monitor to see live keyframe repositioning and audio ducking.',
    icon: 'layers',
  },
  {
    id: 'export',
    step: '03',
    kicker: 'Export everywhere',
    title: 'One take, framed for every feed.',
    copy: 'Switch seamlessly between vertical 9:16, widescreen 16:9 and square 1:1. Safe-zone overlays help you keep both action and expression unobstructed.',
    detail: 'Toggle ratios and safe zones in the preview to verify every crop before sharing.',
    icon: 'export',
  },
]

export function StorySection({
  playing,
  onTogglePlay,
  time,
}: {
  playing: boolean
  onTogglePlay: () => void
  time: number
}) {
  const [activeChapter, setActiveChapter] = useState(0)
  const stepRefs = useRef<(HTMLElement | null)[]>([])

  // Scroll-driven active chapter sync (non-hijacking native scroll)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      entries => {
        // Pick the chapter intersecting near the center band of the viewport
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          const idx = Number(visible[0].target.getAttribute('data-step-idx'))
          if (!Number.isNaN(idx)) setActiveChapter(idx)
        }
      },
      { rootMargin: '-32% 0px -36% 0px', threshold: [0.15, 0.4, 0.7] },
    )
    stepRefs.current.forEach(el => {
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  function jumpToChapter(idx: number) {
    setActiveChapter(idx)
    const target = stepRefs.current[idx]
    if (target && window.innerWidth >= 1024) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const current = CHAPTERS[activeChapter] ?? CHAPTERS[0]

  return (
    <section
      id="features"
      aria-label="How Reactake works from capture to export"
      className="relative bg-paper py-16 sm:py-22"
    >
      <div className="mx-auto w-full max-w-[1460px] px-5 sm:px-10 xl:px-16">
        {/* Compact section intro replacing redundant separate workflow section */}
        <header className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 pb-7 lg:mb-14">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-graphite">
              How it works · Capture to export
            </p>
            <h2 className="mt-3 text-[clamp(2.5rem,5vw,4.6rem)] font-bold leading-[0.95] tracking-[-0.068em] text-ink">
              From raw take to ready.
            </h2>
          </div>

          {/* Interactive chapter jump rail */}
          <div
            role="tablist"
            aria-label="Workflow chapters"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CHAPTERS.map((ch, idx) => {
              const selected = idx === activeChapter
              return (
                <button
                  key={ch.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => jumpToChapter(idx)}
                  className={`press-tactile inline-flex min-h-10 items-center gap-2 rounded-md px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.11em] ${
                    selected
                      ? 'bg-ink text-paper shadow-sm'
                      : 'border border-ink/15 bg-paper text-graphite hover:border-ink/40 hover:text-ink'
                  }`}
                >
                  <span className={selected ? 'text-signal' : 'text-graphite-soft'}>{ch.step}</span>
                  <span>{ch.kicker.split(' ')[0]}</span>
                </button>
              )
            })}
          </div>
        </header>

        {/* Mobile / tablet direct interactive view (clean, zero sticky awkwardness) */}
        <div className="lg:hidden">
          <div key={current.id} className="mb-6 motion-safe:animate-[line-rise_320ms_ease-out]">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-signal">
              <span>{current.step}</span>
              <span>/</span>
              <span>{current.kicker}</span>
            </div>
            <h3 className="mt-2 text-3xl font-bold leading-[1.02] tracking-[-0.055em] text-ink">
              {current.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-graphite">{current.copy}</p>
            <p className="mt-2 text-sm text-graphite-soft">{current.detail}</p>
          </div>
          {activeChapter === 0 && (
            <RecordMonitor
              gameplayScene={RECORD_SCENES.gameplay}
              importScene={RECORD_SCENES.imported}
              playing={playing}
              onTogglePlay={onTogglePlay}
              time={time}
            />
          )}
          {activeChapter === 1 && <TimelineEditor scenes={EDITOR_SCENES} />}
          {activeChapter === 2 && (
            <ExportReframer scenes={EXPORT_SCENES} playing={playing} time={time} />
          )}
        </div>

        {/* Desktop scroll-driven sticky studio storytelling */}
        <div className="hidden lg:grid lg:grid-cols-[0.68fr_1.32fr] lg:items-start lg:gap-12 xl:gap-16">
          {/* Left column: scrollable narrative chapters */}
          <div className="relative pl-6">
            {/* Subtle vertical track rail */}
            <div aria-hidden="true" className="absolute bottom-8 left-0 top-8 w-[2px] bg-ink/12">
              <div
                className="w-full rounded-full bg-signal transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  height: `${100 / CHAPTERS.length}%`,
                  transform: `translateY(${activeChapter * 100}%)`,
                }}
              />
            </div>

            {CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeChapter
              return (
                <article
                  key={chapter.id}
                  id={`step-${chapter.id}`}
                  ref={el => {
                    stepRefs.current[idx] = el
                  }}
                  data-step-idx={idx}
                  className={`flex min-h-[430px] flex-col justify-center py-10 transition-opacity duration-400 ${
                    isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                  }`}
                  onClick={() => setActiveChapter(idx)}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`grid size-8 place-items-center rounded-md border font-mono text-xs font-semibold tabular-nums transition-colors ${
                        isActive
                          ? 'border-signal bg-signal text-ink'
                          : 'border-ink/20 bg-paper text-graphite'
                      }`}
                    >
                      {chapter.step}
                    </span>
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-graphite">
                      {chapter.kicker}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[clamp(2rem,3.1vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.055em] text-ink">
                    {chapter.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-graphite sm:text-[17px]">
                    {chapter.copy}
                  </p>
                  <p className="mt-3 max-w-md border-l-2 border-signal/70 pl-3.5 text-sm leading-relaxed text-graphite-soft">
                    {chapter.detail}
                  </p>

                  {isActive && (
                    <div className="mt-6 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                      <Icon name={chapter.icon} size={14} className="text-signal" />
                      <span>Active in studio monitor →</span>
                    </div>
                  )}
                </article>
              )
            })}
          </div>

          {/* Right column: sticky live interactive studio monitor */}
          <div className="sticky top-24 min-w-0">
            <div
              key={current.id}
              className="motion-safe:animate-[clip-reveal_440ms_cubic-bezier(0.22,1,0.36,1)]"
            >
              {activeChapter === 0 && (
                <RecordMonitor
                  gameplayScene={RECORD_SCENES.gameplay}
                  importScene={RECORD_SCENES.imported}
                  playing={playing}
                  onTogglePlay={onTogglePlay}
                  time={time}
                />
              )}
              {activeChapter === 1 && <TimelineEditor scenes={EDITOR_SCENES} />}
              {activeChapter === 2 && (
                <ExportReframer scenes={EXPORT_SCENES} playing={playing} time={time} />
              )}
            </div>

            {/* Quiet hardware caption bar below sticky monitor */}
            <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-graphite-soft">
              <span>
                CH {current.step} / 03 — {current.kicker}
              </span>
              <span>Interactive browser preview</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
