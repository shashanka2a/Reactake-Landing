import { useState } from 'react'
import { Icon } from './Icons'
import { formatTimecode } from './MotionPrimitives'
import { type StudioSceneMedia } from './StudioCanvas'
import { Waveform } from './Waveform'

export function RecordMonitor({
  gameplayScene,
  importScene,
  playing,
  onTogglePlay,
  time,
}: {
  gameplayScene: StudioSceneMedia
  importScene: StudioSceneMedia
  playing: boolean
  onTogglePlay: () => void
  time: number
}) {
  const [sourceMode, setSourceMode] = useState<'screen' | 'import'>('screen')
  const [recoveryDemo, setRecoveryDemo] = useState<'ready' | 'interrupted' | 'restored'>('ready')

  const scene = sourceMode === 'screen' ? gameplayScene : importScene

  function triggerRecoveryDemo() {
    setRecoveryDemo('interrupted')
    window.setTimeout(() => setRecoveryDemo('restored'), 1350)
    window.setTimeout(() => setRecoveryDemo('ready'), 4200)
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/15 bg-ink text-paper shadow-[0_24px_60px_-28px_rgba(20,20,20,0.45)]">
      {/* Hardware top status strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-ink-elevated px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span
            className={`size-2.5 rounded-full ${
              recoveryDemo === 'interrupted'
                ? 'bg-amber-400 motion-safe:animate-[signal-pulse_0.65s_ease-in-out_infinite]'
                : playing
                  ? 'bg-signal motion-safe:animate-[signal-pulse_1.4s_ease-in-out_infinite]'
                  : 'bg-ink-subtle'
            }`}
          />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-paper">
            {recoveryDemo === 'interrupted'
              ? 'Session paused · Autosaving'
              : recoveryDemo === 'restored'
                ? 'Take restored cleanly'
                : playing
                  ? 'Dual capture · Live'
                  : 'Capture standby'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Capture source mode"
            className="flex rounded-md border border-white/15 bg-ink p-0.5"
          >
            {(
              [
                ['screen', 'Screen', 'screen'],
                ['import', 'Clip', 'import'],
              ] as const
            ).map(([id, label, icon]) => (
              <button
                key={id}
                type="button"
                aria-pressed={sourceMode === id}
                onClick={() => setSourceMode(id)}
                className={`press-tactile inline-flex min-h-8 items-center gap-1.5 rounded px-2.5 font-mono text-[11px] font-medium ${
                  sourceMode === id ? 'bg-signal text-ink font-semibold' : 'text-ink-muted hover:text-paper'
                }`}
              >
                <Icon name={icon} size={13} />
                <span>{label}</span>
              </button>
            ))}
          </div>
          <span className="hidden font-mono text-xs tabular-nums text-paper/90 sm:inline">
            {formatTimecode(time, true)}
          </span>
        </div>
      </div>

      {/* Synchronized dual stream viewport */}
      <div className="relative p-3 sm:p-5">
        <div
          className={`grid gap-2 transition-opacity duration-300 sm:grid-cols-[1.68fr_1fr] sm:gap-3 ${
            recoveryDemo === 'interrupted' ? 'opacity-45' : 'opacity-100'
          }`}
        >
          {/* Stream A: Screen / Imported Gameplay */}
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-ink-surface sm:aspect-[16/11]">
            <img
              key={scene.sourceSrc}
              src={scene.sourceSrc}
              alt={scene.sourceAlt}
              loading="lazy"
              className={`h-full w-full object-cover motion-safe:animate-[footage-crossfade_400ms_ease-out] footage-live-a ${
                !playing ? 'footage-paused' : ''
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25"
            />
            <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded bg-ink/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-paper backdrop-blur-sm">
              <Icon name={sourceMode === 'screen' ? 'gamepad' : 'video'} size={12} className="text-signal" />
              <span>{sourceMode === 'screen' ? 'SRC 01 · Screen' : 'SRC 01 · Imported'}</span>
            </div>
            <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between font-mono text-[10px] text-paper/90">
              <span>{scene.sourceLabel}</span>
              <span className="rounded bg-ink/75 px-1.5 py-0.5 tabular-nums">60 fps</span>
            </div>
          </div>

          {/* Stream B: Live Facecam */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-white/10 bg-ink-surface sm:aspect-auto sm:h-full">
            <img
              key={scene.faceSrc}
              src={scene.faceSrc}
              alt={scene.faceAlt}
              loading="lazy"
              className={`h-full w-full object-cover object-[50%_30%] motion-safe:animate-[footage-crossfade_380ms_ease-out] footage-live-b ${
                !playing ? 'footage-paused' : ''
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20"
            />
            <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded bg-ink/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-paper backdrop-blur-sm">
              <span
                className={`size-1.5 rounded-full bg-signal ${
                  playing ? 'motion-safe:animate-[signal-pulse_1.3s_ease-in-out_infinite]' : ''
                }`}
              />
              <span>CAM 01 · Live</span>
            </div>
            <div className="absolute inset-x-2.5 bottom-2.5">
              <Waveform bars={22} seed={sourceMode === 'screen' ? 3 : 7} active={playing} height={18} tone="signal" />
            </div>
          </div>
        </div>

        {/* Recovery overlay badge when demonstrating interrupted take restore */}
        {recoveryDemo !== 'ready' && (
          <div
            role="status"
            aria-live="polite"
            className="absolute inset-0 flex items-center justify-center bg-ink/55 backdrop-blur-[2px]"
          >
            <div className="flex items-center gap-3 rounded-xl border border-white/20 bg-ink px-4 py-3 shadow-2xl">
              <Icon
                name={recoveryDemo === 'interrupted' ? 'recovery' : 'check'}
                size={18}
                className={recoveryDemo === 'interrupted' ? 'text-amber-400 motion-safe:animate-spin' : 'text-signal'}
              />
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-paper">
                  {recoveryDemo === 'interrupted' ? 'Recovering stream buffers' : 'Take 01 recovered'}
                </p>
                <p className="text-xs text-ink-muted">
                  {recoveryDemo === 'interrupted'
                    ? 'Matching SRC 01 & CAM 01 timestamps…'
                    : 'Both tracks synced at ' + formatTimecode(time, true)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Live dual-channel VU level meters & transport footer */}
      <div className="grid gap-3 border-t border-white/10 bg-ink-elevated px-4 py-3.5 sm:grid-cols-[1fr_1fr_auto] sm:items-center">
        {[
          { label: 'MIC IN', db: '-6 dB', width: '78%', color: 'bg-signal', delay: '0s' },
          { label: 'SYS AUDIO', db: '-12 dB', width: '58%', color: 'bg-paper', delay: '-0.4s' },
        ].map(meter => (
          <div key={meter.label} className="min-w-0">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] tracking-[0.12em]">
              <span className="text-ink-muted">{meter.label}</span>
              <span className="tabular-nums text-paper/90">{meter.db}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full origin-left rounded-full ${meter.color} ${
                  playing ? 'motion-safe:animate-[meter-peak_1.8s_ease-in-out_infinite]' : ''
                }`}
                style={{ width: meter.width, animationDelay: meter.delay }}
              />
            </div>
          </div>
        ))}

        <div className="flex items-center gap-2 sm:justify-end">
          <button
            type="button"
            onClick={triggerRecoveryDemo}
            disabled={recoveryDemo !== 'ready'}
            className="press-tactile inline-flex min-h-9 items-center gap-1.5 rounded-md border border-white/18 bg-ink-surface px-2.5 font-mono text-[11px] font-medium text-paper hover:border-signal hover:text-signal disabled:opacity-50"
          >
            <Icon name="recovery" size={13} />
            <span>Test recovery</span>
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={playing ? 'Pause capture monitor' : 'Resume capture monitor'}
            className="press-tactile grid size-9 place-items-center rounded-md bg-signal text-ink hover:bg-signal-hover"
          >
            <Icon name={playing ? 'pause' : 'play'} size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
