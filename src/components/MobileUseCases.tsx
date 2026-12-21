import { type MobileUseCase } from '../data/studio'
import { Icon } from './Icons'
import { MobileCanvas } from './MobileCanvas'
import { useInView, useReveal } from './MotionPrimitives'
import { PhoneFrame } from './PhoneFrame'
import { Waveform } from './Waveform'

function UseCaseRow({
  item,
  reverse,
  playing,
  inView,
}: {
  item: MobileUseCase
  reverse: boolean
  playing: boolean
  inView: boolean
}) {
  const { ref, revealState } = useReveal(0.14)
  const isLandscape = item.orientation === 'landscape'
  const isVoiceOnly = !item.faceSrc

  return (
    <article
      ref={ref}
      data-reveal={revealState}
      className="grid items-center gap-8 border-t border-ink/12 py-12 first:border-t-0 first:pt-0 sm:py-16 lg:grid-cols-2 lg:gap-14"
    >
      {/* Editorial copy */}
      <div className={reverse ? 'lg:order-2' : 'lg:order-1'}>
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-semibold tabular-nums text-signal">
            {item.index}
          </span>
          <span className="h-px w-6 bg-ink/25" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-graphite">
            {item.audience}
          </span>
        </div>

        <h3 className="mt-4 text-[clamp(1.85rem,3.4vw,2.9rem)] font-bold leading-[1.04] tracking-[-0.048em] text-ink">
          {item.headline}
        </h3>
        <p className="mt-3.5 max-w-md text-base leading-relaxed text-graphite">
          {item.copy}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-3 py-1.5 font-mono text-[11px] font-semibold text-ink">
            <Icon
              name={isLandscape ? 'landscape' : 'portrait'}
              size={13}
              className="text-signal"
            />
            <span>{item.benefit}</span>
          </span>
          <span className="text-sm text-graphite-soft">{item.setting}</span>
        </div>
      </div>

      {/* Authentic iOS / Android phone mockup */}
      <div className={`flex justify-center ${reverse ? 'lg:order-1' : 'lg:order-2'}`}>
        <div
          className="w-full"
          style={{ maxWidth: isLandscape ? '480px' : '246px' }}
        >
          <PhoneFrame os={item.os} orientation={item.orientation}>
            {isVoiceOnly ? (
              /* Authentic App Walkthrough voiceover screen with live touch ripple indicator */
              <div className="relative h-full w-full overflow-hidden bg-[#161614]">
                <img
                  src={item.sourceSrc}
                  alt={item.sourceAlt}
                  loading="lazy"
                  className={`h-full w-full object-cover object-center footage-live-a ${
                    !(playing && inView) ? 'footage-paused' : ''
                  }`}
                />
                {/* Live subtle touch-tap highlight ring over slider area */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-[48%] top-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-signal bg-signal/25 size-9 ${
                    playing && inView ? 'motion-safe:animate-[signal-pulse_1.8s_ease-in-out_infinite]' : ''
                  }`}
                />
                {/* Floating voiceover pill (facecam-optional walkthrough) */}
                <div className="absolute inset-x-3 bottom-6 flex items-center justify-between gap-2 rounded-full border border-white/15 bg-ink/86 px-3 py-2 text-paper backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-signal motion-safe:animate-[signal-pulse_1.4s_ease-in-out_infinite]" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em]">
                      Voice only
                    </span>
                  </div>
                  <div className="w-16">
                    <Waveform bars={14} seed={9} active={playing && inView} height={14} tone="signal" />
                  </div>
                </div>
              </div>
            ) : (
              <MobileCanvas
                scene={{
                  id: item.id,
                  sourceSrc: item.sourceSrc,
                  sourceAlt: item.sourceAlt,
                  faceSrc: item.faceSrc!,
                  faceAlt: item.faceAlt ?? item.creatorLabel,
                  tag: item.audience,
                  creatorName: item.creatorLabel,
                  motif: item.motif,
                  facePosition: '50% 30%',
                }}
                layout={item.layout}
                orientation={item.orientation}
                faceSize="m"
                playing={playing}
                active={inView}
                showRecPill={false}
              />
            )}
          </PhoneFrame>
        </div>
      </div>
    </article>
  )
}

export function MobileUseCases({
  cases,
  playing,
}: {
  cases: MobileUseCase[]
  playing: boolean
}) {
  const { ref: sectionRef, inView } = useInView<HTMLElement>(0.08)

  return (
    <section
      id="use-cases"
      ref={sectionRef}
      className="bg-paper-warm py-16 sm:py-22"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-10 xl:px-12">
        <header className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-6 sm:mb-14">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-graphite">
              Made for everyday mobile creators
            </p>
            <h2 className="mt-2.5 text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[0.98] tracking-[-0.06em] text-ink">
              Real rooms. Real reactions.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-graphite">
            No bulky rigs, desk mics or capture cards—just the phone already in your hand.
          </p>
        </header>

        <div>
          {cases.map((item, idx) => (
            <UseCaseRow
              key={item.id}
              item={item}
              reverse={idx % 2 === 1}
              playing={playing}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
