import { type ReactNode } from 'react'

export type DeviceOS = 'ios' | 'android'
export type DeviceOrientation = 'portrait' | 'landscape'

/** Crisp realistic iPhone (Dynamic Island) & Android (punch-hole) mobile hardware mockup */
export function PhoneFrame({
  os = 'ios',
  orientation = 'portrait',
  showStatusBar = true,
  showHomeIndicator = true,
  statusTone = 'light',
  className = '',
  innerClassName = '',
  screenStyle,
  children,
}: {
  os?: DeviceOS
  orientation?: DeviceOrientation
  showStatusBar?: boolean
  showHomeIndicator?: boolean
  statusTone?: 'light' | 'dark'
  className?: string
  innerClassName?: string
  screenStyle?: React.CSSProperties
  children: ReactNode
}) {
  const isLandscape = orientation === 'landscape'
  const isAndroid = os === 'android'
  const fg = statusTone === 'dark' ? 'text-ink' : 'text-paper'

  return (
    <div
      className={`relative mx-auto select-none transition-[max-width,aspect-ratio,border-radius,padding] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
    >
      {/* Subtle machined side hardware buttons (power & volume) */}
      {!isLandscape ? (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[2px] top-[18%] h-[7%] w-[2.5px] rounded-l-sm bg-[#4f4d48]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[2px] top-[28%] h-[10%] w-[2.5px] rounded-l-sm bg-[#4f4d48]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[2px] top-[25%] h-[12%] w-[2.5px] rounded-r-sm bg-[#4f4d48]"
          />
        </>
      ) : (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[2px] left-[22%] h-[2.5px] w-[9%] rounded-t-sm bg-[#4f4d48]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[2px] left-[26%] h-[2.5px] w-[12%] rounded-b-sm bg-[#4f4d48]"
          />
        </>
      )}

      {/* Outer chassis */}
      <div
        className={`relative h-full w-full border-[1.5px] bg-[#10100f] shadow-[0_28px_65px_-24px_rgba(20,20,20,0.52),0_4px_12px_rgba(0,0,0,0.22),inset_0_0_0_1px_rgba(255,255,255,0.12)] transition-[border-radius,padding] duration-500 ${
          isAndroid
            ? 'border-[#3e3d39] rounded-[28px] p-[7px] sm:rounded-[32px] sm:p-[8px]'
            : 'border-[#4c4a45] rounded-[38px] p-[8px] sm:rounded-[44px] sm:p-[10px]'
        }`}
      >
        {/* Inner screen glass */}
        <div
          className={`relative h-full w-full overflow-hidden bg-[#191917] transition-[border-radius] duration-500 ${
            isAndroid
              ? 'rounded-[21px] sm:rounded-[25px]'
              : 'rounded-[30px] sm:rounded-[35px]'
          } ${innerClassName}`}
          style={{
            aspectRatio: isLandscape ? '19.5 / 9' : '9 / 19.2',
            ...screenStyle,
          }}
        >
          {/* App screen content */}
          <div className="relative h-full w-full">{children}</div>

          {/* Authentic status bar (portrait) */}
          {showStatusBar && !isLandscape && (
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 pt-2.5 text-[10px] font-semibold tracking-tight ${fg}`}
            >
              <span className="tabular-nums drop-shadow-sm">9:41</span>
              <span className="flex items-center gap-1 drop-shadow-sm">
                {/* Cellular signal bars */}
                <svg width="13" height="9" viewBox="0 0 13 9" fill="currentColor">
                  <rect x="0" y="6" width="2" height="3" rx="0.5" />
                  <rect x="3.5" y="4" width="2" height="5" rx="0.5" />
                  <rect x="7" y="2" width="2" height="7" rx="0.5" />
                  <rect x="10.5" y="0" width="2" height="9" rx="0.5" opacity="0.9" />
                </svg>
                {/* Battery pill */}
                <svg width="18" height="9" viewBox="0 0 18 9" fill="none">
                  <rect x="0.5" y="0.75" width="14" height="7.5" rx="2" stroke="currentColor" strokeOpacity="0.75" />
                  <rect x="2" y="2.2" width="9.8" height="4.6" rx="1" fill="currentColor" />
                  <rect x="15.5" y="2.8" width="1.5" height="3.4" rx="0.6" fill="currentColor" opacity="0.6" />
                </svg>
              </span>
            </div>
          )}

          {/* Camera cutout: Dynamic Island (iOS) or Punch-hole (Android) */}
          {!isLandscape ? (
            isAndroid ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[9px] z-30 size-[10px] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/15"
              >
                <span className="absolute left-[3px] top-[3px] size-[3px] rounded-full bg-[#1e3142]" />
              </span>
            ) : (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[8px] z-30 h-[18px] w-[66px] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10"
              >
                <span className="absolute right-[7px] top-1/2 size-[6px] -translate-y-1/2 rounded-full bg-[#182c3a]" />
              </span>
            )
          ) : isAndroid ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[10px] top-1/2 z-30 size-[10px] -translate-y-1/2 rounded-full bg-black ring-1 ring-white/15"
            />
          ) : (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[9px] top-1/2 z-30 h-[58px] w-[16px] -translate-y-1/2 rounded-full bg-black ring-1 ring-white/10"
            >
              <span className="absolute bottom-[7px] left-1/2 size-[5px] -translate-x-1/2 rounded-full bg-[#182c3a]" />
            </span>
          )}

          {/* Subtle glass diagonal sheen */}
          <div aria-hidden="true" className="glass-sheen pointer-events-none absolute inset-0 z-20" />

          {/* Bottom iOS Home Indicator / Android Gesture Pill */}
          {showHomeIndicator && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-[6px] left-1/2 z-30 -translate-x-1/2 rounded-full ${
                statusTone === 'dark' ? 'bg-ink/35' : 'bg-paper/65'
              } ${isAndroid ? 'h-[3px] w-[68px]' : 'h-[3.5px] w-[96px]'}`}
            />
          )}
        </div>
      </div>
    </div>
  )
}
