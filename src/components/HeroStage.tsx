import { useEffect, useState } from 'react'
import { Icon } from './Icons'
import { formatTimecode } from './MotionPrimitives'
import {
  ASPECT_PRESETS,
  FACECAM_CORNERS,
  StudioCanvas,
  type Point,
  type StudioSceneMedia,
} from './StudioCanvas'
import { Waveform } from './Waveform'

export interface HeroScene extends StudioSceneMedia {
  shortLabel: string
  category: string
  summary: string
  /** Optional portrait orientation inside Hero showcase device */
  orientation?: 'landscape' | 'portrait'
}

export function HeroStage({
  scenes,
  playing,
  onTogglePlay,
  time,
}: {
  scenes: HeroScene[]
  playing: boolean
  onTogglePlay: () => void
  time: number
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [manualOverride, setManualOverride] = useState(false)
  const [facePosition, setFacePosition] = useState<Point>(FACECAM_CORNERS[0].point)
  const [tilt, setTilt] = useState({ rx: 1.5, ry: -3.5 })

  const activeScene = scenes[activeIndex] ?? scenes[0]
  const isVertical = activeScene.orientation === 'portrait'

  // Auto-cycle hero footage smoothly while playing (unless user prefers reduced motion)
  useEffect(() => {
    if (!playing || manualOverride) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setActiveIndex(prev => (prev + 1) % scenes.length)
    }, 4600)
    return () => clearInterval(timer)
  }, [playing, manualOverride, scenes.length])

  // Subtle settling depth tilt on desktop pointer over the device stage only (zero global cursor hijack)
  function handleStageMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: 1.5 - ny * 4.5, ry: -3.5 + nx * 6 })
  }

  function handleStageLeave() {
    setTilt({ rx: 1.5, ry: -3.5 })
  }

  function selectScene(index: number) {
    setActiveIndex(index)
    setManualOverride(true)
    window.setTimeout(() => setManualOverride(false), 9000)
  }

  // Keep facecam anchored cleanly when switching between horizontal & vertical scenes
  const canvasRatio = isVertical ? ASPECT_PRESETS[1] : ASPECT_PRESETS[0]

  return (
    <figure className="relative min-w-0">
      {/* Subtle engineering registration ticks behind hardware */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -inset-y-6 hidden rounded-2xl border border-ink/10 dot-matrix-light opacity-55 sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-2 hidden font-mono text-[10px] tracking-[0.18em] text-graphite-soft sm:block"
      >
        CH-0{activeIndex + 1} / {isVertical ? '9:16' : '16:9'}
      </div>

      {/* Tactile hardware composition stage */}
      <div
        onPointerMove={handleStageMove}
        onPointerLeave={handleStageLeave}
        className="relative flex min-h-[300px] items-center justify-center py-2 sm:min-h-[420px] lg:min-h-[465px]"
      >
        <div
          className="relative w-full transition-[transform,max-width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:animate-[hero-settle_900ms_cubic-bezier(0.22,1,0.36,1)]"
          style={{
            maxWidth: isVertical ? '310px' : '100%',
            transform: `perspective(1400px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotateZ(${
              isVertical ? '0.6deg' : '-1.4deg'
            })`,
          }}
        >
          {/* Ambient studio ground shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 left-[6%] right-[6%] h-8 rounded-full bg-ink/20 blur-2xl"
          />

          {/* Machined carbon smartphone bezel */}
          <div
            className={`relative border border-[#4a4844] bg-ink shadow-[0_24px_60px_-20px_rgba(20,20,20,0.48),inset_0_1px_0_rgba(255,255,255,0.16)] transition-[border-radius,padding] duration-500 ${
              isVertical
                ? 'rounded-[36px] px-[9px] pb-[10px] pt-[30px] sm:rounded-[42px] sm:px-[11px] sm:pb-[12px] sm:pt-[34px]'
                : 'rounded-[28px] p-[8px] sm:rounded-[38px] sm:py-[11px] sm:pl-[28px] sm:pr-[11px]'
            }`}
          >
            {/* Dynamic Island / camera notch indicator positioned cleanly in bezel margin */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute z-30 rounded-full bg-black/95 ring-1 ring-white/10 transition-all duration-500 ${
                isVertical
                  ? 'left-1/2 top-[11px] h-[14px] w-[58px] -translate-x-1/2'
                  : 'left-[8px] top-1/2 hidden h-[64px] w-[13px] -translate-y-1/2 sm:block'
              }`}
            >
              <span
                className={`absolute rounded-full bg-[#243b4d] ${
                  isVertical
                    ? 'right-2 top-1/2 size-1.5 -translate-y-1/2'
                    : 'bottom-2.5 left-1/2 size-1.5 -translate-x-1/2'
                }`}
              />
            </div>

            {/* Live screen viewport */}
            <div
              className={`relative overflow-hidden bg-[#1a1a18] ${
                isVertical ? 'rounded-[24px] sm:rounded-[28px]' : 'rounded-[20px] sm:rounded-[26px]'
              }`}
            >
              <StudioCanvas
                scene={activeScene}
                layout={isVertical ? 'split' : 'floating'}
                ratio={canvasRatio}
                faceSize={27}
                position={facePosition}
                onMove={!isVertical ? setFacePosition : undefined}
                playing={playing}
                time={time}
                eager
                showHud={!isVertical}
                crossfadeKey={activeScene.id}
              />

              {/* Subtle hardware glass sheen */}
              <div aria-hidden="true" className="glass-sheen pointer-events-none absolute inset-0 z-20" />
            </div>

            {/* Hardware live audio pill anchored cleanly at bottom frame edge */}
            <div className="mt-2.5 flex items-center justify-between gap-3 px-2 pb-0.5 text-paper">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className={`size-2 shrink-0 rounded-full ${
                    playing
                      ? 'bg-signal motion-safe:animate-[signal-pulse_1.45s_ease-in-out_infinite]'
                      : 'bg-ink-subtle'
                  }`}
                />
                <span className="truncate font-mono text-[11px] font-medium text-paper/95">
                  {activeScene.tag}
                </span>
              </div>
              <div className="hidden w-24 shrink-0 sm:block">
                <Waveform bars={18} seed={activeIndex + 2} active={playing} height={16} tone="signal" />
              </div>
              <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-muted">
                {formatTimecode(time, true)}
              </span>
            </div>
          </div>

          {/* Floating telemetry chip outside bezel for depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 right-3 hidden items-center gap-2 rounded-md border border-ink/15 bg-paper px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink shadow-md sm:flex"
          >
            <Icon name={isVertical ? 'portrait' : 'landscape'} size={13} className="text-signal" />
            <span>{activeScene.badge}</span>
          </div>
        </div>
      </div>

      {/* Interactive scene switcher caption rail */}
      <figcaption className="relative mt-6 border-t border-ink/15 pt-4 sm:mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Preview recording scenario"
            className="flex flex-wrap items-center gap-1.5"
          >
            {scenes.map((scene, i) => {
              const isSelected = i === activeIndex
              return (
                <button
                  key={scene.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => selectScene(i)}
                  className={`press-tactile relative inline-flex min-h-10 items-center gap-2 rounded-md px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.11em] ${
                    isSelected
                      ? 'bg-ink text-paper shadow-sm'
                      : 'border border-ink/15 bg-paper text-graphite hover:border-ink/40 hover:text-ink'
                  }`}
                >
                  <span
                    className={`size-1.5 rounded-full transition-colors ${
                      isSelected ? 'bg-signal' : 'bg-ink/25'
                    }`}
                  />
                  <span>{scene.shortLabel}</span>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={playing ? 'Pause studio demo' : 'Play studio demo'}
            className="press-tactile inline-flex min-h-10 items-center gap-2 rounded-md border border-ink/20 bg-paper px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink hover:bg-ink hover:text-paper"
          >
            <Icon name={playing ? 'pause' : 'play'} size={13} />
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
        </div>
        <p className="mt-2.5 text-sm text-graphite">
          <span className="font-semibold text-ink">{activeScene.category}</span> — {activeScene.summary}
          {!isVertical && (
            <span className="ml-1.5 font-mono text-[11px] text-graphite-soft">
              · Drag facecam to reposition
            </span>
          )}
        </p>
      </figcaption>
    </figure>
  )
}
