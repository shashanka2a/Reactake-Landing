import { useState } from 'react'
import { type UseCaseEntry } from '../data/studio'
import { Icon } from './Icons'
import { useReveal } from './MotionPrimitives'
import { Waveform } from './Waveform'

/** Crisp live app-diagram UI representing an Educator's interactive lesson screen capture */
function EducatorDiagramCapture({ playing }: { playing: boolean }) {
  const [activeNode, setActiveNode] = useState(1)
  const nodes = [
    { id: 0, label: '01 · Hook', x: '6%', y: '18%', w: '24%' },
    { id: 1, label: '02 · Visual Demo', x: '38%', y: '38%', w: '28%' },
    { id: 2, label: '03 · Takeaway', x: '72%', y: '20%', w: '23%' },
  ]
  return (
    <div className="relative h-full w-full overflow-hidden bg-paper dot-matrix-light p-4 text-ink">
      {/* Mini app chrome */}
      <div className="flex items-center justify-between border-b border-ink/12 pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-signal" />
          <span className="size-2 rounded-full bg-ink/20" />
          <span className="size-2 rounded-full bg-ink/20" />
          <span className="ml-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-graphite">
            System Flow · Lesson 04
          </span>
        </div>
        <span className="rounded bg-ink/8 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-graphite">
          LIVE BOARD
        </span>
      </div>

      {/* Connected node graph */}
      <div className="relative mt-3 h-[calc(100%-56px)] min-h-[175px]">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 200"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M 120 62 C 136 62, 136 102, 152 102"
            fill="none"
            stroke="#141414"
            strokeWidth="2"
            strokeDasharray={playing ? '6 5' : undefined}
          />
          <path
            d="M 264 102 C 276 102, 276 66, 288 66"
            fill="none"
            stroke={activeNode === 2 ? '#ff5233' : '#141414'}
            strokeWidth="2"
          />
          <path
            d="M 208 130 L 208 164"
            fill="none"
            stroke="rgba(20,20,20,0.28)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>

        {nodes.map(node => {
          const isCurrent = node.id === activeNode
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveNode(node.id)}
              className={`press-tactile absolute rounded-lg border p-2.5 text-left shadow-sm transition-all ${
                isCurrent
                  ? 'border-signal bg-ink text-paper shadow-md'
                  : 'border-ink/18 bg-white text-ink hover:border-ink/45'
              }`}
              style={{ left: node.x, top: node.y, width: node.w }}
            >
              <span
                className={`block font-mono text-[9px] font-semibold uppercase tracking-wider ${
                  isCurrent ? 'text-signal' : 'text-graphite-soft'
                }`}
              >
                {isCurrent ? 'Active' : 'Step'}
              </span>
              <span className="mt-0.5 block text-[11px] font-bold leading-tight sm:text-xs">
                {node.label}
              </span>
            </button>
          )
        })}

        {/* Annotation callout box */}
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-ink/15 bg-white/95 px-3 py-1 font-mono text-[10px] text-ink shadow-sm">
          <span className="size-1.5 rounded-full bg-signal" />
          <span className="whitespace-nowrap">Tap a node to demo walkthrough focus</span>
        </div>
      </div>
    </div>
  )
}

/** Crisp live mobile hardware-companion UI representing a Product Reviewer's phone capture */
function HardwareAppCapture({ playing }: { playing: boolean }) {
  const [drive, setDrive] = useState(64)
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#1b1b19] p-3 text-paper">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <span className="grid size-5 place-items-center rounded bg-signal font-mono text-[9px] font-bold text-ink">
            R1
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-paper/90">
            Field Synth App
          </span>
        </div>
        <span className="font-mono text-[10px] tabular-nums text-signal-soft">48kHz / 24b</span>
      </div>

      {/* Live waveform monitor */}
      <div className="rounded-xl border border-white/10 bg-ink p-2.5">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
          <span>Output bus</span>
          <span className="tabular-nums text-paper">{drive}% Drive</span>
        </div>
        <Waveform bars={32} seed={11} active={playing} gain={drive / 75} height={28} tone="signal" />
      </div>

      {/* Tactile rotary dial indicators + slider */}
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { label: 'GAIN', value: `${Math.round(drive * 0.4)}dB` },
          { label: 'TONE', value: 'WARM' },
          { label: 'COMP', value: '3:1' },
        ].map((knob, i) => (
          <div
            key={knob.label}
            className="flex flex-col items-center rounded-lg border border-white/10 bg-ink-surface py-1.5"
          >
            <div className="relative grid size-8 place-items-center rounded-full border border-white/25 bg-ink">
              <span
                className="absolute top-1.5 h-2 w-0.5 origin-bottom rounded-full bg-signal"
                style={{
                  transform: `rotate(${i === 0 ? -110 + drive * 2.2 : i === 1 ? 24 : -30}deg)`,
                }}
              />
            </div>
            <span className="mt-1 font-mono text-[9px] tracking-[0.12em] text-ink-muted">{knob.label}</span>
            <span className="font-mono text-[10px] font-semibold text-paper">{knob.value}</span>
          </div>
        ))}
      </div>

      <label className="block">
        <span className="sr-only">Adjust drive level in companion app demo</span>
        <input
          type="range"
          min={20}
          max={100}
          value={drive}
          onChange={e => setDrive(+e.target.value)}
          className="studio-range !h-7"
        />
      </label>
    </div>
  )
}

export function UseCasesShowcase({
  cases,
  playing,
}: {
  cases: UseCaseEntry[]
  playing: boolean
}) {
  const [activeIdx, setActiveIdx] = useState(0)
  const { ref, revealState } = useReveal()
  const active = cases[activeIdx] ?? cases[0]
  const isVertical = active.ratioLabel === '9:16'

  return (
    <section id="use-cases" className="bg-paper-warm py-16 sm:py-22" ref={ref}>
      <div className="mx-auto w-full max-w-[1460px] px-5 sm:px-10 xl:px-16" data-reveal={revealState}>
        {/* Editorial header */}
        <header className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 pb-7 sm:mb-12">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-graphite">
              Built for every format
            </p>
            <h2 className="mt-3 text-[clamp(2.5rem,5.2vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.068em] text-ink">
              Make it your take.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-graphite">
            Distinct creators, real recording compositions and workflows tuned to how each channel actually films.
          </p>
        </header>

        {/* Mobile / tablet horizontal selector pills */}
        <div
          role="tablist"
          aria-label="Creator use cases"
          className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1 lg:hidden"
        >
          {cases.map((item, idx) => (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={idx === activeIdx}
              onClick={() => setActiveIdx(idx)}
              className={`press-tactile inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md px-3.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] ${
                idx === activeIdx
                  ? 'bg-ink text-paper'
                  : 'border border-ink/15 bg-paper text-graphite hover:text-ink'
              }`}
            >
              <span className={idx === activeIdx ? 'text-signal' : 'text-graphite-soft'}>
                {item.index}
              </span>
              <span>{item.audience}</span>
            </button>
          ))}
        </div>

        {/* Desktop immersive magazine layout: editorial index rail + large featured stage */}
        <div className="grid gap-8 lg:grid-cols-[0.44fr_0.56fr] lg:items-stretch lg:gap-10 xl:grid-cols-[0.4fr_0.6fr]">
          {/* Left selector rail (desktop) */}
          <div className="hidden flex-col justify-between lg:flex" role="tablist" aria-label="Creator audiences">
            <div className="divide-y divide-ink/15 border-b border-ink/15">
              {cases.map((item, idx) => {
                const selected = idx === activeIdx
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveIdx(idx)}
                    className={`group relative flex w-full items-start gap-4 py-5 text-left transition-colors ${
                      selected ? 'text-ink' : 'text-graphite hover:text-ink'
                    }`}
                  >
                    {/* Animated vermilion edge indicator */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-5 bottom-4 top-4 w-[3px] rounded-full bg-signal transition-all duration-300 ${
                        selected ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
                      }`}
                    />
                    <span
                      className={`mt-1 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        selected ? 'text-signal' : 'text-graphite-soft group-hover:text-ink'
                      }`}
                    >
                      {item.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xl font-bold tracking-[-0.03em] xl:text-2xl">
                          {item.audience}
                        </span>
                        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-graphite-soft">
                          {item.ratioLabel}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-sm leading-relaxed transition-colors ${
                          selected ? 'text-graphite' : 'text-graphite-soft'
                        }`}
                      >
                        {item.compositionLabel} · {item.creatorName}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Active creator narrative summary */}
            <div key={active.id} className="mt-7 motion-safe:animate-[line-rise_380ms_cubic-bezier(0.22,1,0.36,1)]">
              <h3 className="text-2xl font-bold leading-tight tracking-[-0.04em] text-ink">
                {active.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-graphite sm:text-[15px]">
                {active.description}
              </p>
              <ul className="mt-4 grid gap-2">
                {active.highlights.map(point => (
                  <li key={point} className="flex items-center gap-2.5 text-sm font-medium text-ink">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-signal/15 text-signal">
                      <Icon name="check" size={12} strokeWidth={2.4} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right large visual studio composition */}
          <div
            key={`stage-${active.id}`}
            className="flex flex-col overflow-hidden rounded-2xl border border-ink/15 bg-ink text-paper shadow-[0_28px_65px_-28px_rgba(20,20,20,0.5)] motion-safe:animate-[clip-reveal_460ms_cubic-bezier(0.22,1,0.36,1)]"
          >
            {/* Composition meta top bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-ink-elevated px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span className="size-2 rounded-full bg-signal" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-paper">
                  {active.index} · {active.audience}
                </span>
              </div>
              <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-paper/90">
                {active.compositionLabel}
              </span>
            </div>

            {/* Immersive recording canvas tailored to each creator */}
            <div className="relative flex flex-1 items-center justify-center dot-matrix-dark bg-[#181816] p-4 sm:p-6">
              {isVertical ? (
                /* Vertical 9:16 stacked phone composition for Product Reviewers */
                <div className="grid w-full max-w-[330px] overflow-hidden rounded-[28px] border border-white/25 bg-ink p-2 shadow-2xl">
                  <div className="grid aspect-[9/15.4] grid-rows-[1.18fr_0.82fr] gap-1.5 overflow-hidden rounded-[20px]">
                    <div className="min-h-0 overflow-hidden rounded-[12px]">
                      <HardwareAppCapture playing={playing} />
                    </div>
                    <div className="relative min-h-0 overflow-hidden rounded-[12px] bg-[#242422]">
                      <img
                        src={active.faceSrc}
                        alt={active.faceAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-[50%_30%]"
                      />
                      <span className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded bg-ink/80 px-2 py-0.5 font-mono text-[10px] text-paper backdrop-blur-sm">
                        <span className="size-1.5 rounded-full bg-signal" />
                        <span>{active.creatorName}</span>
                      </span>
                    </div>
                  </div>
                </div>
              ) : active.layout === 'split' ? (
                /* Side-by-side split composition for Educators */
                <div className="grid aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/15 bg-ink shadow-2xl sm:grid-cols-[1.45fr_0.85fr]">
                  <div className="min-h-0 overflow-hidden border-b border-ink sm:border-b-0 sm:border-r">
                    <EducatorDiagramCapture playing={playing} />
                  </div>
                  <div className="relative min-h-[160px] overflow-hidden bg-[#242422]">
                    <img
                      src={active.faceSrc}
                      alt={active.faceAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-[50%_26%]"
                    />
                    <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between rounded bg-ink/80 px-2 py-1 font-mono text-[10px] text-paper backdrop-blur-sm">
                      <span>{active.creatorName}</span>
                      <span className="text-signal-soft">MIC LIVE</span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Full-bleed floating PiP composition for Reaction Creators & Gamers */
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/15 bg-ink shadow-2xl">
                  <img
                    src={active.sourceSrc}
                    alt={active.sourceAlt}
                    loading="lazy"
                    className={`h-full w-full object-cover footage-live-a ${!playing ? 'footage-paused' : ''}`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20"
                  />
                  {/* Floating facecam placed intentionally per use case */}
                  <div
                    className={`absolute aspect-square w-[28%] overflow-hidden rounded-xl border-2 border-paper/85 shadow-[0_14px_38px_-10px_rgba(0,0,0,0.8)] sm:w-[27%] ${
                      active.corner === 'bl'
                        ? 'bottom-3.5 left-3.5 sm:bottom-5 sm:left-5'
                        : active.corner === 'tr'
                          ? 'right-3.5 top-3.5 sm:right-5 sm:top-5'
                          : 'bottom-3.5 right-3.5 sm:bottom-5 sm:right-5'
                    }`}
                  >
                    <img
                      src={active.faceSrc}
                      alt={active.faceAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-[50%_28%]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-2 top-2 size-2 rounded-full border border-ink/50 bg-signal motion-safe:animate-[signal-pulse_1.5s_ease-in-out_infinite]"
                    />
                  </div>
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2 rounded bg-ink/80 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-paper backdrop-blur-sm">
                    <span className="size-1.5 rounded-full bg-signal" />
                    <span>{active.id === 'gamers' ? 'Live Gameplay · 60fps' : 'Reaction Take · Dual Audio'}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Creator attribution bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-ink-elevated px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-3">
                <img
                  src={active.faceSrc}
                  alt=""
                  aria-hidden="true"
                  className="size-9 rounded-full border border-white/20 object-cover object-[50%_25%]"
                />
                <div>
                  <p className="text-sm font-semibold text-paper">{active.creatorName}</p>
                  <p className="text-xs text-ink-muted">{active.creatorRole}</p>
                </div>
              </div>
              <div className="w-24 sm:w-28">
                <Waveform bars={22} seed={activeIdx + 5} active={playing} height={18} tone="signal" />
              </div>
            </div>
          </div>

          {/* Mobile narrative copy underneath stage */}
          <div className="lg:hidden">
            <h3 className="text-2xl font-bold leading-tight tracking-[-0.04em] text-ink">
              {active.headline}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-graphite">{active.description}</p>
            <ul className="mt-3.5 grid gap-2">
              {active.highlights.map(point => (
                <li key={point} className="flex items-center gap-2.5 text-sm font-medium text-ink">
                  <Icon name="check" size={14} className="text-signal" strokeWidth={2.4} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
