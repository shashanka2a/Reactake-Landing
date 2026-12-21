import { useEffect, useState } from 'react'
import { type HeroMobileScenario } from '../data/studio'
import { Icon } from './Icons'
import { MobileCanvas } from './MobileCanvas'
import { useParallaxOffset, useReducedMotion } from './MotionPrimitives'
import { PhoneFrame } from './PhoneFrame'
import { Waveform } from './Waveform'

const CYCLE_MS = 6000

export function HeroMobileStage({
  scenarios,
  playing,
  onTogglePlay,
  inView,
  time,
}: {
  scenarios: HeroMobileScenario[]
  playing: boolean
  onTogglePlay: () => void
  inView: boolean
  time: number
}) {
  const [index, setIndex] = useState(0)
  const [userPausedAuto, setUserPausedAuto] = useState(false)
  const reduced = useReducedMotion()
  const { ref: parallaxRef, offset } = useParallaxOffset(18)

  const current = scenarios[index] ?? scenarios[0]
  const isPortrait = current.orientation === 'portrait'
  const autoRunning = playing && inView && !userPausedAuto && !reduced

  // Automatically cycle hero demonstrations every 6 seconds when visible & active
  useEffect(() => {
    if (!autoRunning) return
    const timer = window.setInterval(() => {
      setIndex(prev => (prev + 1) % scenarios.length)
    }, CYCLE_MS)
    return () => clearInterval(timer)
  }, [autoRunning, scenarios.length])

  function selectScenario(i: number) {
    setIndex(i)
  }

  function handlePauseToggle() {
    onTogglePlay()
    setUserPausedAuto(prev => !playing ? false : !prev)
  }

  return (
    <figure ref={parallaxRef} className="relative min-w-0">
      {/* Immersive portrait + landscape multi-phone composition */}
      <div className="relative flex min-h-[450px] items-center justify-center py-3 sm:min-h-[545px] lg:min-h-[575px]">
        {/* Soft editorial dot-matrix backing plate */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 inset-y-8 rounded-[32px] border border-ink/8 dot-matrix-light opacity-60 sm:inset-x-8"
        />

        {/* Secondary depth-layered phone (shows alternate orientation behind primary phone) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:block"
          style={{
            width: current.companion.orientation === 'landscape' ? '330px' : '195px',
            right: current.companion.orientation === 'landscape' ? '0%' : '5%',
            bottom: current.companion.orientation === 'landscape' ? '10%' : '6%',
            transform: `perspective(1200px) translate3d(0, ${offset * -0.9}px, -40px) rotateY(-10deg) rotateZ(${
              current.companion.orientation === 'landscape' ? '4.5deg' : '6deg'
            }) scale(0.9)`,
            opacity: 0.9,
          }}
        >
          <PhoneFrame
            os={current.companion.os}
            orientation={current.companion.orientation}
            showStatusBar={false}
          >
            <MobileCanvas
              scene={current.companion.scene}
              layout={current.companion.layout}
              orientation={current.companion.orientation}
              playing={playing}
              active={inView}
              showRecPill={false}
              faceSize="s"
              crossfadeKey={current.companion.scene.id}
            />
          </PhoneFrame>
        </div>

        {/* Primary interactive hero phone — prioritizes portrait iPhone immediately */}
        <div
          className="relative z-10 w-full transition-[max-width,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:animate-[phone-enter_820ms_cubic-bezier(0.22,1,0.36,1)]"
          style={{
            maxWidth: isPortrait ? '262px' : '500px',
            transform: `perspective(1400px) translate3d(${isPortrait ? '-12%' : '0%'}, ${offset * 0.45}px, 0) rotateY(${
              isPortrait ? '6deg' : '-4deg'
            }) rotateZ(${isPortrait ? '-2deg' : '-1deg'})`,
          }}
        >
          {/* Ambient studio ground shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 left-[10%] right-[10%] h-8 rounded-full bg-ink/22 blur-2xl"
          />

          <PhoneFrame os={current.os} orientation={current.orientation}>
            <MobileCanvas
              scene={current}
              layout={current.layout}
              orientation={current.orientation}
              playing={playing}
              active={inView}
              time={time}
              showControls
              onTogglePlay={onTogglePlay}
              crossfadeKey={`${current.id}-${current.layout}`}
            />
          </PhoneFrame>

          {/* Compact floating audio & device tag chip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border border-ink/12 bg-paper/95 px-3 py-1.5 shadow-lg backdrop-blur-sm sm:left-auto sm:right-[-18px] sm:translate-x-0"
          >
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
              {current.os === 'ios' ? 'iOS' : 'Android'} · {isPortrait ? '9:16' : 'Landscape'}
            </span>
            <span className="h-3 w-px bg-ink/15" />
            <div className="w-12">
              <Waveform bars={10} seed={index + 3} active={playing && inView} height={12} tone="signal" />
            </div>
          </div>
        </div>
      </div>

      {/* Auto-cycle scenario rail with animated progress line + explicit pause */}
      <figcaption className="mt-4 border-t border-ink/12 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div
            role="tablist"
            aria-label="Hero phone demonstrations"
            className="flex flex-wrap items-center gap-1.5"
          >
            {scenarios.map((item, i) => {
              const selected = i === index
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => selectScenario(i)}
                  className={`press-tactile relative inline-flex min-h-10 items-center overflow-hidden rounded-full px-3.5 text-xs font-semibold transition-colors ${
                    selected
                      ? 'bg-ink text-paper'
                      : 'border border-ink/15 bg-paper text-graphite hover:border-ink/40 hover:text-ink'
                  }`}
                >
                  <span>{item.shortLabel}</span>
                  {/* Subtle auto-advance progress hairline along active pill bottom */}
                  {selected && autoRunning && (
                    <span
                      key={`bar-${index}`}
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[2.5px] bg-signal motion-safe:animate-[cycle-progress_6s_linear_forwards]"
                    />
                  )}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={handlePauseToggle}
            aria-label={playing ? 'Pause autoplay demos' : 'Resume autoplay demos'}
            className="press-tactile inline-flex min-h-10 items-center gap-1.5 rounded-full border border-ink/20 bg-paper px-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink hover:bg-ink hover:text-paper"
          >
            <Icon name={playing ? 'pause' : 'play'} size={12} />
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
        </div>

        <p className="mt-2.5 text-[15px] leading-snug text-graphite">
          <strong className="font-semibold text-ink">{current.category}</strong> — {current.caption}
        </p>
      </figcaption>
    </figure>
  )
}
