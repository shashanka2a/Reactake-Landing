import { useEffect, useState } from 'react'
import { WORKFLOW_SCENES } from '../data/studio'
import { Icon } from './Icons'
import { MobileCanvas } from './MobileCanvas'
import { formatTimecode, useInView, useReducedMotion, useReveal } from './MotionPrimitives'
import { PhoneFrame } from './PhoneFrame'
import { Waveform } from './Waveform'

const EXPORT_RATIOS = [
  { id: '9:16', label: '9:16', target: 'Reels · Shorts · TikTok', w: 9, h: 16, maxW: '132px' },
  { id: '1:1', label: '1:1', target: 'Square feed', w: 1, h: 1, maxW: '164px' },
  { id: '16:9', label: '16:9', target: 'YouTube video', w: 16, h: 9, maxW: '100%' },
] as const

export function MobileWorkflow({
  playing,
  onTogglePlay,
  time,
}: {
  playing: boolean
  onTogglePlay: () => void
  time: number
}) {
  const { ref: sectionRef, inView } = useInView<HTMLElement>(0.1)
  const reduced = useReducedMotion()

  // Stage 01: Record
  const [recordMode, setRecordMode] = useState<'screen' | 'import'>('screen')
  // Stage 02: Edit
  const [scrubTime, setScrubTime] = useState(14.5)
  const [voiceVol, setVoiceVol] = useState(85)
  const [clipVol, setClipVol] = useState(48)
  // Stage 03: Export
  const [exportIdx, setExportIdx] = useState(0)
  const [exportProgress, setExportProgress] = useState(72)
  const [exporting, setExporting] = useState(false)

  const stage1Reveal = useReveal(0.14)
  const stage2Reveal = useReveal(0.14)
  const stage3Reveal = useReveal(0.14)

  // Automatically toggle export format preview & fill progress gently while section is visible
  useEffect(() => {
    if (!inView || !playing || reduced || exporting) return
    const timer = window.setInterval(() => {
      setExportIdx(prev => (prev + 1) % EXPORT_RATIOS.length)
      setExportProgress(p => (p >= 96 ? 28 : p + 22))
    }, 4200)
    return () => clearInterval(timer)
  }, [inView, playing, reduced, exporting])

  function runExportPreview() {
    setExporting(true)
    setExportProgress(8)
    let step = 8
    const id = window.setInterval(() => {
      step += 16
      if (step >= 100) {
        setExportProgress(100)
        window.clearInterval(id)
        window.setTimeout(() => setExporting(false), 1200)
      } else {
        setExportProgress(step)
      }
    }, 180)
  }

  const recordScene =
    recordMode === 'screen' ? WORKFLOW_SCENES.recordScreen : WORKFLOW_SCENES.recordClip
  const editProgress = scrubTime / 48
  const keyframedPos = scrubTime < 22 ? { x: 92, y: 78 } : { x: 8, y: 78 }
  const currentExport = EXPORT_RATIOS[exportIdx] ?? EXPORT_RATIOS[0]

  return (
    <section id="features" ref={sectionRef} className="relative bg-paper py-16 sm:py-22">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-10 xl:px-12">
        {/* Compact workflow intro */}
        <header className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-6 sm:mb-16">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-graphite">
              Three connected stages
            </p>
            <h2 className="mt-2.5 text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[0.98] tracking-[-0.06em] text-ink">
              Record. Fine-tune. Share.
            </h2>
          </div>

          {/* Connected step breadcrumb */}
          <div
            aria-hidden="true"
            className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-graphite"
          >
            <span className="text-signal">01</span>
            <span>Record</span>
            <span className="h-px w-5 bg-ink/20" />
            <span className="text-signal">02</span>
            <span>Edit</span>
            <span className="h-px w-5 bg-ink/20" />
            <span className="text-signal">03</span>
            <span>Export</span>
          </div>
        </header>

        {/* Connected vertical alternating flow — ZERO giant sticky empty gaps */}
        <div className="relative space-y-16 sm:space-y-22">
          {/* Quiet hairline connector running behind stages on desktop */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-24 left-1/2 top-24 hidden w-px -translate-x-1/2 border-l border-dashed border-ink/15 lg:block"
          />

          {/* STAGE 01: RECORD — Copy Left / Portrait iPhone Right */}
          <article
            id="how-it-works"
            ref={stage1Reveal.ref}
            data-reveal={stage1Reveal.revealState}
            className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper-warm px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                <span className="text-signal">01</span>
                <span>Record together</span>
              </div>
              <h3 className="mt-4 text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.03] tracking-[-0.05em] text-ink">
                Screen and front camera, captured in one tap.
              </h3>
              <p className="mt-3.5 max-w-md text-base leading-relaxed text-graphite">
                Start with a live mobile screen or pull in a saved clip. Your voice and reaction stay locked in sync from frame one.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {(
                  [
                    ['screen', 'Live screen', 'screen'],
                    ['import', 'Imported clip', 'import'],
                  ] as const
                ).map(([id, label, icon]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={recordMode === id}
                    onClick={() => setRecordMode(id)}
                    className={`press-tactile inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold ${
                      recordMode === id
                        ? 'bg-ink text-paper'
                        : 'border border-ink/18 bg-paper text-graphite hover:text-ink'
                    }`}
                  >
                    <Icon name={icon} size={15} />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="w-full max-w-[260px]">
                <PhoneFrame os="ios" orientation="portrait">
                  <MobileCanvas
                    scene={recordScene}
                    layout={recordMode === 'screen' ? 'floating' : 'split'}
                    orientation="portrait"
                    playing={playing}
                    active={inView}
                    time={time}
                    showControls
                    onTogglePlay={onTogglePlay}
                    crossfadeKey={recordScene.id}
                  />
                </PhoneFrame>
              </div>
              {/* Compact live mic chip hugging phone edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 right-4 hidden items-center gap-2.5 rounded-2xl border border-ink/12 bg-paper px-3.5 py-2 shadow-lg sm:flex"
              >
                <span className="size-2 rounded-full bg-signal motion-safe:animate-[signal-pulse_1.4s_ease-in-out_infinite]" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                  Mic live
                </span>
                <div className="w-14">
                  <Waveform bars={12} seed={3} active={playing && inView} height={14} tone="signal" />
                </div>
              </div>
            </div>
          </article>

          {/* STAGE 02: EDIT — Authentic Mobile Bottom-Sheet Editor iPhone Left / Copy Right */}
          <article
            ref={stage2Reveal.ref}
            data-reveal={stage2Reveal.revealState}
            className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14"
          >
            <div className="order-2 flex justify-center lg:order-1">
              <div className="w-full max-w-[268px]">
                <PhoneFrame os="ios" orientation="portrait">
                  <div className="flex h-full flex-col bg-[#141414] text-paper">
                    {/* Top live mobile preview area */}
                    <div className="relative min-h-0 flex-1 overflow-hidden bg-ink pt-7">
                      <MobileCanvas
                        scene={WORKFLOW_SCENES.editScene}
                        layout="floating"
                        orientation="portrait"
                        position={keyframedPos}
                        faceSize="s"
                        playing={false}
                        active={inView}
                        showRecPill={false}
                        mediaOffset={editProgress}
                      />
                      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-ink/80 px-2.5 py-0.5 font-mono text-[10px] tabular-nums text-paper backdrop-blur-sm">
                        {formatTimecode(scrubTime, true)} / 00:48.0
                      </span>
                    </div>

                    {/* Authentic mobile bottom-sheet track editor */}
                    <div className="space-y-2.5 rounded-t-[20px] border-t border-white/12 bg-[#1c1c1a] px-3 pb-5 pt-2.5">
                      <span aria-hidden="true" className="mx-auto block h-1 w-9 rounded-full bg-white/20" />

                      {/* Compact dual filmstrip & audio tracks */}
                      <div className="relative space-y-1.5">
                        <div className="flex h-6 overflow-hidden rounded-[5px] border border-white/15">
                          {Array.from({ length: 6 }, (_, i) => (
                            <img
                              key={i}
                              src={WORKFLOW_SCENES.editScene.sourceSrc}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              className="min-w-0 flex-1 object-cover border-r border-ink/70 last:border-r-0"
                            />
                          ))}
                        </div>
                        <div className="flex h-6 items-center overflow-hidden rounded-[5px] border border-signal/40 bg-[#251f1d] px-1.5">
                          <Waveform
                            bars={28}
                            seed={5}
                            active={playing && inView}
                            progress={editProgress}
                            gain={voiceVol / 100}
                            height={16}
                            tone="signal"
                          />
                        </div>
                        {/* Playhead indicator */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-0.5 bottom-0 w-[2px] bg-signal"
                          style={{ left: `${editProgress * 100}%` }}
                        />
                      </div>

                      {/* Thumb playhead scrubber */}
                      <input
                        aria-label="Scrub mobile edit preview"
                        type="range"
                        min={0}
                        max={48}
                        step={0.5}
                        value={scrubTime}
                        onChange={e => setScrubTime(+e.target.value)}
                        className="studio-range !h-6"
                      />

                      {/* Simple mobile Voice / Clip balance */}
                      <div className="grid grid-cols-2 gap-2">
                        <label className="block rounded-lg bg-ink-surface px-2 py-1.5">
                          <div className="flex justify-between font-mono text-[9px] text-signal-soft">
                            <span>VOICE</span>
                            <span className="tabular-nums">{voiceVol}%</span>
                          </div>
                          <input
                            aria-label="Voice volume"
                            type="range"
                            min={0}
                            max={100}
                            value={voiceVol}
                            onChange={e => setVoiceVol(+e.target.value)}
                            className="studio-range !h-5"
                          />
                        </label>
                        <label className="block rounded-lg bg-ink-surface px-2 py-1.5">
                          <div className="flex justify-between font-mono text-[9px] text-ink-muted">
                            <span>CLIP</span>
                            <span className="tabular-nums">{clipVol}%</span>
                          </div>
                          <input
                            aria-label="Clip audio volume"
                            type="range"
                            min={0}
                            max={100}
                            value={clipVol}
                            onChange={e => setClipVol(+e.target.value)}
                            className="studio-range !h-5"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </PhoneFrame>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper-warm px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                <span className="text-signal">02</span>
                <span>Edit independently</span>
              </div>
              <h3 className="mt-4 text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.03] tracking-[-0.05em] text-ink">
                Tweak your facecam and sound right with your thumb.
              </h3>
              <p className="mt-3.5 max-w-md text-base leading-relaxed text-graphite">
                Screen, facecam and audio stay separate after recording. Slide the playhead to watch the facecam swap corners cleanly, and balance voice against clip sound in seconds.
              </p>
              <p className="mt-3 font-mono text-xs text-graphite-soft">
                Try dragging the scrubber inside the phone above {scrubTime >= 22 ? '(moved left)' : '(anchor right)'}.
              </p>
            </div>
          </article>

          {/* STAGE 03: EXPORT — Copy Left / Mobile Share & Export Sheet Right */}
          <article
            ref={stage3Reveal.ref}
            data-reveal={stage3Reveal.revealState}
            className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper-warm px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                <span className="text-signal">03</span>
                <span>Export everywhere</span>
              </div>
              <h3 className="mt-4 text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.03] tracking-[-0.05em] text-ink">
                One take, sized for every feed you post to.
              </h3>
              <p className="mt-3.5 max-w-md text-base leading-relaxed text-graphite">
                Reframe vertical for Reels and Shorts, square for feeds or widescreen for YouTube—without recording twice.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {EXPORT_RATIOS.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    aria-pressed={exportIdx === i}
                    onClick={() => setExportIdx(i)}
                    className={`press-tactile inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-mono text-xs font-semibold ${
                      exportIdx === i
                        ? 'bg-ink text-paper'
                        : 'border border-ink/18 bg-paper text-graphite hover:text-ink'
                    }`}
                  >
                    <Icon
                      name={r.id === '9:16' ? 'portrait' : r.id === '1:1' ? 'square' : 'landscape'}
                      size={14}
                    />
                    <span>{r.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-full max-w-[264px]">
                <PhoneFrame os="android" orientation="portrait">
                  <div className="flex h-full flex-col justify-between bg-[#141414] px-3 pb-5 pt-9 text-paper">
                    <div className="flex items-center justify-between px-1">
                      <span className="text-xs font-bold">Export take</span>
                      <span className="font-mono text-[10px] text-ink-muted">{currentExport.label}</span>
                    </div>

                    {/* Dynamic morphing aspect ratio crop preview inside phone */}
                    <div className="my-3 flex flex-1 items-center justify-center rounded-2xl bg-[#1e1e1c] p-3">
                      <div
                        className="w-full overflow-hidden rounded-xl border border-white/25 bg-ink shadow-xl transition-[max-width,aspect-ratio] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                          maxWidth: currentExport.maxW,
                          aspectRatio: `${currentExport.w} / ${currentExport.h}`,
                        }}
                      >
                        <MobileCanvas
                          scene={WORKFLOW_SCENES.exportScene}
                          layout={currentExport.id === '9:16' ? 'split' : 'floating'}
                          orientation={currentExport.id === '16:9' ? 'landscape' : 'portrait'}
                          faceSize="s"
                          playing={playing}
                          active={inView}
                          showRecPill={false}
                          crossfadeKey={`exp-${currentExport.id}`}
                        />
                      </div>
                    </div>

                    {/* Mobile export sheet footer with animated progress */}
                    <div className="space-y-2.5 rounded-2xl border border-white/10 bg-[#1d1d1b] p-3">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-paper">{currentExport.target}</span>
                        <span className="font-mono tabular-nums text-signal-soft">
                          {exportProgress}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/12">
                        <div
                          className="h-full rounded-full bg-signal transition-[width] duration-300 ease-out"
                          style={{ width: `${exportProgress}%` }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={runExportPreview}
                        disabled={exporting}
                        className="press-tactile flex min-h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-signal text-xs font-bold text-ink hover:bg-signal-hover disabled:opacity-75"
                      >
                        <Icon name={exportProgress === 100 ? 'check' : 'export'} size={13} />
                        <span>
                          {exporting
                            ? 'Rendering preview…'
                            : exportProgress === 100
                              ? 'Preview complete'
                              : 'Preview export'}
                        </span>
                      </button>
                    </div>
                  </div>
                </PhoneFrame>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
