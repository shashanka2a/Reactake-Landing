import { useMemo } from 'react'

export function Waveform({
  bars = 48,
  seed = 1,
  active = false,
  progress,
  gain = 1,
  muted = false,
  tone = 'signal',
  className = '',
  height = 28,
}: {
  bars?: number
  seed?: number
  active?: boolean
  /** 0–1 ratio indicating playhead position for played/unplayed highlight */
  progress?: number
  /** 0–1.4 visual amplitude multiplier */
  gain?: number
  muted?: boolean
  tone?: 'signal' | 'ivory' | 'source'
  className?: string
  height?: number
}) {
  const heights = useMemo(() => {
    const out: number[] = []
    for (let i = 0; i < bars; i++) {
      // Pseudo-organic speech/audio envelope with pauses and peaks
      const x = i / Math.max(1, bars - 1)
      const phrase = Math.abs(Math.sin(x * Math.PI * (3 + (seed % 3)) + seed * 1.1))
      const burst = Math.abs(Math.sin(i * 1.9 + seed * 2.7))
      const micro = ((i * 37 + seed * 13) % 19) / 19
      const pauseDip = Math.sin(x * Math.PI * 5 + seed) > -0.78 ? 1 : 0.24
      const raw = (0.18 + phrase * 0.45 + burst * 0.25 + micro * 0.22) * pauseDip
      out.push(Math.min(1, Math.max(0.12, raw)))
    }
    return out
  }, [bars, seed])

  const playedColor =
    tone === 'signal'
      ? 'bg-signal'
      : tone === 'source'
        ? 'bg-[#e3ddd1]'
        : 'bg-paper'

  const idleColor =
    tone === 'signal'
      ? 'bg-[#ff8a73]/42'
      : tone === 'source'
        ? 'bg-[#c5bfb3]/36'
        : 'bg-paper/35'

  return (
    <div
      aria-hidden="true"
      className={`flex w-full items-center justify-between gap-[2px] overflow-hidden ${muted ? 'opacity-30' : ''} ${className}`}
      style={{ height }}
    >
      {heights.map((amp, i) => {
        const ratio = i / Math.max(1, bars - 1)
        const isPlayed = progress === undefined || ratio <= progress
        const scaled = muted ? 0.14 : Math.min(1, Math.max(0.12, amp * (0.18 + gain * 0.9)))
        const px = Math.max(3, Math.round(scaled * (height - 2)))
        return (
          <span
            key={i}
            className={`min-w-[2px] flex-1 max-w-[3px] rounded-full transition-[height,background-color,opacity] duration-150 ${isPlayed ? playedColor : idleColor} ${
              active && !muted ? 'motion-safe:animate-[meter-bar_1.1s_ease-in-out_infinite]' : ''
            }`}
            style={{
              height: `${px}px`,
              animationDelay: active ? `${-((i * 7 + seed * 3) % 11) * 0.11}s` : undefined,
              animationDuration: active ? `${0.85 + ((i + seed) % 5) * 0.16}s` : undefined,
            }}
          />
        )
      })}
    </div>
  )
}
