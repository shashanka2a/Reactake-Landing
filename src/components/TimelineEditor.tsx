import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icons'
import { formatTimecode } from './MotionPrimitives'
import { ASPECT_PRESETS, StudioCanvas, type Point, type StudioSceneMedia } from './StudioCanvas'
import { Waveform } from './Waveform'

const DURATION = 48

export function TimelineEditor({
  scenes,
}: {
  scenes: StudioSceneMedia[]
}) {
  const [sceneIdx, setSceneIdx] = useState(0)
  const [playhead, setPlayhead] = useState(14.2)
  const [isPlaying, setIsPlaying] = useState(false)
  const [micLevel, setMicLevel] = useState(82)
  const [sourceLevel, setSourceLevel] = useState(52)
  const [micMuted, setMicMuted] = useState(false)
  const [sourceMuted, setSourceMuted] = useState(false)
  const [autoDuck, setAutoDuck] = useState(true)
  const tracksRef = useRef<HTMLDivElement>(null)
  const scrubbingRef = useRef(false)

  const scene = scenes[sceneIdx] ?? scenes[0]
  const progress = playhead / DURATION

  // Advance playhead when editor playback is active
  useEffect(() => {
    if (!isPlaying) return
    const tick = window.setInterval(() => {
      setPlayhead(prev => (prev + 0.1 >= DURATION ? 0 : +(prev + 0.1).toFixed(1)))
    }, 100)
    return () => clearInterval(tick)
  }, [isPlaying])

  // Demonstrate real non-destructive facecam keyframe shift as timeline scrubs past 20s
  const keyframedFacePos: Point =
    playhead < 18 ? { x: 96, y: 92 } : playhead < 34 ? { x: 4, y: 92 } : { x: 96, y: 12 }
  const keyframedSize = playhead < 18 ? 27 : playhead < 34 ? 32 : 24

  // Visual ducking dips source volume automatically during creator commentary segments
  const creatorSpeaking = (playhead > 4 && playhead < 17) || (playhead > 23 && playhead < 42)
  const effectiveSourceGain = sourceMuted
    ? 0
    : (sourceLevel / 100) * (autoDuck && creatorSpeaking ? 0.45 : 1)
  const effectiveMicGain = micMuted ? 0 : micLevel / 100

  function updateFromPointer(clientX: number) {
    const el = tracksRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    setPlayhead(+(ratio * DURATION).toFixed(1))
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/15 bg-ink text-paper shadow-[0_24px_60px_-28px_rgba(20,20,20,0.45)]">
      {/* Top NLE toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-ink-elevated px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="rounded bg-signal/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-signal">
            NLE
          </span>
          <span className="text-sm font-semibold text-paper">Take 01 · Multi-track</span>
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

      {/* Synchronized live preview + keyframe telemetry */}
      <div className="grid gap-4 p-4 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] sm:items-center sm:p-5">
        <div className="overflow-hidden rounded-xl border border-white/12 bg-[#1a1a18]">
          <StudioCanvas
            scene={scene}
            ratio={ASPECT_PRESETS[0]}
            layout="floating"
            position={keyframedFacePos}
            faceSize={keyframedSize}
            playing={isPlaying}
            time={Math.floor(playhead)}
            clean
            mediaOffset={progress}
          />
        </div>

        <div className="flex flex-col justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Active Keyframe
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-paper">
              {formatTimecode(playhead, true)}
              <span className="ml-1.5 text-sm font-normal text-ink-subtle">/ 00:48.0</span>
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
              {playhead < 18
                ? 'Segment A · Facecam anchored bottom-right at 27% scale.'
                : playhead < 34
                  ? 'Segment B · Facecam shifted left & enlarged to 32% for reaction.'
                  : 'Segment C · Facecam tucked top-right at 24% to clear UI controls.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying(p => !p)}
              className="press-tactile inline-flex min-h-10 items-center gap-2 rounded-md bg-signal px-3.5 text-xs font-bold text-ink hover:bg-signal-hover"
            >
              <Icon name={isPlaying ? 'pause' : 'play'} size={14} />
              <span>{isPlaying ? 'Pause' : 'Play edit'}</span>
            </button>
            <button
              type="button"
              aria-pressed={autoDuck}
              onClick={() => setAutoDuck(d => !d)}
              className={`press-tactile inline-flex min-h-10 items-center gap-1.5 rounded-md border px-3 font-mono text-[11px] font-medium ${
                autoDuck
                  ? 'border-signal/60 bg-signal/15 text-signal-soft'
                  : 'border-white/15 bg-ink-surface text-ink-muted hover:text-paper'
              }`}
            >
              <Icon name="audio" size={13} />
              <span>Auto-duck {autoDuck ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Multi-track filmstrip & synchronized audio timeline */}
      <div className="border-t border-white/10 bg-[#181816] px-3 pb-4 pt-3 sm:px-5">
        {/* Timecode ruler */}
        <div className="grid grid-cols-[74px_minmax(0,1fr)] gap-2 pb-1.5 sm:grid-cols-[88px_minmax(0,1fr)]">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">Tracks</span>
          <div className="flex justify-between font-mono text-[10px] tabular-nums text-ink-subtle">
            {['00:00', '00:12', '00:24', '00:36', '00:48'].map(tick => (
              <span key={tick}>{tick}</span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[74px_minmax(0,1fr)] gap-2 sm:grid-cols-[88px_minmax(0,1fr)]">
          {/* Track headers */}
          <div className="grid gap-1.5 text-[11px] font-medium text-ink-muted">
            <div className="flex h-10 items-center gap-1.5 rounded bg-ink-surface px-2">
              <Icon name="screen" size={13} className="text-paper/80" />
              <span className="truncate">Source</span>
            </div>
            <div className="flex h-10 items-center gap-1.5 rounded bg-ink-surface px-2">
              <Icon name="floating" size={13} className="text-signal-soft" />
              <span className="truncate">Facecam</span>
            </div>
            <div className="flex h-9 items-center justify-between gap-1 rounded bg-ink-surface px-1.5">
              <span className="truncate font-mono text-[10px] text-signal-soft">MIC</span>
              <button
                type="button"
                aria-label={micMuted ? 'Unmute mic track' : 'Mute mic track'}
                aria-pressed={micMuted}
                onClick={() => setMicMuted(m => !m)}
                className={`rounded px-1 font-mono text-[9px] font-bold ${
                  micMuted ? 'bg-signal text-ink' : 'bg-white/10 text-ink-muted hover:text-paper'
                }`}
              >
                M
              </button>
            </div>
            <div className="flex h-9 items-center justify-between gap-1 rounded bg-ink-surface px-1.5">
              <span className="truncate font-mono text-[10px] text-paper/80">SRC</span>
              <button
                type="button"
                aria-label={sourceMuted ? 'Unmute source audio track' : 'Mute source audio track'}
                aria-pressed={sourceMuted}
                onClick={() => setSourceMuted(m => !m)}
                className={`rounded px-1 font-mono text-[9px] font-bold ${
                  sourceMuted ? 'bg-paper text-ink' : 'bg-white/10 text-ink-muted hover:text-paper'
                }`}
              >
                M
              </button>
            </div>
          </div>

          {/* Scrubbable lane stack */}
          <div
            ref={tracksRef}
            onPointerDown={e => {
              scrubbingRef.current = true
              e.currentTarget.setPointerCapture(e.pointerId)
              updateFromPointer(e.clientX)
            }}
            onPointerMove={e => {
              if (!scrubbingRef.current) return
              updateFromPointer(e.clientX)
            }}
            onLostPointerCapture={() => {
              scrubbingRef.current = false
            }}
            className="relative grid cursor-ew-resize touch-none select-none gap-1.5"
          >
            {/* Source video filmstrip with distinct crop positions */}
            <div className="relative flex h-10 overflow-hidden rounded-[6px] border border-white/15 bg-ink-surface">
              {Array.from({ length: 8 }, (_, idx) => (
                <div key={idx} className="relative min-w-0 flex-1 overflow-hidden border-r border-ink/70 last:border-r-0">
                  <img
                    src={scene.sourceSrc}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90"
                    style={{
                      objectPosition: `${25 + idx * 7}% ${45 + ((idx % 3) - 1) * 8}%`,
                      filter: idx === 3 ? 'brightness(1.08)' : undefined,
                    }}
                  />
                </div>
              ))}
              {/* Subtle keyframe cut notch markers */}
              <span aria-hidden="true" className="absolute inset-y-0 left-[37.5%] w-[2px] bg-paper/75" />
              <span aria-hidden="true" className="absolute inset-y-0 left-[70.8%] w-[2px] bg-paper/75" />
              {/* Trim handles */}
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-paper/80" />
              <span aria-hidden="true" className="absolute inset-y-0 right-0 w-1.5 bg-paper/80" />
            </div>

            {/* Facecam thumbnail track */}
            <div className="relative flex h-10 overflow-hidden rounded-[6px] border border-signal/40 bg-ink-surface">
              {Array.from({ length: 8 }, (_, idx) => (
                <div key={idx} className="relative min-w-0 flex-1 overflow-hidden border-r border-ink/70 last:border-r-0">
                  <img
                    src={scene.faceSrc}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    style={{
                      objectPosition: `${48 + ((idx % 3) - 1) * 6}% ${28 + (idx % 2) * 8}%`,
                    }}
                  />
                </div>
              ))}
              {/* Keyframe diamonds marking independent facecam repositions */}
              {[37.5, 70.8].map(pos => (
                <span
                  key={pos}
                  aria-hidden="true"
                  className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-ink bg-signal shadow"
                  style={{ left: `${pos}%` }}
                />
              ))}
            </div>

            {/* Editable Mic waveform track */}
            <div className="flex h-9 items-center overflow-hidden rounded-[6px] border border-white/10 bg-[#231d1b] px-2">
              <Waveform
                bars={64}
                seed={sceneIdx + 4}
                active={isPlaying}
                progress={progress}
                gain={effectiveMicGain}
                muted={micMuted}
                tone="signal"
                height={26}
              />
            </div>

            {/* Editable Source audio waveform track (visibly ducks under voice!) */}
            <div className="flex h-9 items-center overflow-hidden rounded-[6px] border border-white/10 bg-ink-surface px-2">
              <Waveform
                bars={64}
                seed={sceneIdx + 9}
                active={isPlaying}
                progress={progress}
                gain={effectiveSourceGain}
                muted={sourceMuted}
                tone="source"
                height={24}
              />
            </div>

            {/* Live vertical playhead needle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 bottom-0 z-10 w-[2px] -translate-x-1/2 bg-signal shadow-[0_0_12px_rgba(255,82,51,0.65)]"
              style={{ left: `${progress * 100}%` }}
            >
              <span className="absolute -top-0.5 left-1/2 size-2.5 -translate-x-1/2 rotate-45 rounded-[1px] bg-signal" />
            </div>
          </div>
        </div>

        {/* Accessible range scrubber synced to tracks */}
        <div className="mt-2 grid grid-cols-[74px_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[88px_minmax(0,1fr)]">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">Scrub</span>
          <input
            aria-label="Scrub timeline playhead"
            type="range"
            min={0}
            max={DURATION}
            step={0.1}
            value={playhead}
            onChange={e => setPlayhead(+e.target.value)}
            className="studio-range"
          />
        </div>

        {/* Editable audio balance faders */}
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {[
            {
              id: 'mic-fader',
              label: 'Mic commentary',
              value: micLevel,
              muted: micMuted,
              setValue: setMicLevel,
              accent: 'text-signal-soft',
            },
            {
              id: 'src-fader',
              label: autoDuck && creatorSpeaking ? 'Source audio (ducked)' : 'Source audio',
              value: sourceLevel,
              muted: sourceMuted,
              setValue: setSourceLevel,
              accent: 'text-paper/90',
            },
          ].map(channel => (
            <label
              key={channel.id}
              htmlFor={channel.id}
              className="block rounded-xl border border-white/10 bg-ink-elevated px-3.5 pb-1 pt-2.5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-paper">{channel.label}</span>
                <span className={`font-mono text-[11px] tabular-nums ${channel.accent}`}>
                  {channel.muted ? 'MUTED' : `${channel.value}%`}
                </span>
              </div>
              <input
                id={channel.id}
                type="range"
                min={0}
                max={100}
                value={channel.value}
                disabled={channel.muted}
                onChange={e => channel.setValue(+e.target.value)}
                className="studio-range"
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
