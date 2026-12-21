import { useState } from 'react'
import { type PlaygroundMobilePreset } from '../data/studio'
import { Icon } from './Icons'
import {
  MOBILE_CORNERS,
  MobileCanvas,
  type FaceShape,
  type MobileLayout,
  type Point,
} from './MobileCanvas'
import { useInView, useReveal } from './MotionPrimitives'
import { PhoneFrame, type DeviceOS, type DeviceOrientation } from './PhoneFrame'

export function MobilePlayground({
  presets,
  playing,
  onTogglePlay,
  time,
}: {
  presets: PlaygroundMobilePreset[]
  playing: boolean
  onTogglePlay: () => void
  time: number
}) {
  const [presetIdx, setPresetIdx] = useState(0)
  const [os, setOs] = useState<DeviceOS>('ios')
  const [orientation, setOrientation] = useState<DeviceOrientation>('portrait')
  const [layout, setLayout] = useState<MobileLayout>('floating')
  const [faceSize, setFaceSize] = useState<'s' | 'm' | 'l'>('m')
  const [faceShape, setFaceShape] = useState<FaceShape>('rounded')
  const [position, setPosition] = useState<Point>(MOBILE_CORNERS[3].point)
  const [mirrorFace, setMirrorFace] = useState(false)

  const { ref: sectionRef, inView } = useInView<HTMLElement>(0.1)
  const { ref: revealRef, revealState } = useReveal(0.1)

  const preset = presets[presetIdx] ?? presets[0]
  const isLandscape = orientation === 'landscape'

  function selectPreset(i: number) {
    setPresetIdx(i)
    const next = presets[i]
    if (!next) return
    setOrientation(next.defaultOrientation)
    setLayout(next.defaultLayout)
    setPosition(next.defaultCorner)
  }

  return (
    <section
      id="playground"
      ref={sectionRef}
      className="bg-ink py-16 text-paper sm:py-22"
    >
      <div
        ref={revealRef}
        data-reveal={revealState}
        className="mx-auto w-full max-w-[1360px] px-5 sm:px-10 xl:px-14"
      >
        {/* Concise centered header */}
        <header className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal-soft">
            Interactive phone preview
          </p>
          <h2 className="mt-3 text-[clamp(2.25rem,4.8vw,4.1rem)] font-bold leading-[0.98] tracking-[-0.06em] text-paper">
            Try it in your hand.
          </h2>
          <p className="mx-auto mt-3.5 max-w-lg text-[15px] leading-relaxed text-ink-muted sm:text-base">
            Switch clips, rotate the phone, toggle split-screen or drag your facecam right inside the screen.
          </p>
        </header>

        {/* Open studio composition: minimal external controls framing the centered phone */}
        <div className="grid items-center gap-8 lg:grid-cols-[240px_minmax(0,1fr)_240px] lg:gap-6">
          {/* Left minimal external control column (desktop) */}
          <div className="order-2 flex flex-col gap-5 lg:order-1">
            <div>
              <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-subtle">
                Scenario
              </p>
              <div
                role="tablist"
                aria-label="Choose mobile scenario"
                className="flex flex-wrap gap-1.5 lg:flex-col"
              >
                {presets.map((item, idx) => {
                  const active = idx === presetIdx
                  return (
                    <button
                      key={item.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => selectPreset(idx)}
                      className={`press-tactile flex min-h-11 items-center justify-between rounded-xl px-3.5 text-left text-sm font-semibold ${
                        active
                          ? 'bg-signal text-ink shadow-md'
                          : 'border border-white/12 bg-ink-elevated text-paper/85 hover:border-white/30'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`hidden font-mono text-[10px] uppercase lg:inline ${
                          active ? 'text-ink/80' : 'text-ink-subtle'
                        }`}
                      >
                        {item.defaultOrientation === 'landscape' ? 'Land' : 'Port'}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-subtle">
                Device
              </p>
              <div role="group" aria-label="Phone model" className="grid grid-cols-2 gap-1.5">
                {(['ios', 'android'] as const).map(device => (
                  <button
                    key={device}
                    type="button"
                    aria-pressed={os === device}
                    onClick={() => setOs(device)}
                    className={`press-tactile min-h-11 rounded-xl border text-xs font-semibold ${
                      os === device
                        ? 'border-paper bg-paper text-ink'
                        : 'border-white/12 bg-ink-elevated text-ink-muted hover:text-paper'
                    }`}
                  >
                    {device === 'ios' ? 'iPhone' : 'Android'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Center realistic phone preview — morphs smoothly between portrait & landscape */}
          <div className="order-1 flex min-h-[450px] flex-col items-center justify-center rounded-[32px] border border-white/8 dot-matrix-dark bg-[#181816] px-4 py-8 sm:min-h-[560px] lg:order-2">
            <div
              className="w-full transition-[max-width,transform] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ maxWidth: isLandscape ? '540px' : '256px' }}
            >
              <PhoneFrame os={os} orientation={orientation}>
                <MobileCanvas
                  scene={preset}
                  layout={layout}
                  orientation={orientation}
                  faceSize={faceSize}
                  faceShape={faceShape}
                  position={position}
                  onMove={layout === 'floating' ? setPosition : undefined}
                  onFlipLayout={() => setLayout(l => (l === 'floating' ? 'split' : 'floating'))}
                  playing={playing}
                  active={inView}
                  time={time}
                  showControls
                  onTogglePlay={onTogglePlay}
                  mirrorFace={mirrorFace}
                  crossfadeKey={preset.id}
                />
              </PhoneFrame>
            </div>

            <p className="mt-5 text-center font-mono text-[11px] text-ink-muted">
              {layout === 'floating'
                ? 'Drag facecam bubble inside the phone · Browser simulation only'
                : 'Split-screen balanced view · Tap bottom icon inside phone to flip'}
            </p>
          </div>

          {/* Right minimal external framing controls */}
          <div className="order-3 flex flex-col gap-5">
            <div>
              <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-subtle">
                Layout
              </p>
              <div role="group" aria-label="Reaction layout" className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    ['floating', 'Floating', 'floating'],
                    ['split', 'Split', 'split'],
                  ] as const
                ).map(([id, label, icon]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={layout === id}
                    onClick={() => setLayout(id)}
                    className={`press-tactile inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold ${
                      layout === id
                        ? 'border-signal bg-signal text-ink'
                        : 'border-white/12 bg-ink-elevated text-paper/85 hover:border-white/30'
                    }`}
                  >
                    <Icon name={icon} size={14} />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-subtle">
                Orientation
              </p>
              <div role="group" aria-label="Phone orientation" className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    ['portrait', 'Portrait', 'portrait'],
                    ['landscape', 'Landscape', 'landscape'],
                  ] as const
                ).map(([id, label, icon]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={orientation === id}
                    onClick={() => setOrientation(id)}
                    className={`press-tactile inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold ${
                      orientation === id
                        ? 'border-paper bg-paper text-ink'
                        : 'border-white/12 bg-ink-elevated text-ink-muted hover:text-paper'
                    }`}
                  >
                    <Icon name={icon} size={14} />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <fieldset
              disabled={layout === 'split'}
              className="space-y-3 border-t border-white/10 pt-4 disabled:opacity-40"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                  Cam size
                </span>
                <div className="flex gap-1">
                  {(['s', 'm', 'l'] as const).map(sz => (
                    <button
                      key={sz}
                      type="button"
                      aria-pressed={faceSize === sz}
                      onClick={() => setFaceSize(sz)}
                      className={`press-tactile size-9 rounded-lg border font-mono text-xs font-semibold uppercase ${
                        faceSize === sz
                          ? 'border-signal bg-signal text-ink'
                          : 'border-white/15 bg-ink-elevated text-ink-muted hover:text-paper'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {(['rounded', 'circle'] as const).map(shape => (
                  <button
                    key={shape}
                    type="button"
                    aria-pressed={faceShape === shape}
                    onClick={() => setFaceShape(shape)}
                    className={`press-tactile inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border text-xs font-medium capitalize ${
                      faceShape === shape
                        ? 'border-paper bg-paper text-ink font-semibold'
                        : 'border-white/12 bg-ink-elevated text-ink-muted hover:text-paper'
                    }`}
                  >
                    <Icon name={shape} size={12} />
                    <span>{shape}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="flex items-center gap-1.5 pt-1">
              <button
                type="button"
                aria-pressed={mirrorFace}
                onClick={() => setMirrorFace(m => !m)}
                className="press-tactile inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-ink-elevated px-3 text-xs font-semibold text-ink-muted hover:text-paper"
              >
                <Icon name="rotate" size={14} />
                <span>Mirror</span>
              </button>
              <button
                type="button"
                onClick={onTogglePlay}
                className="press-tactile inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-ink-elevated px-4 text-xs font-semibold text-paper hover:border-signal hover:text-signal"
              >
                <Icon name={playing ? 'pause' : 'play'} size={13} />
                <span>{playing ? 'Pause' : 'Play'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
