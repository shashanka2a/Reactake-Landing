import { useEffect, useState } from 'react'
import { Icon } from './Icons'
import { formatTimecode, useReducedMotion } from './MotionPrimitives'

const STEP_MS = 6000
const EXPORT_CYCLE_MS = 2000

const STEPS = [
  { id: 'react', label: 'React' },
  { id: 'reframe', label: 'Reframe' },
  { id: 'gameplay', label: 'Gameplay' },
  { id: 'split', label: 'Split' },
  { id: 'export', label: 'Export' },
] as const

const EXPORT_MODES = [
  { id: '9:16', x: 256, y: 120, w: 88, h: 156, split: true },
  { id: '1:1', x: 222, y: 124, w: 156, h: 156, split: false },
  { id: '16:9', x: 208, y: 150, w: 184, h: 104, split: false },
] as const

const WAVE_HEIGHTS = [6, 12, 9, 15, 11, 7, 16, 12, 8, 14, 10, 6, 13, 9]

function SvgWaveform({
  x,
  y,
  active,
  bars = 14,
  gap = 4.5,
  color = '#ff5233',
  scale = 1,
}: {
  x: number
  y: number
  active: boolean
  bars?: number
  gap?: number
  color?: string
  scale?: number
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {Array.from({ length: bars }, (_, i) => {
        const h = WAVE_HEIGHTS[i % WAVE_HEIGHTS.length] * scale
        return (
          <rect
            key={i}
            x={i * gap}
            y={-h / 2}
            width={2.2}
            height={h}
            rx={1.1}
            fill={color}
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              animation: active
                ? `svg-wave ${0.85 + (i % 4) * 0.16}s ease-in-out ${-(i % 6) * 0.14}s infinite`
                : 'none',
            }}
          />
        )
      })}
    </g>
  )
}

export function HeroSvgPhone({
  playing,
  onTogglePlay,
  inView,
  time,
}: {
  playing: boolean
  onTogglePlay: () => void
  inView: boolean
  time: number
}) {
  const [step, setStep] = useState(0)
  const [exportIdx, setExportIdx] = useState(0)
  const [cycleKey, setCycleKey] = useState(0)
  const reduced = useReducedMotion()

  const animate = playing && inView && !reduced
  const isLandscape = step === 2 || step === 3
  const isReframing = step === 1
  const isGameplay = step === 2
  const isSplit = step === 3
  const isExport = step === 4

  // Automatic 6-second sequence cycling when visible & playing
  useEffect(() => {
    if (!animate) return
    const timer = window.setInterval(() => {
      setStep(prev => (prev + 1) % STEPS.length)
      setCycleKey(k => k + 1)
    }, STEP_MS)
    return () => window.clearInterval(timer)
  }, [animate])

  // Within Step 5 (Export), cycle the adapted aspect ratio across 9:16 -> 1:1 -> 16:9
  useEffect(() => {
    if (!isExport) {
      setExportIdx(0)
      return
    }
    if (!animate) return
    const timer = window.setInterval(() => {
      setExportIdx(prev => (prev + 1) % EXPORT_MODES.length)
    }, EXPORT_CYCLE_MS)
    return () => window.clearInterval(timer)
  }, [isExport, animate])

  function jumpToStep(next: number) {
    setStep(next)
    setCycleKey(k => k + 1)
  }

  const activeExport = EXPORT_MODES[exportIdx] ?? EXPORT_MODES[0]
  const displayTime = formatTimecode(time, true)

  return (
    <figure className="relative mx-auto w-full max-w-[620px] select-none">
      {/* Single responsive SVG-powered smartphone showcase with constant aspect box (zero CLS) */}
      <div className="relative w-full aspect-[600/500]">
        <svg
          viewBox="0 0 600 500"
          className="h-full w-full overflow-visible"
          role="img"
          aria-label="Animated smartphone demonstration showing vertical video reaction, facecam resizing, landscape gameplay, split-screen commentary, and multi-format export"
        >
          <defs>
            {/* Outer chassis specular gradient */}
            <linearGradient id="chassis-rim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#585651" />
              <stop offset="48%" stopColor="#262523" />
              <stop offset="100%" stopColor="#46443f" />
            </linearGradient>

            {/* Glass reflection overlay */}
            <linearGradient id="glass-glint" x1="0" y1="0" x2="0.85" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.12" />
              <stop offset="28%" stopColor="#ffffff" stopOpacity="0.02" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            {/* Top/bottom subtle readability scrims */}
            <linearGradient id="scrim-top" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0a0a09" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#0a0a09" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="scrim-bottom" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0a0a09" stopOpacity="0" />
              <stop offset="100%" stopColor="#0a0a09" stopOpacity="0.72" />
            </linearGradient>

            {/* Shadow blur */}
            <filter id="phone-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="14" />
            </filter>

            {/* Portrait & landscape screen clipping masks */}
            <clipPath id="hero-portrait-clip">
              <rect x="194" y="24" width="212" height="452" rx="32" />
            </clipPath>
            <clipPath id="hero-landscape-clip">
              <rect x="74" y="144" width="452" height="212" rx="32" />
            </clipPath>

            {/* Floating facecam mask (portrait) */}
            <clipPath id="hero-pip-portrait">
              <rect x="0" y="0" width="74" height="74" rx="17" />
            </clipPath>

            {/* Floating facecam mask (landscape gameplay) */}
            <clipPath id="hero-pip-landscape">
              <rect x="428" y="160" width="80" height="80" rx="18" />
            </clipPath>

            {/* Split-screen panel masks (landscape YouTube commentary) */}
            <clipPath id="hero-split-left">
              <rect x="74" y="144" width="268" height="212" />
            </clipPath>
            <clipPath id="hero-split-right">
              <rect x="344" y="144" width="182" height="212" />
            </clipPath>

            {/* Adaptive export frame clipping mask */}
            <clipPath id="hero-export-clip">
              <rect
                x={activeExport.x}
                y={activeExport.y}
                width={activeExport.w}
                height={activeExport.h}
                rx="12"
                style={{
                  transition: 'all 620ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </clipPath>
            {/* Rounded mini facecam mask inside Export preview */}
            <clipPath id="hero-export-pip">
              <rect
                x={activeExport.x + activeExport.w - 48}
                y={activeExport.y + activeExport.h - 48}
                width="40"
                height="40"
                rx="9"
                style={{
                  transition: 'all 620ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </clipPath>
          </defs>

          {/* Soft grounded shadow morphing cleanly between portrait & landscape */}
          <ellipse
            cx="300"
            cy={isLandscape ? 386 : 486}
            rx={isLandscape ? 218 : 108}
            ry="13"
            fill="#141414"
            opacity="0.18"
            filter="url(#phone-shadow)"
            style={{ transition: 'all 760ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          {/* ===== ROTATING MACHINED SMARTPHONE CHASSIS ===== */}
          <g
            style={{
              transformOrigin: '300px 250px',
              transform: isLandscape ? 'rotate(-90deg)' : 'rotate(0deg)',
              transition: 'transform 760ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Side volume & power buttons */}
            <rect x="183" y="110" width="3" height="28" rx="1.5" fill="#4f4d48" />
            <rect x="183" y="148" width="3" height="44" rx="1.5" fill="#4f4d48" />
            <rect x="414" y="138" width="3" height="54" rx="1.5" fill="#4f4d48" />

            {/* Outer aluminum frame */}
            <rect
              x="186"
              y="16"
              width="228"
              height="468"
              rx="40"
              fill="#111110"
              stroke="url(#chassis-rim)"
              strokeWidth="2.2"
            />
            {/* Inner screen glass base (poster fallback surface) */}
            <rect x="194" y="24" width="212" height="452" rx="32" fill="#1b1a18" />
          </g>

          {/* ===== UPRIGHT PORTRAIT SCREEN (Steps 0, 1, 4) ===== */}
          <g
            clipPath="url(#hero-portrait-clip)"
            style={{
              opacity: isLandscape ? 0 : 1,
              transition: isLandscape
                ? 'opacity 240ms ease'
                : 'opacity 420ms cubic-bezier(0.22, 1, 0.36, 1) 240ms',
              pointerEvents: 'none',
            }}
          >
            {/* Layer A: Vertical video reaction (Steps 0 & 1) */}
            <g
              style={{
                opacity: isExport ? 0 : 1,
                transition: 'opacity 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Poster tone fallback */}
              <rect x="194" y="24" width="212" height="452" fill="#26211c" />
              {/* Real vertical espresso Reel clip */}
              <image
                href="/media/social-source.jpg"
                x="194"
                y="24"
                width="212"
                height="452"
                preserveAspectRatio="xMidYMid slice"
                className={`footage-live-a ${!animate ? 'footage-paused' : ''}`}
                style={{ transformOrigin: '300px 250px' }}
              />
              {/* Legibility scrims */}
              <rect x="194" y="24" width="212" height="82" fill="url(#scrim-top)" />
              <rect x="194" y="388" width="212" height="88" fill="url(#scrim-bottom)" />

              {/* Subtle dashed alignment crosshairs shown while facecam moves & resizes (Step 1) */}
              <g
                style={{
                  opacity: isReframing ? 0.55 : 0,
                  transition: 'opacity 360ms ease',
                }}
              >
                <line
                  x1="300"
                  y1="24"
                  x2="300"
                  y2="476"
                  stroke="#f6f4ef"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <line
                  x1="194"
                  y1="250"
                  x2="406"
                  y2="250"
                  stroke="#f6f4ef"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              </g>

              {/* Floating facecam smoothly moving + resizing (Step 0 -> Step 1) */}
              <g
                style={{
                  transform: isReframing
                    ? 'translate(209px, 118px) scale(1.34)'
                    : 'translate(316px, 314px) scale(1)',
                  transition: 'transform 900ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <g clipPath="url(#hero-pip-portrait)">
                  <rect x="0" y="0" width="74" height="74" fill="#2c2925" />
                  <image
                    href="/media/social-facecam.jpg"
                    x="0"
                    y="0"
                    width="74"
                    height="74"
                    preserveAspectRatio="xMidYMid slice"
                  />
                </g>
                <rect
                  x="0.75"
                  y="0.75"
                  width="72.5"
                  height="72.5"
                  rx="16.25"
                  fill="none"
                  stroke={isReframing ? '#ff5233' : '#f6f4ef'}
                  strokeWidth={isReframing ? '2.2' : '1.5'}
                  style={{ transition: 'stroke 300ms ease' }}
                />
                {/* Tiny active camera dot */}
                <circle
                  cx="62"
                  cy="12"
                  r="3.4"
                  fill="#ff5233"
                  stroke="#141414"
                  strokeWidth="1.2"
                  style={{
                    animation: animate ? 'signal-pulse 1.5s ease-in-out infinite' : 'none',
                  }}
                />
              </g>

              {/* Compact resize scale readout pill appearing in Step 1 */}
              <g
                style={{
                  opacity: isReframing ? 1 : 0,
                  transform: isReframing
                    ? 'translate(209px, 224px)'
                    : 'translate(209px, 232px)',
                  transition: 'opacity 360ms ease 180ms, transform 420ms ease 180ms',
                }}
              >
                <rect width="58" height="19" rx="9.5" fill="#ff5233" />
                <text
                  x="29"
                  y="12.5"
                  textAnchor="middle"
                  fill="#141414"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  134%
                </text>
              </g>

              {/* Top-left REC pill */}
              <g transform="translate(208, 60)">
                <rect width="74" height="22" rx="11" fill="#141414" fillOpacity="0.82" />
                <circle
                  cx="12"
                  cy="11"
                  r="3.2"
                  fill="#ff5233"
                  style={{
                    animation: animate ? 'signal-pulse 1.35s ease-in-out infinite' : 'none',
                  }}
                />
                <text
                  x="21"
                  y="14.5"
                  fill="#f6f4ef"
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {displayTime}
                </text>
              </g>

              {/* Bottom translucent mobile audio bar */}
              <g transform="translate(216, 424)">
                <rect width="168" height="32" rx="16" fill="#141414" fillOpacity="0.8" />
                <SvgWaveform x={16} y={16} active={animate} bars={15} gap={5.2} scale={0.95} />
                {/* Compact shutter stop indicator */}
                <circle cx="150" cy="16" r="10.5" fill="none" stroke="#f6f4ef" strokeWidth="1.4" />
                <rect x="146" y="12" width="8" height="8" rx="2" fill="#ff5233" />
              </g>
            </g>

            {/* Layer B: Export & Adaptive Aspect-Ratio View (Step 4) */}
            <g
              style={{
                opacity: isExport ? 1 : 0,
                transition: 'opacity 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <rect x="194" y="24" width="212" height="452" fill="#141414" />

              {/* Saved confirmation pill with animated completion ring */}
              <g transform="translate(230, 66)">
                <rect width="140" height="30" rx="15" fill="#232220" stroke="#ffffff" strokeOpacity="0.12" />
                <g transform="translate(18, 15)">
                  <circle r="10" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="2.2" />
                  <circle
                    key={`ring-${cycleKey}`}
                    r="10"
                    fill="none"
                    stroke="#ff5233"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeDasharray="62.8"
                    transform="rotate(-90)"
                    style={{
                      animation: isExport && animate ? 'svg-ring-fill 1.4s ease-out forwards' : 'none',
                      strokeDashoffset: isExport && !animate ? 0 : undefined,
                    }}
                  />
                  <path
                    d="M -3.6 0.2 L -1.1 2.8 L 3.8 -2.6"
                    fill="none"
                    stroke="#f6f4ef"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <text
                  x="38"
                  y="18.5"
                  fill="#f6f4ef"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  TAKE SAVED
                </text>
              </g>

              {/* Adaptive crop preview showing the exact same recording across 9:16, 1:1, 16:9 */}
              <g clipPath="url(#hero-export-clip)">
                <rect
                  x={activeExport.x}
                  y={activeExport.y}
                  width={activeExport.w}
                  height={activeExport.h}
                  fill="#242220"
                />
                {activeExport.split ? (
                  <>
                    <image
                      href="/media/youtube-source.jpg"
                      x={activeExport.x}
                      y={activeExport.y}
                      width={activeExport.w}
                      height={activeExport.h / 2}
                      preserveAspectRatio="xMidYMid slice"
                    />
                    <image
                      href="/media/creator-laugh.jpg"
                      x={activeExport.x}
                      y={activeExport.y + activeExport.h / 2}
                      width={activeExport.w}
                      height={activeExport.h / 2}
                      preserveAspectRatio="xMidYMid slice"
                    />
                    <line
                      x1={activeExport.x}
                      y1={activeExport.y + activeExport.h / 2}
                      x2={activeExport.x + activeExport.w}
                      y2={activeExport.y + activeExport.h / 2}
                      stroke="#141414"
                      strokeWidth="2"
                    />
                  </>
                ) : (
                  <>
                    <image
                      href="/media/youtube-source.jpg"
                      x={activeExport.x}
                      y={activeExport.y}
                      width={activeExport.w}
                      height={activeExport.h}
                      preserveAspectRatio="xMidYMid slice"
                    />
                    <g clipPath="url(#hero-export-pip)">
                      <rect
                        x={activeExport.x + activeExport.w - 48}
                        y={activeExport.y + activeExport.h - 48}
                        width="40"
                        height="40"
                        fill="#232220"
                      />
                      <image
                        href="/media/creator-laugh.jpg"
                        x={activeExport.x + activeExport.w - 48}
                        y={activeExport.y + activeExport.h - 48}
                        width="40"
                        height="40"
                        preserveAspectRatio="xMidYMid slice"
                      />
                    </g>
                    <rect
                      x={activeExport.x + activeExport.w - 48}
                      y={activeExport.y + activeExport.h - 48}
                      width="40"
                      height="40"
                      rx="9"
                      fill="none"
                      stroke="#f6f4ef"
                      strokeWidth="1.4"
                      style={{ transition: 'all 620ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                    />
                  </>
                )}
              </g>

              {/* Crisp ivory frame border morphing with the crop */}
              <rect
                x={activeExport.x}
                y={activeExport.y}
                width={activeExport.w}
                height={activeExport.h}
                rx="12"
                fill="none"
                stroke="#f6f4ef"
                strokeOpacity="0.88"
                strokeWidth="1.6"
                style={{ transition: 'all 620ms cubic-bezier(0.22, 1, 0.36, 1)' }}
              />

              {/* Active format label */}
              <text
                x="300"
                y="314"
                textAnchor="middle"
                fill="#b5b0a7"
                fontSize="10"
                fontWeight="500"
                fontFamily="IBM Plex Mono, monospace"
              >
                ADAPTING TO {activeExport.id}
              </text>

              {/* 3 compact aspect pills inside the phone */}
              <g transform="translate(216, 338)">
                {EXPORT_MODES.map((m, i) => {
                  const selected = i === exportIdx
                  return (
                    <g key={m.id} transform={`translate(${i * 58}, 0)`}>
                      <rect
                        width="52"
                        height="26"
                        rx="13"
                        fill={selected ? '#ff5233' : '#242321'}
                        style={{ transition: 'fill 300ms ease' }}
                      />
                      <text
                        x="26"
                        y="16.5"
                        textAnchor="middle"
                        fill={selected ? '#141414' : '#c4bfb6'}
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {m.id}
                      </text>
                    </g>
                  )
                })}
              </g>

              {/* Export ready bar */}
              <g transform="translate(218, 396)">
                <rect width="164" height="36" rx="18" fill="#f6f4ef" />
                <text
                  x="82"
                  y="21.5"
                  textAnchor="middle"
                  fill="#141414"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="Space Grotesk, sans-serif"
                >
                  Ready to share
                </text>
              </g>
            </g>

            {/* Portrait status bar */}
            <g fill="#f6f4ef" opacity="0.95">
              <text x="218" y="45" fontSize="9.5" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
                9:41
              </text>
              <g transform="translate(352, 37)">
                <rect x="0" y="5" width="2" height="3" rx="0.5" />
                <rect x="3.5" y="3.5" width="2" height="4.5" rx="0.5" />
                <rect x="7" y="1.5" width="2" height="6.5" rx="0.5" />
                <rect x="13" y="0.5" width="14" height="7.5" rx="2" fill="none" stroke="#f6f4ef" strokeOpacity="0.8" strokeWidth="1" />
                <rect x="14.6" y="2" width="9.5" height="4.5" rx="1" />
              </g>
            </g>

            {/* Portrait Dynamic Island & Home Indicator */}
            <rect x="269" y="32" width="62" height="17" rx="8.5" fill="#050505" />
            <circle cx="321" cy="40.5" r="2.6" fill="#182b3a" />
            <rect x="262" y="463" width="76" height="3.4" rx="1.7" fill="#f6f4ef" fillOpacity="0.7" />
          </g>

          {/* ===== UPRIGHT LANDSCAPE SCREEN (Steps 2, 3) ===== */}
          <g
            clipPath="url(#hero-landscape-clip)"
            style={{
              opacity: isLandscape ? 1 : 0,
              transition: isLandscape
                ? 'opacity 420ms cubic-bezier(0.22, 1, 0.36, 1) 260ms'
                : 'opacity 220ms ease',
              pointerEvents: 'none',
            }}
          >
            {/* Layer A: Mobile Gameplay (Step 2) */}
            <g
              style={{
                opacity: isSplit ? 0 : 1,
                transition: 'opacity 440ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <rect x="74" y="144" width="452" height="212" fill="#1f1b17" />
              <image
                href="/media/gaming-source.jpg"
                x="74"
                y="144"
                width="452"
                height="212"
                preserveAspectRatio="xMidYMid slice"
                className={`footage-live-a ${!animate || !isGameplay ? 'footage-paused' : ''}`}
                style={{ transformOrigin: '300px 250px' }}
              />
              <rect x="74" y="144" width="452" height="60" fill="url(#scrim-top)" />
              <rect x="74" y="300" width="452" height="56" fill="url(#scrim-bottom)" />

              {/* Subtle translucent mobile game touch controls */}
              <g opacity="0.52">
                <circle cx="132" cy="306" r="20" fill="#0d0d0c" fillOpacity="0.35" stroke="#f6f4ef" strokeOpacity="0.55" strokeWidth="1.4" />
                <circle cx="132" cy="306" r="7" fill="#f6f4ef" fillOpacity="0.65" />
                <circle cx="482" cy="306" r="18" fill="#ff5233" fillOpacity="0.28" stroke="#ff5233" strokeOpacity="0.85" strokeWidth="1.4" />
              </g>

              {/* Corner floating facecam (David, everyday casual look) */}
              <g clipPath="url(#hero-pip-landscape)">
                <rect x="428" y="160" width="80" height="80" fill="#2a2724" />
                <image
                  href="/media/tutorial-facecam.jpg"
                  x="428"
                  y="160"
                  width="80"
                  height="80"
                  preserveAspectRatio="xMidYMid slice"
                />
              </g>
              <rect
                x="428.75"
                y="160.75"
                width="78.5"
                height="78.5"
                rx="17.25"
                fill="none"
                stroke="#f6f4ef"
                strokeWidth="1.6"
              />
              <circle
                cx="496"
                cy="172"
                r="3.4"
                fill="#ff5233"
                stroke="#141414"
                strokeWidth="1.2"
                style={{ animation: animate ? 'signal-pulse 1.5s ease-in-out infinite' : 'none' }}
              />
            </g>

            {/* Layer B: Split-Screen YouTube Commentary (Step 3) */}
            <g
              style={{
                opacity: isSplit ? 1 : 0,
                transition: 'opacity 440ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <rect x="74" y="144" width="452" height="212" fill="#141414" />

              {/* Left panel: Golden-hour skateboard clip */}
              <g clipPath="url(#hero-split-left)">
                <rect x="74" y="144" width="268" height="212" fill="#272420" />
                <image
                  href="/media/youtube-source.jpg"
                  x="74"
                  y="144"
                  width="268"
                  height="212"
                  preserveAspectRatio="xMidYMid slice"
                  className={`footage-live-a ${!animate || !isSplit ? 'footage-paused' : ''}`}
                  style={{ transformOrigin: '208px 250px' }}
                />
              </g>

              {/* Right panel: Hannah laughing reaction selfie */}
              <g clipPath="url(#hero-split-right)">
                <rect x="344" y="144" width="182" height="212" fill="#23201e" />
                <image
                  href="/media/creator-laugh.jpg"
                  x="344"
                  y="144"
                  width="182"
                  height="212"
                  preserveAspectRatio="xMidYMid slice"
                />
                <rect x="344" y="294" width="182" height="62" fill="url(#scrim-bottom)" />
                <SvgWaveform x={392} y={326} active={animate && isSplit} bars={14} gap={5.5} scale={0.95} />
              </g>

              {/* Crisp carbon split divider */}
              <rect x="342" y="144" width="2.5" height="212" fill="#141414" />
            </g>

            {/* Landscape REC pill (shifted clear of left Dynamic Island) */}
            <g transform="translate(116, 158)">
              <rect width="78" height="22" rx="11" fill="#141414" fillOpacity="0.82" />
              <circle
                cx="12"
                cy="11"
                r="3.2"
                fill="#ff5233"
                style={{ animation: animate ? 'signal-pulse 1.35s ease-in-out infinite' : 'none' }}
              />
              <text
                x="22"
                y="14.5"
                fill="#f6f4ef"
                fontSize="9.5"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                {displayTime}
              </text>
            </g>

            {/* Bottom-center audio capsule in gameplay mode */}
            {!isSplit && (
              <g transform="translate(242, 314)">
                <rect width="116" height="26" rx="13" fill="#141414" fillOpacity="0.8" />
                <SvgWaveform x={15} y={13} active={animate && isGameplay} bars={12} gap={5.5} scale={0.82} />
                <rect x="92" y="9" width="8" height="8" rx="2" fill="#ff5233" />
              </g>
            )}

            {/* Left Dynamic Island (rotated cleanly into landscape bezel edge) */}
            <rect x="83" y="220" width="16" height="60" rx="8" fill="#050505" />
            <circle cx="91" cy="270" r="2.5" fill="#182b3a" />

            {/* Landscape Home Indicator */}
            <rect x="258" y="346" width="84" height="3.2" rx="1.6" fill="#f6f4ef" fillOpacity="0.65" />
          </g>

          {/* Subtle glass glint overlay following chassis rotation */}
          <g
            style={{
              transformOrigin: '300px 250px',
              transform: isLandscape ? 'rotate(-90deg)' : 'rotate(0deg)',
              transition: 'transform 760ms cubic-bezier(0.22, 1, 0.36, 1)',
              pointerEvents: 'none',
            }}
          >
            <rect x="194" y="24" width="212" height="452" rx="32" fill="url(#glass-glint)" />
          </g>
        </svg>
      </div>

      {/* Compact manual step selector + pause control */}
      <figcaption className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        <div
          role="tablist"
          aria-label="Product demonstration sequence"
          className="inline-flex flex-wrap items-center justify-center gap-1"
        >
          {STEPS.map((item, i) => {
            const active = i === step
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => jumpToStep(i)}
                className={`press-tactile relative inline-flex min-h-9 items-center overflow-hidden rounded-full px-3 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-ink text-paper'
                    : 'text-graphite hover:bg-paper-warm hover:text-ink'
                }`}
              >
                <span>{item.label}</span>
                {active && animate && (
                  <span
                    key={`p-${cycleKey}`}
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[2px] bg-signal motion-safe:animate-[cycle-progress_6s_linear_forwards]"
                  />
                )}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={playing ? 'Pause animation sequence' : 'Play animation sequence'}
          className="press-tactile grid size-9 place-items-center rounded-full border border-ink/20 bg-paper text-ink hover:bg-ink hover:text-paper"
        >
          <Icon name={playing ? 'pause' : 'play'} size={12} />
        </button>
      </figcaption>
    </figure>
  )
}
