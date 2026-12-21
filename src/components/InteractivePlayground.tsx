import { useState } from 'react'
import { Icon, type IconName } from './Icons'
import {
  ASPECT_PRESETS,
  FACECAM_CORNERS,
  StudioCanvas,
  type FaceShape,
  type LayoutMode,
  type Point,
  type StudioSceneMedia,
} from './StudioCanvas'
import { Waveform } from './Waveform'

export interface PlaygroundScene extends StudioSceneMedia {
  label: string
  description: string
  icon: IconName
  recommendedLayout: LayoutMode
  recommendedCorner: Point
}

const LAYOUT_OPTIONS: { id: LayoutMode; label: string; detail: string; icon: IconName }[] = [
  {
    id: 'floating',
    label: 'Floating',
    detail: 'Keep the full screen unobstructed and drag your reaction anywhere.',
    icon: 'floating',
  },
  {
    id: 'split',
    label: 'Split',
    detail: 'Give the source footage and your reaction balanced room.',
    icon: 'split',
  },
  {
    id: 'spotlight',
    label: 'Sidecar',
    detail: 'Frame commentary alongside your screen for crisp walkthroughs.',
    icon: 'spotlight',
  },
]

const SHAPE_OPTIONS: { id: FaceShape; label: string; icon: IconName }[] = [
  { id: 'rounded', label: 'Rounded', icon: 'rounded' },
  { id: 'circle', label: 'Circle', icon: 'circle' },
]

export function InteractivePlayground({
  scenes,
  playing,
  onTogglePlay,
  time,
}: {
  scenes: PlaygroundScene[]
  playing: boolean
  onTogglePlay: () => void
  time: number
}) {
  const [sceneIdx, setSceneIdx] = useState(0)
  const [layout, setLayout] = useState<LayoutMode>('floating')
  const [ratio, setRatio] = useState(ASPECT_PRESETS[0])
  const [faceSize, setFaceSize] = useState(27)
  const [faceShape, setFaceShape] = useState<FaceShape>('rounded')
  const [position, setPosition] = useState<Point>(FACECAM_CORNERS[0].point)
  const [mirrorFace, setMirrorFace] = useState(false)

  const scene = scenes[sceneIdx] ?? scenes[0]
  const activeLayout = LAYOUT_OPTIONS.find(l => l.id === layout) ?? LAYOUT_OPTIONS[0]

  function switchScene(idx: number) {
    setSceneIdx(idx)
    const target = scenes[idx]
    if (target) {
      setLayout(target.recommendedLayout)
      setPosition(target.recommendedCorner)
    }
  }

  function resetFrame() {
    setLayout('floating')
    setRatio(ASPECT_PRESETS[0])
    setFaceSize(27)
    setFaceShape('rounded')
    setPosition(FACECAM_CORNERS[0].point)
    setMirrorFace(false)
  }

  const maxPreviewWidth = ratio.id === '9:16' ? '260px' : ratio.id === '1:1' ? '420px' : '100%'

  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-ink-elevated shadow-[0_30px_70px_-30px_rgba(0,0,0,0.65)]">
      {/* Top scene mode switcher bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-ink px-4 py-3 sm:px-5">
        <div
          role="tablist"
          aria-label="Choose recording scenario"
          className="flex flex-wrap items-center gap-1.5"
        >
          {scenes.map((item, idx) => {
            const active = idx === sceneIdx
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => switchScene(idx)}
                className={`press-tactile inline-flex min-h-10 items-center gap-2 rounded-md px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.11em] ${
                  active
                    ? 'bg-signal text-ink shadow-sm'
                    : 'bg-ink-surface text-ink-muted hover:text-paper'
                }`}
              >
                <Icon name={item.icon} size={14} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden font-mono text-[11px] text-ink-subtle sm:inline">
            No camera access required
          </span>
          <button
            type="button"
            onClick={resetFrame}
            className="press-tactile inline-flex min-h-9 items-center gap-1.5 rounded-md border border-white/15 bg-ink-surface px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted hover:border-white/35 hover:text-paper"
          >
            <Icon name="reset" size={12} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main workspace: Live Canvas + Control Rack */}
      <div className="grid lg:grid-cols-[minmax(0,1fr)_310px]">
        {/* Stage */}
        <div className="relative flex min-h-[290px] flex-col items-center justify-center dot-matrix-dark bg-[#181816] p-4 sm:min-h-[470px] sm:p-7">
          <div
            className="w-full overflow-hidden rounded-xl border border-white/20 bg-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] transition-[max-width,aspect-ratio] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ maxWidth: maxPreviewWidth }}
          >
            <StudioCanvas
              scene={scene}
              layout={layout}
              ratio={ratio}
              faceSize={faceSize}
              faceShape={faceShape}
              position={position}
              onMove={layout === 'floating' ? setPosition : undefined}
              onResizeFace={layout === 'floating' ? setFaceSize : undefined}
              playing={playing}
              time={time}
              crossfadeKey={scene.id}
              mirrorFace={mirrorFace}
            />
          </div>

          {/* Bottom live status readout beneath canvas */}
          <div className="mt-4 flex w-full max-w-[780px] flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <span className="flex items-center gap-2">
              <span
                className={`size-1.5 rounded-full ${
                  playing ? 'bg-signal motion-safe:animate-[signal-pulse_1.5s_ease-in-out_infinite]' : 'bg-ink-subtle'
                }`}
              />
              <span className="font-mono text-[11px] text-paper/90">{scene.sourceLabel}</span>
            </span>
            <div className="flex items-center gap-3">
              <div className="hidden w-20 sm:block">
                <Waveform bars={16} seed={sceneIdx + 2} active={playing} height={14} tone="signal" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                {ratio.label} · {activeLayout.label}
              </span>
            </div>
          </div>
        </div>

        {/* Precision hardware control rack */}
        <aside className="flex flex-col justify-between gap-5 border-t border-white/10 bg-ink-elevated p-5 lg:border-l lg:border-t-0">
          <div className="space-y-5">
            {/* Layout selector */}
            <div>
              <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Recording layout
              </p>
              <div role="group" aria-label="Recording layout" className="grid grid-cols-3 gap-1.5">
                {LAYOUT_OPTIONS.map(opt => {
                  const active = opt.id === layout
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setLayout(opt.id)}
                      className={`press-tactile flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg border px-1.5 text-center text-[11px] font-semibold ${
                        active
                          ? 'border-signal bg-signal text-ink'
                          : 'border-white/12 bg-ink-surface text-paper/85 hover:border-white/30'
                      }`}
                    >
                      <Icon name={opt.icon} size={15} />
                      <span>{opt.label}</span>
                    </button>
                  )
                })}
              </div>
              <p aria-live="polite" className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                {activeLayout.detail}
              </p>
            </div>

            {/* Canvas ratio selector */}
            <div>
              <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Canvas aspect
              </p>
              <div role="group" aria-label="Canvas aspect ratio" className="grid grid-cols-3 gap-1.5">
                {ASPECT_PRESETS.map(preset => {
                  const active = preset.id === ratio.id
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setRatio(preset)}
                      className={`press-tactile flex min-h-10 items-center justify-center gap-1.5 rounded-md border font-mono text-xs font-semibold ${
                        active
                          ? 'border-paper bg-paper text-ink'
                          : 'border-white/12 bg-ink-surface text-ink-muted hover:border-white/30 hover:text-paper'
                      }`}
                    >
                      <span>{preset.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Floating facecam controls */}
            <fieldset
              disabled={layout !== 'floating'}
              className="space-y-4 border-t border-white/10 pt-4 disabled:opacity-45"
            >
              <div>
                <div className="mb-0.5 flex items-center justify-between">
                  <label
                    htmlFor="playground-face-size"
                    className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Facecam scale
                  </label>
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-paper">
                    {faceSize}%
                  </span>
                </div>
                <input
                  id="playground-face-size"
                  type="range"
                  min={18}
                  max={44}
                  value={faceSize}
                  onChange={e => setFaceSize(+e.target.value)}
                  className="studio-range"
                />
              </div>

              <div>
                <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Corner anchor
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {FACECAM_CORNERS.map(corner => {
                    const isHere =
                      Math.abs(position.x - corner.point.x) < 4 &&
                      Math.abs(position.y - corner.point.y) < 4
                    return (
                      <button
                        key={corner.id}
                        type="button"
                        onClick={() => setPosition(corner.point)}
                        className={`press-tactile min-h-9 rounded-md border px-2 font-mono text-[10px] font-medium ${
                          isHere
                            ? 'border-signal/70 bg-signal/15 text-signal-soft'
                            : 'border-white/12 bg-ink-surface text-ink-muted hover:text-paper'
                        }`}
                      >
                        {corner.name}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {SHAPE_OPTIONS.map(shape => (
                  <button
                    key={shape.id}
                    type="button"
                    aria-pressed={faceShape === shape.id}
                    onClick={() => setFaceShape(shape.id)}
                    className={`press-tactile inline-flex min-h-9 items-center justify-center gap-1.5 rounded-md border font-mono text-[10px] font-medium ${
                      faceShape === shape.id
                        ? 'border-paper bg-paper text-ink font-semibold'
                        : 'border-white/12 bg-ink-surface text-ink-muted hover:text-paper'
                    }`}
                  >
                    <Icon name={shape.icon} size={12} />
                    <span>{shape.label}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-4">
            <button
              type="button"
              aria-pressed={mirrorFace}
              onClick={() => setMirrorFace(m => !m)}
              className="press-tactile inline-flex min-h-10 items-center gap-1.5 rounded-md border border-white/15 bg-ink-surface px-3 font-mono text-[11px] font-medium text-ink-muted hover:text-paper"
            >
              <Icon name="rotate" size={13} />
              <span>Mirror cam</span>
            </button>
            <button
              type="button"
              onClick={onTogglePlay}
              className="press-tactile inline-flex min-h-10 items-center gap-2 rounded-md bg-signal px-3.5 text-xs font-bold text-ink hover:bg-signal-hover"
            >
              <Icon name={playing ? 'pause' : 'play'} size={13} />
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
