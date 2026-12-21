export type IconName =
  | 'arrow'
  | 'arrowUpRight'
  | 'down'
  | 'play'
  | 'pause'
  | 'floating'
  | 'split'
  | 'spotlight'
  | 'portrait'
  | 'landscape'
  | 'square'
  | 'layers'
  | 'audio'
  | 'volume'
  | 'volumeOff'
  | 'import'
  | 'recovery'
  | 'export'
  | 'check'
  | 'plus'
  | 'menu'
  | 'close'
  | 'screen'
  | 'mic'
  | 'micOff'
  | 'gamepad'
  | 'video'
  | 'app'
  | 'shield'
  | 'grid'
  | 'sparkles'
  | 'circle'
  | 'rounded'
  | 'rotate'
  | 'smartphone'
  | 'headphones'
  | 'reset'

const PATHS: Record<IconName, string> = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  arrowUpRight: 'M7 17 17 7m0 0H8m9 0v9',
  down: 'M12 3v12m-5-5 5 5 5-5M5 20h14',
  play: 'm8 5.5 11 6.5-11 6.5Z',
  pause: 'M8.5 5v14m7-14v14',
  floating: 'M3 5h18v14H3zM12.5 10.5h6v6h-6z',
  split: 'M3 5h18v14H3zM12 5v14',
  spotlight: 'M3 5h18v14H3zM15 5v14M6 15h6',
  portrait: 'M7 2.5h10v19H7z',
  landscape: 'M2.5 6.5h19v11h-19z',
  square: 'M4.5 4.5h15v15h-15z',
  layers: 'm12 3.5 9 4.8-9 4.8-9-4.8 9-4.8ZM3.5 12l8.5 4.6 8.5-4.6M3.5 16l8.5 4.6 8.5-4.6',
  audio: 'M3 10v4m4-8v12m5-15v18m5-14v10m4-6v4',
  volume: 'M11 5 6 9H3v6h3l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7m2.8-9.8a9 9 0 0 1 0 12.6',
  volumeOff: 'M11 5 6 9H3v6h3l5 4V5Zm11 4-6 6m0-6 6 6',
  import: 'M4 15.5V20h16v-4.5M12 15.5V3.5m-4.5 4.5 4.5-4.5 4.5 4.5',
  recovery: 'M3.5 4.5v5.5H9M3.5 10a8.5 8.5 0 1 1 1.9 7.2M12 7.5v4.8l3.2 1.9',
  export: 'M13.5 3.5h7v7m0-7-10.5 10.5M9.5 5.5H4v14.5h14.5v-5.5',
  check: 'm5 12.5 4.2 4.2L19 7',
  plus: 'M5 12h14m-7-7v14',
  menu: 'M4 6.5h16M4 12h16M4 17.5h16',
  close: 'm6 6 12 12M18 6 6 18',
  screen: 'M3 4h18v12.5H3zM8 20.5h8m-4-4v4',
  mic: 'M9 5.5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5.5 11.5v.5a6.5 6.5 0 0 0 13 0v-.5M12 18.5v3',
  micOff: 'M3 3l18 18M9 9v2.5a3 3 0 0 0 5.1 2.1M15 9.5V5.5a3 3 0 0 0-5.9-.8M5.5 11.5v.5a6.5 6.5 0 0 0 10.5 5.1M12 18.5v3',
  gamepad: 'M6.5 8h11a4 4 0 0 1 3.8 5.2l-.9 3a2.6 2.6 0 0 1-4.3 1l-2.3-2.2H10.2l-2.3 2.2a2.6 2.6 0 0 1-4.3-1l-.9-3A4 4 0 0 1 6.5 8ZM8 10.5v3M6.5 12h3M15.8 11.2h.01M17.5 12.9h.01',
  video: 'M3.5 6.5h12.5v11H3.5zM16 10l4.5-2.5v9L16 14',
  app: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  shield: 'M12 3 4.5 6v5.5c0 4.8 3.2 8.7 7.5 10 4.3-1.3 7.5-5.2 7.5-10V6L12 3Zm-3 9.2 2.1 2.1 4.1-4.3',
  grid: 'M3.5 8.5h17M3.5 15.5h17M8.5 3.5v17M15.5 3.5v17',
  sparkles: 'm12 3.5 1.8 5.2 5.2 1.8-5.2 1.8-1.8 5.2-1.8-5.2-5.2-1.8 5.2-1.8L12 3.5Z',
  circle: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z',
  rounded: 'M5.5 5.5h13v13h-13z',
  rotate: 'M3.5 12a8.5 8.5 0 1 0 2.5-6M3.5 5.5v4.5H8',
  smartphone: 'M7 2.5h10a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20V4A1.5 1.5 0 0 1 7 2.5Zm5 16h.01',
  headphones: 'M4.5 13v-1.5a7.5 7.5 0 0 1 15 0V13M4.5 13a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2H4v-6.5h.5Zm15 0a2 2 0 0 0-2 2v2.5a2 2 0 0 0 2 2h.5v-6.5h-.5Z',
  reset: 'M4 12a8 8 0 1 1 2.3 5.7M4 16v-4h4',
}

export function Icon({
  name,
  size = 18,
  className = '',
  strokeWidth = 1.65,
}: {
  name: IconName
  size?: number
  className?: string
  strokeWidth?: number
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}

export function BrandMark({ inverse = false, compact = false }: { inverse?: boolean; compact?: boolean }) {
  return (
    <a
      href="#top"
      aria-label="Reactake home"
      className={`group inline-flex min-h-11 items-center gap-2.5 font-bold tracking-[-0.06em] ${compact ? 'text-[20px]' : 'text-[23px]'} ${inverse ? 'text-paper' : 'text-ink'}`}
    >
      <span
        className={`grid size-8 place-items-center rounded-[7px] transition-transform duration-200 group-hover:scale-[1.04] ${inverse ? 'bg-paper text-ink' : 'bg-ink text-paper'}`}
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M4.5 8.5V5.5H7.5M16.5 5.5H19.5V8.5M19.5 15.5V18.5H16.5M7.5 18.5H4.5V15.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle
            cx="12"
            cy="12"
            r="3.2"
            fill="#ff5233"
            className="transition-transform duration-300 origin-center group-hover:scale-110"
          />
        </svg>
      </span>
      <span>Reactake</span>
    </a>
  )
}
