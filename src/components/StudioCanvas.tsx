import { useRef, useState } from 'react'
import { formatTimecode } from './MotionPrimitives'

export type LayoutMode = 'floating' | 'split' | 'spotlight'
export type FaceShape = 'rounded' | 'circle'
export type AspectPreset = {
  id: '16:9' | '9:16' | '1:1'
  label: string
  platform: string
  width: number
  height: number
}
export type Point = { x: number; y: number }

export const ASPECT_PRESETS: AspectPreset[] = [
  { id: '16:9', label: '16:9', platform: 'YouTube & Desktop', width: 16, height: 9 },
  { id: '9:16', label: '9:16', platform: 'Shorts, Reels & TikTok', width: 9, height: 16 },
  { id: '1:1', label: '1:1', platform: 'Social Feed', width: 1, height: 1 },
]

export const FACECAM_CORNERS: { id: string; name: string; point: Point }[] = [
  { id: 'br', name: 'Bottom right', point: { x: 96, y: 92 } },
  { id: 'bl', name: 'Bottom left', point: { x: 4, y: 92 } },
  { id: 'tl', name: 'Top left', point: { x: 4, y: 8 } },
  { id: 'tr', name: 'Top right', point: { x: 96, y: 8 } },
]

export interface StudioSceneMedia {
  id: string
  sourceSrc: string
  sourceAlt: string
  sourcePosition?: string
  faceSrc: string
  faceAlt: string
  facePosition?: string
  tag: string
  sourceLabel: string
  creatorHandle: string
  badge?: string
  fps?: string
  duration?: number
  seed?: number
  /** Slight HUD motif appropriate to scene type */
  motif?: 'gaming' | 'video' | 'social' | 'tutorial' | 'music' | 'review'
}

const clamp = (value: number, min = 2, max = 98) => Math.max(min, Math.min(max, value))

export function StudioCanvas({
  scene,
  layout = 'floating',
  ratio = ASPECT_PRESETS[0],
  faceSize = 26,
  faceShape = 'rounded',
  position = FACECAM_CORNERS[0].point,
  onMove,
  onResizeFace,
  playing = false,
  time = 12,
  clean = false,
  showHud = true,
  showSafeZones = false,
  eager = false,
  crossfadeKey,
  className = '',
  mediaOffset = 0,
  mirrorFace = false,
}: {
  scene: StudioSceneMedia
  layout?: LayoutMode
  ratio?: AspectPreset
  faceSize?: number
  faceShape?: FaceShape
  position?: Point
  onMove?: (point: Point) => void
  onResizeFace?: (size: number) => void
  playing?: boolean
  time?: number
  clean?: boolean
  showHud?: boolean
  showSafeZones?: boolean
  eager?: boolean
  crossfadeKey?: string
  className?: string
  /** Optional 0–1 scrub progress for synchronized slight zoom/pan preview */
  mediaOffset?: number
  mirrorFace?: boolean
}) {
  const frameRef = useRef<HTMLDivElement>(null)
  const dragOffset = useRef<{ dx: number; dy: number } | null>(null)
  const resizeStart = useRef<{ startX: number; startSize: number } | null>(null)
  const [dragging, setDragging] = useState(false)
  const [resizing, setResizing] = useState(false)

  const frameAspect = ratio.width / ratio.height
  // Keep floating facecam square or tall-portrait nicely proportioned inside every aspect ratio
  const faceWidthPct =
    ratio.id === '9:16'
      ? clamp(faceSize * 1.38, 28, 58)
      : ratio.id === '1:1'
        ? clamp(faceSize * 1.12, 22, 48)
        : clamp(faceSize, 18, 44)

  const faceHeightPct = Math.min(92, faceWidthPct * frameAspect)
  const maxLeft = Math.max(0, 100 - faceWidthPct)
  const maxTop = Math.max(0, 100 - faceHeightPct)
  const left = (position.x / 100) * maxLeft
  const top = (position.y / 100) * maxTop

  // Subtle scrub-driven pan/zoom when timeline is scrubbed
  const scrubScale = mediaOffset > 0 ? 1 + Math.sin(mediaOffset * Math.PI) * 0.055 : 1
  const scrubPanX = mediaOffset > 0 ? (mediaOffset - 0.5) * -3.2 : 0

  function handleFacePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (!onMove || e.button !== 0) return
    e.stopPropagation()
    e.currentTarget.setPointerCapture(e.pointerId)
    const rect = e.currentTarget.getBoundingClientRect()
    dragOffset.current = { dx: e.clientX - rect.left, dy: e.clientY - rect.top }
    setDragging(true)
  }

  function handleFacePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragOffset.current || !frameRef.current || !onMove) return
    const box = frameRef.current.getBoundingClientRect()
    const availW = Math.max(1, box.width * (1 - faceWidthPct / 100))
    const availH = Math.max(1, box.height * (1 - faceHeightPct / 100))
    let rawX = ((e.clientX - box.left - dragOffset.current.dx) / availW) * 100
    let rawY = ((e.clientY - box.top - dragOffset.current.dy) / availH) * 100

    // Gentle magnetic snap near studio corners (within 5%)
    for (const c of FACECAM_CORNERS) {
      if (Math.abs(rawX - c.point.x) < 4.5 && Math.abs(rawY - c.point.y) < 4.5) {
        rawX = c.point.x
        rawY = c.point.y
        break
      }
    }
    onMove({ x: clamp(rawX, 2, 98), y: clamp(rawY, 4, 96) })
  }

  function handleFaceKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (!onMove) return
    const step = e.shiftKey ? 10 : 4
    const deltas: Record<string, Point> = {
      ArrowLeft: { x: -step, y: 0 },
      ArrowRight: { x: step, y: 0 },
      ArrowUp: { x: 0, y: -step },
      ArrowDown: { x: 0, y: step },
    }
    if (deltas[e.key]) {
      e.preventDefault()
      onMove({
        x: clamp(position.x + deltas[e.key].x, 2, 98),
        y: clamp(position.y + deltas[e.key].y, 4, 96),
      })
    }
  }

  function handleResizeDown(e: React.PointerEvent<HTMLButtonElement>) {
    if (!onResizeFace || e.button !== 0) return
    e.stopPropagation()
    e.currentTarget.setPointerCapture(e.pointerId)
    resizeStart.current = { startX: e.clientX, startSize: faceSize }
    setResizing(true)
  }

  function handleResizeMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (!resizeStart.current || !frameRef.current || !onResizeFace) return
    const box = frameRef.current.getBoundingClientRect()
    const deltaPct = ((e.clientX - resizeStart.current.startX) / Math.max(1, box.width)) * 100
    onResizeFace(Math.round(clamp(resizeStart.current.startSize + deltaPct, 18, 44)))
  }

  const isPortrait = ratio.id === '9:16'
  const duration = scene.duration ?? 48
  const liveProgress = Math.min(100, ((time % duration) / duration) * 100)

  // Live source image layer (crossfades smoothly when scene changes, while facecam container stays anchored!)
  const sourceLayer = (
    <div className="relative h-full w-full overflow-hidden bg-[#1e1e1c]">
      <img
        key={crossfadeKey ?? scene.sourceSrc}
        src={scene.sourceSrc}
        alt={scene.sourceAlt}
        draggable={false}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover motion-safe:animate-[footage-crossfade_420ms_cubic-bezier(0.22,1,0.36,1)] ${
          mediaOffset === 0 ? `footage-live-a ${!playing ? 'footage-paused' : ''}` : ''
        }`}
        style={{
          objectPosition: scene.sourcePosition ?? '50% 50%',
          transform: mediaOffset > 0 ? `scale(${scrubScale}) translateX(${scrubPanX}%)` : undefined,
        }}
      />
      {/* Subtle cinema vignette for legible HUD overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20"
      />
      {/* Minimal context-specific live playback indicator */}
      {showHud && !clean && scene.motif === 'gaming' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-2.5 hidden items-center gap-1.5 rounded bg-ink/75 px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-paper/90 backdrop-blur-sm sm:flex"
        >
          <span className="size-1.5 rounded-full bg-signal" />
          <span>60 FPS</span>
        </div>
      )}
    </div>
  )

  const faceImage = (
    <img
      key={`face-${crossfadeKey ?? scene.faceSrc}`}
      src={scene.faceSrc}
      alt={scene.faceAlt}
      draggable={false}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`h-full w-full object-cover motion-safe:animate-[footage-crossfade_380ms_cubic-bezier(0.22,1,0.36,1)] ${
        mediaOffset === 0 ? `footage-live-b ${!playing ? 'footage-paused' : ''}` : ''
      }`}
      style={{
        objectPosition: scene.facePosition ?? '50% 34%',
        transform: mirrorFace ? 'scaleX(-1)' : undefined,
      }}
    />
  )

  return (
    <div
      ref={frameRef}
      className={`relative isolate h-full w-full overflow-hidden bg-[#1a1a18] ${className}`}
      style={{ aspectRatio: `${ratio.width} / ${ratio.height}` }}
    >
      {/* Composition layer */}
      {layout === 'split' ? (
        <div
          className={`grid h-full w-full gap-[2px] bg-ink transition-all duration-300 ${
            isPortrait ? 'grid-rows-[1.08fr_0.92fr]' : 'grid-cols-[1.15fr_0.85fr]'
          }`}
        >
          <div className="relative min-h-0 min-w-0 overflow-hidden">{sourceLayer}</div>
          <div className="relative min-h-0 min-w-0 overflow-hidden bg-[#222220]">
            {faceImage}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-2 flex items-center gap-1.5 rounded bg-ink/75 px-1.5 py-0.5 font-mono text-[10px] text-paper backdrop-blur-sm"
            >
              <span
                className={`size-1.5 rounded-full bg-signal ${
                  playing ? 'motion-safe:animate-[signal-pulse_1.6s_ease-in-out_infinite]' : ''
                }`}
              />
              <span>MIC</span>
            </div>
          </div>
        </div>
      ) : layout === 'spotlight' ? (
        <div
          className={`grid h-full w-full gap-[3px] bg-ink p-[3px] transition-all duration-300 ${
            isPortrait ? 'grid-rows-[0.65fr_1.35fr]' : 'grid-cols-[1.75fr_1fr]'
          }`}
        >
          <div className="relative min-h-0 min-w-0 overflow-hidden rounded-[6px]">{sourceLayer}</div>
          <div className="relative min-h-0 min-w-0 overflow-hidden rounded-[6px] bg-[#222220]">
            {faceImage}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-2 bottom-2 flex items-center justify-between rounded bg-ink/78 px-2 py-1 font-mono text-[10px] text-paper/95 backdrop-blur-sm"
            >
              <span className="truncate">{scene.creatorHandle}</span>
              <span className="flex items-end gap-[2px] h-2.5">
                {[0.55, 0.9, 0.65].map((v, i) => (
                  <i
                    key={i}
                    className={`w-[2px] rounded-full bg-signal ${
                      playing ? 'motion-safe:animate-[meter-bar_0.9s_ease-in-out_infinite]' : ''
                    }`}
                    style={{ height: `${v * 10}px`, animationDelay: `${i * -0.18}s` }}
                  />
                ))}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative h-full w-full">
          {sourceLayer}
          {/* Persistent, draggable, resizable floating facecam */}
          <div
            role={onMove ? 'button' : undefined}
            tabIndex={onMove ? 0 : undefined}
            aria-label={onMove ? 'Drag or use arrow keys to reposition facecam' : undefined}
            onKeyDown={handleFaceKeyDown}
            onPointerDown={handleFacePointerDown}
            onPointerMove={handleFacePointerMove}
            onLostPointerCapture={() => {
              dragOffset.current = null
              setDragging(false)
            }}
            className={`group absolute select-none overflow-hidden shadow-[0_12px_32px_-8px_rgba(0,0,0,0.68)] ${
              faceShape === 'circle' ? 'rounded-full' : 'rounded-[10px] sm:rounded-[12px]'
            } ${
              onMove
                ? `touch-none cursor-grab border-2 active:cursor-grabbing ${
                    dragging || resizing ? 'border-signal ring-2 ring-signal/40' : 'border-paper/85 hover:border-signal'
                  }`
                : 'border-[1.5px] border-paper/80'
            } ${dragging || resizing ? '' : 'transition-[left,top,width,border-radius] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'}`}
            style={{
              width: `${faceWidthPct}%`,
              aspectRatio: '1 / 1',
              left: `${left}%`,
              top: `${top}%`,
            }}
          >
            {faceImage}

            {/* Live subtle active-speaker dot on facecam rim */}
            {showHud && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute right-2 top-2 size-2 rounded-full border border-ink/60 ${
                  playing ? 'bg-signal motion-safe:animate-[signal-pulse_1.7s_ease-in-out_infinite]' : 'bg-paper/60'
                }`}
              />
            )}

            {/* Drag hint + resize handle when interactive */}
            {onMove && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center bg-gradient-to-t from-black/70 to-transparent pb-1.5 pt-4 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-paper transition-opacity ${
                  dragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                }`}
              >
                {dragging ? `${Math.round(position.x)}, ${Math.round(position.y)}` : 'Drag'}
              </div>
            )}

            {onResizeFace && faceShape === 'rounded' && (
              <button
                type="button"
                aria-label="Resize facecam"
                onPointerDown={handleResizeDown}
                onPointerMove={handleResizeMove}
                onLostPointerCapture={() => {
                  resizeStart.current = null
                  setResizing(false)
                }}
                className="absolute bottom-1 right-1 grid size-5 cursor-nwse-resize place-items-center rounded bg-ink/80 text-paper opacity-0 transition-opacity hover:bg-signal hover:text-ink group-hover:opacity-100 focus-visible:opacity-100"
                title="Drag to resize facecam"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 3.5L3.5 9M9 7L7 9" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Subtle magnetic alignment crosshair guides while dragging */}
      {dragging && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <span className="absolute inset-y-0 left-1/2 w-px border-l border-dashed border-paper/45" />
          <span className="absolute inset-x-0 top-1/2 h-px border-t border-dashed border-paper/45" />
        </div>
      )}

      {/* Platform safe-zone guides overlay for Export everywhere */}
      {showSafeZones && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
          {ratio.id === '9:16' ? (
            <>
              <div className="absolute inset-x-0 top-0 h-[11%] border-b border-dashed border-signal/80 bg-signal/10" />
              <div className="absolute bottom-0 right-0 top-[28%] w-[18%] border-l border-dashed border-signal/80 bg-signal/10" />
              <div className="absolute inset-x-0 bottom-0 h-[18%] border-t border-dashed border-signal/80 bg-signal/10" />
              <span className="absolute left-2.5 top-2 font-mono text-[9px] font-semibold uppercase tracking-widest text-paper drop-shadow">
                Safe area
              </span>
            </>
          ) : (
            <div className="absolute inset-[7%] rounded border border-dashed border-signal/80">
              <span className="absolute left-2 top-1.5 rounded bg-ink/80 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-widest text-paper">
                Title safe · {ratio.label}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Live REC + timecode overlay pill */}
      {!clean && showHud && (
        <div className="pointer-events-none absolute left-2.5 top-2.5 z-10 flex items-center gap-2 rounded-md bg-ink/85 px-2.5 py-1 font-mono text-[11px] font-medium text-paper backdrop-blur-sm sm:left-3.5 sm:top-3.5">
          <span
            className={`size-2 rounded-full ${
              playing ? 'bg-signal motion-safe:animate-[signal-pulse_1.45s_ease-in-out_infinite]' : 'bg-ink-subtle'
            }`}
          />
          <span className="tracking-[0.12em]">{playing ? 'REC' : 'PAUSED'}</span>
          <span className="h-3 w-px bg-paper/25" />
          <span className="tabular-nums text-paper/95">{formatTimecode(time)}</span>
        </div>
      )}

      {/* Subtle bottom playback hairline bar so footage clearly reads as video */}
      {!clean && showHud && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[3px] bg-black/35">
          <div
            className="h-full bg-signal transition-[width] duration-300 ease-linear"
            style={{ width: `${liveProgress}%` }}
          />
        </div>
      )}
    </div>
  )
}
