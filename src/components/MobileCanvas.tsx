import { useRef, useState } from 'react'
import { Icon } from './Icons'
import { formatTimecode } from './MotionPrimitives'

export type MobileLayout = 'floating' | 'split'
export type FaceShape = 'rounded' | 'circle'
export type Point = { x: number; y: number }

export interface MobileSceneMedia {
  id: string
  sourceSrc: string
  sourceAlt: string
  sourcePosition?: string
  faceSrc: string
  faceAlt: string
  facePosition?: string
  tag: string
  creatorName: string
  seed?: number
  motif?: 'reel' | 'gameplay' | 'video' | 'tutorial'
}

export const MOBILE_CORNERS: { id: string; label: string; point: Point }[] = [
  { id: 'tl', label: 'Top L', point: { x: 8, y: 12 } },
  { id: 'tr', label: 'Top R', point: { x: 92, y: 12 } },
  { id: 'bl', label: 'Bot L', point: { x: 8, y: 80 } },
  { id: 'br', label: 'Bot R', point: { x: 92, y: 80 } },
]

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))

export function MobileCanvas({
  scene,
  layout = 'floating',
  orientation = 'portrait',
  faceSize = 'm',
  faceShape = 'rounded',
  position = MOBILE_CORNERS[3].point,
  onMove,
  onFlipLayout,
  playing = true,
  active = true,
  time = 12,
  showControls = false,
  showRecPill = true,
  crossfadeKey,
  mediaOffset = 0,
  mirrorFace = false,
  onTogglePlay,
}: {
  scene: MobileSceneMedia
  layout?: MobileLayout
  orientation?: 'portrait' | 'landscape'
  faceSize?: 's' | 'm' | 'l'
  faceShape?: FaceShape
  position?: Point
  onMove?: (point: Point) => void
  onFlipLayout?: () => void
  playing?: boolean
  /** Pauses offscreen animations */
  active?: boolean
  time?: number
  showControls?: boolean
  showRecPill?: boolean
  crossfadeKey?: string
  mediaOffset?: number
  mirrorFace?: boolean
  onTogglePlay?: () => void
}) {
  const frameRef = useRef<HTMLDivElement>(null)
  const dragOffset = useRef<{ dx: number; dy: number } | null>(null)
  const [dragging, setDragging] = useState(false)

  const isLandscape = orientation === 'landscape'
  const isMoving = playing && active

  // Crisp realistic facecam scale inside mobile portrait vs landscape screens
  const sizeMap = {
    portrait: { s: 29, m: 35, l: 42 },
    landscape: { s: 18, m: 23, l: 29 },
  }
  const faceWidthPct = sizeMap[orientation][faceSize]
  const frameAspect = isLandscape ? 19.5 / 9 : 9 / 19.2
  const faceHeightPct = Math.min(72, faceWidthPct * frameAspect)

  const left = (position.x / 100) * Math.max(0, 100 - faceWidthPct)
  const top = (position.y / 100) * Math.max(0, 100 - faceHeightPct)

  const scrubScale = mediaOffset > 0 ? 1 + Math.sin(mediaOffset * Math.PI) * 0.055 : 1
  const scrubPanX = mediaOffset > 0 ? (mediaOffset - 0.5) * -3.5 : 0

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (!onMove || e.button !== 0) return
    e.stopPropagation()
    e.currentTarget.setPointerCapture(e.pointerId)
    const rect = e.currentTarget.getBoundingClientRect()
    dragOffset.current = { dx: e.clientX - rect.left, dy: e.clientY - rect.top }
    setDragging(true)
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragOffset.current || !frameRef.current || !onMove) return
    const box = frameRef.current.getBoundingClientRect()
    const availW = Math.max(1, box.width * (1 - faceWidthPct / 100))
    const availH = Math.max(1, box.height * (1 - faceHeightPct / 100))
    let nx = ((e.clientX - box.left - dragOffset.current.dx) / availW) * 100
    let ny = ((e.clientY - box.top - dragOffset.current.dy) / availH) * 100

    for (const c of MOBILE_CORNERS) {
      if (Math.abs(nx - c.point.x) < 7 && Math.abs(ny - c.point.y) < 7) {
        nx = c.point.x
        ny = c.point.y
        break
      }
    }
    onMove({ x: clamp(nx, 4, 96), y: clamp(ny, 8, 86) })
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (!onMove) return
    const delta: Record<string, Point> = {
      ArrowLeft: { x: -6, y: 0 },
      ArrowRight: { x: 6, y: 0 },
      ArrowUp: { x: 0, y: -6 },
      ArrowDown: { x: 0, y: 6 },
    }
    if (delta[e.key]) {
      e.preventDefault()
      onMove({
        x: clamp(position.x + delta[e.key].x, 4, 96),
        y: clamp(position.y + delta[e.key].y, 8, 86),
      })
    }
  }

  const sourceMedia = (
    <div className="relative h-full w-full overflow-hidden bg-[#1e1d1b]">
      <img
        key={crossfadeKey ?? scene.sourceSrc}
        src={scene.sourceSrc}
        alt={scene.sourceAlt}
        draggable={false}
        decoding="async"
        className={`h-full w-full object-cover motion-safe:animate-[footage-crossfade_460ms_cubic-bezier(0.22,1,0.36,1)] ${
          mediaOffset === 0 ? `footage-live-a ${!isMoving ? 'footage-paused' : ''}` : ''
        }`}
        style={{
          objectPosition: scene.sourcePosition ?? '50% 50%',
          transform: mediaOffset > 0 ? `scale(${scrubScale}) translateX(${scrubPanX}%)` : undefined,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30"
      />
      {/* Subtle translucent mobile touch-game overlay cues on gameplay clips */}
      {scene.motif === 'gameplay' && isLandscape && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between opacity-55"
        >
          <span className="grid size-10 place-items-center rounded-full border border-paper/45 bg-black/25 backdrop-blur-[1px]">
            <span className="size-3.5 rounded-full bg-paper/55" />
          </span>
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full border border-paper/45 bg-black/25" />
            <span className="grid size-9 place-items-center rounded-full border border-signal/75 bg-signal/25" />
          </div>
        </div>
      )}
    </div>
  )

  const faceMedia = (
    <img
      key={`face-${crossfadeKey ?? scene.faceSrc}`}
      src={scene.faceSrc}
      alt={scene.faceAlt}
      draggable={false}
      decoding="async"
      className={`h-full w-full object-cover motion-safe:animate-[footage-crossfade_420ms_cubic-bezier(0.22,1,0.36,1)] ${
        mediaOffset === 0 ? `footage-live-b ${!isMoving ? 'footage-paused' : ''}` : ''
      }`}
      style={{
        objectPosition: scene.facePosition ?? '50% 30%',
        transform: mirrorFace ? 'scaleX(-1)' : undefined,
      }}
    />
  )

  return (
    <div ref={frameRef} className="relative isolate h-full w-full overflow-hidden bg-ink">
      {/* Main composition switching smoothly between Split-screen and Floating facecam */}
      {layout === 'split' ? (
        <div
          className={`grid h-full w-full gap-[2px] bg-ink transition-all duration-500 motion-safe:animate-[footage-crossfade_380ms_ease-out] ${
            isLandscape ? 'grid-cols-[1.35fr_0.65fr]' : 'grid-rows-[1.06fr_0.94fr]'
          }`}
        >
          <div className="relative min-h-0 min-w-0 overflow-hidden">{sourceMedia}</div>
          <div className="relative min-h-0 min-w-0 overflow-hidden bg-[#232220]">
            {faceMedia}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 to-transparent"
            />
          </div>
        </div>
      ) : (
        <div className="relative h-full w-full motion-safe:animate-[footage-crossfade_380ms_ease-out]">
          {sourceMedia}

          {/* Floating draggable mobile facecam bubble */}
          <div
            role={onMove ? 'button' : undefined}
            tabIndex={onMove ? 0 : undefined}
            aria-label={onMove ? 'Drag facecam or use arrow keys to reposition' : undefined}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onLostPointerCapture={() => {
              dragOffset.current = null
              setDragging(false)
            }}
            className={`group absolute select-none overflow-hidden shadow-[0_14px_34px_-10px_rgba(0,0,0,0.75)] ${
              faceShape === 'circle' ? 'rounded-full' : 'rounded-[16px]'
            } ${
              onMove
                ? `touch-none cursor-grab border-2 active:cursor-grabbing ${
                    dragging ? 'border-signal ring-2 ring-signal/40' : 'border-paper/90 hover:border-signal'
                  }`
                : 'border-[1.5px] border-paper/85'
            } ${dragging ? '' : 'transition-[left,top,width,border-radius] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'}`}
            style={{
              width: `${faceWidthPct}%`,
              aspectRatio: '1 / 1',
              left: `${left}%`,
              top: `${top}%`,
            }}
          >
            {faceMedia}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute right-1.5 top-1.5 size-2 rounded-full border border-ink/50 ${
                isMoving
                  ? 'bg-signal motion-safe:animate-[signal-pulse_1.4s_ease-in-out_infinite]'
                  : 'bg-paper/65'
              }`}
            />
            {onMove && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent pb-1 pt-3 text-center font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-paper transition-opacity ${
                  dragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                }`}
              >
                Drag
              </span>
            )}
          </div>
        </div>
      )}

      {/* Subtle corner alignment crosshair while dragging */}
      {dragging && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
          <span className="absolute inset-y-0 left-1/2 w-px border-l border-dashed border-paper/45" />
          <span className="absolute inset-x-0 top-1/2 h-px border-t border-dashed border-paper/45" />
        </div>
      )}

      {/* Authentic mobile recording status pill below Dynamic Island */}
      {showRecPill && (
        <div
          className={`pointer-events-none absolute z-20 flex items-center gap-1.5 rounded-full bg-ink/82 px-2.5 py-1 font-mono text-[10px] font-semibold text-paper backdrop-blur-md ${
            isLandscape ? 'left-8 top-3' : 'left-3 top-9'
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${
              isMoving
                ? 'bg-signal motion-safe:animate-[signal-pulse_1.35s_ease-in-out_infinite]'
                : 'bg-ink-subtle'
            }`}
          />
          <span className="tracking-[0.08em]">{isMoving ? 'REC' : 'HOLD'}</span>
          <span className="tabular-nums text-paper/85">{formatTimecode(time)}</span>
        </div>
      )}

      {/* Authentic translucent floating mobile capture bar (inspired by ReactCam / Record it! / Cameon) */}
      {showControls && (
        <div
          className={`absolute z-20 flex items-center justify-center ${
            isLandscape ? 'bottom-3 left-1/2 -translate-x-1/2' : 'inset-x-3 bottom-5'
          }`}
        >
          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-ink/78 px-2.5 py-1.5 text-paper shadow-xl backdrop-blur-md">
            <button
              type="button"
              onClick={onFlipLayout}
              aria-label="Switch between floating facecam and split-screen"
              title="Toggle layout"
              className="press-tactile grid size-8 place-items-center rounded-full bg-white/10 text-paper hover:bg-white/20"
            >
              <Icon name={layout === 'floating' ? 'split' : 'floating'} size={14} />
            </button>
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={playing ? 'Pause recording preview' : 'Resume recording preview'}
              className="press-tactile grid size-9 place-items-center rounded-full border-2 border-paper/90 bg-transparent"
            >
              <span
                className={`transition-all duration-200 ${
                  playing ? 'size-3 rounded-[3px] bg-signal' : 'size-6 rounded-full bg-signal'
                }`}
              />
            </button>
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center rounded-full bg-white/10 text-paper/90"
            >
              <Icon name="mic" size={14} />
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
