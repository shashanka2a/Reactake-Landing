import { useState } from 'react'
import { Icon } from './Icons'
import {
  ASPECT_PRESETS,
  FACECAM_CORNERS,
  StudioCanvas,
  type AspectPreset,
  type StudioSceneMedia,
} from './StudioCanvas'

export function ExportReframer({
  scenes,
  playing,
  time,
}: {
  scenes: StudioSceneMedia[]
  playing: boolean
  time: number
}) {
  const [ratio, setRatio] = useState<AspectPreset>(ASPECT_PRESETS[1]) // Start on 9:16 to highlight reframing immediately
  const [sceneIdx, setSceneIdx] = useState(0)
  const [showSafeZones, setShowSafeZones] = useState(false)

  const scene = scenes[sceneIdx] ?? scenes[0]

  // Adapt composition automatically per ratio so both subject and reaction stay framed cleanly
  const adaptiveLayout = ratio.id === '9:16' ? 'split' : 'floating'
  const adaptiveSize = ratio.id === '1:1' ? 30 : 27
  const frameMaxWidth =
    ratio.id === '9:16' ? '265px' : ratio.id === '1:1' ? '390px' : '100%'

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/15 bg-ink text-paper shadow-[0_24px_60px_-28px_rgba(20,20,20,0.45)]">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-ink-elevated px-4 py-3">
        <div className="flex items-center gap-2.5">
          <Icon name="export" size={16} className="text-signal" />
          <span className="text-sm font-semibold text-paper">Format reframer · Same take</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {scenes.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={idx === sceneIdx}
              onClick={() => setSceneIdx(idx)}
              className={`press-tactile min-h-8 rounded-md px-2.5 font-mono text-[11px] font-medium ${
                idx === sceneIdx
                  ? 'bg-paper text-ink font-semibold'
                  : 'bg-ink-surface text-ink-muted hover:text-paper'
              }`}
            >
              {item.tag.split(' · ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Live dynamic reframing viewport */}
      <div className="relative flex min-h-[370px] items-center justify-center dot-matrix-dark bg-[#181816] p-5 sm:min-h-[455px] sm:p-7">
        {/* Outer subtle crop guide ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-3 font-mono text-[10px] tracking-[0.14em] text-ink-subtle"
        >
          {ratio.label} · {adaptiveLayout.toUpperCase()}
        </div>

        <div
          className="w-full overflow-hidden rounded-xl border border-white/20 bg-ink shadow-[0_22px_50px_-18px_rgba(0,0,0,0.75)] transition-[max-width,aspect-ratio,border-radius] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            maxWidth: frameMaxWidth,
            aspectRatio: `${ratio.width} / ${ratio.height}`,
          }}
        >
          <StudioCanvas
            scene={scene}
            layout={adaptiveLayout}
            ratio={ratio}
            faceSize={adaptiveSize}
            position={FACECAM_CORNERS[0].point}
            playing={playing}
            time={time}
            showSafeZones={showSafeZones}
            crossfadeKey={`${scene.id}-${ratio.id}`}
          />
        </div>
      </div>

      {/* Aspect ratio switcher & safe-zone toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-ink-elevated px-4 py-3.5">
        <div
          role="group"
          aria-label="Export aspect ratio"
          className="flex flex-wrap items-center gap-1.5"
        >
          {ASPECT_PRESETS.map(preset => {
            const active = preset.id === ratio.id
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => setRatio(preset)}
                className={`press-tactile inline-flex min-h-10 items-center gap-2 rounded-md px-3 font-mono text-xs font-semibold ${
                  active
                    ? 'bg-signal text-ink shadow-sm'
                    : 'border border-white/15 bg-ink-surface text-paper/90 hover:border-white/35'
                }`}
              >
                <Icon
                  name={preset.id === '9:16' ? 'portrait' : preset.id === '1:1' ? 'square' : 'landscape'}
                  size={14}
                />
                <span>{preset.label}</span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          aria-pressed={showSafeZones}
          onClick={() => setShowSafeZones(s => !s)}
          className={`press-tactile inline-flex min-h-10 items-center gap-1.5 rounded-md border px-3 font-mono text-[11px] font-medium ${
            showSafeZones
              ? 'border-signal/65 bg-signal/15 text-signal-soft'
              : 'border-white/15 bg-ink-surface text-ink-muted hover:text-paper'
          }`}
        >
          <Icon name="grid" size={14} />
          <span>Safe zones</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 bg-ink px-4 py-2.5 text-xs text-ink-muted">
        <span>
          Target: <strong className="font-semibold text-paper">{ratio.platform}</strong>
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-ink-subtle">
          Auto-reframed · Export specs listed with app
        </span>
      </div>
    </div>
  )
}
