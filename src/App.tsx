import { useEffect, useRef, useState } from 'react'
import { HeroStage } from './components/HeroStage'
import { BrandMark, Icon } from './components/Icons'
import { InteractivePlayground } from './components/InteractivePlayground'
import { useReveal } from './components/MotionPrimitives'
import { StorySection } from './components/StorySection'
import { UseCasesShowcase } from './components/UseCasesShowcase'
import {
  COMPATIBILITY_ITEMS,
  FAQ_ITEMS,
  HERO_SCENES,
  PLAYGROUND_SCENES,
  PRICING_PLANS,
  USE_CASES,
} from './data/studio'

const WRAP = 'mx-auto w-full max-w-[1460px] px-5 sm:px-10 xl:px-16'
const BTN_PRIMARY =
  'press-tactile inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-signal px-5 text-sm font-bold text-ink shadow-[0_8px_24px_-12px_rgba(255,82,51,0.75)] hover:bg-signal-hover'
const BTN_SECONDARY =
  'press-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-ink/20 bg-paper px-5 text-sm font-semibold text-ink hover:border-ink/45 hover:bg-paper-warm'

const NAV_LINKS = [
  ['Playground', 'playground'],
  ['Workflow', 'features'],
  ['Creators', 'use-cases'],
  ['Pricing', 'pricing'],
] as const

export default function App() {
  const [playing, setPlaying] = useState(() =>
    typeof window !== 'undefined'
      ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : true,
  )
  const [time, setTime] = useState(12.4)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [downloadTopic, setDownloadTopic] = useState<'Reactake' | 'Lifetime Pro'>('Reactake')
  const [scrolled, setScrolled] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const playgroundReveal = useReveal(0.1)
  const pricingReveal = useReveal(0.12)
  const faqReveal = useReveal(0.12)
  const ctaReveal = useReveal(0.15)

  // Live studio clock ticks tenths of a second smoothly for timers & progress hairlines
  useEffect(() => {
    if (!playing) return
    const interval = window.setInterval(() => {
      setTime(prev => (prev + 0.2 >= 48 ? 0 : +(prev + 0.2).toFixed(1)))
    }, 200)
    return () => clearInterval(interval)
  }, [playing])

  // Subtle sticky header border elevation after scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function openDownload(topic: 'Reactake' | 'Lifetime Pro' = 'Reactake') {
    triggerRef.current = document.activeElement as HTMLElement | null
    setMenuOpen(false)
    setDownloadTopic(topic)
    dialogRef.current?.showModal()
  }

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      {/* Sticky editorial navigation bar */}
      <header
        className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled
            ? 'border-b border-ink/12 bg-paper/92 shadow-[0_6px_24px_-18px_rgba(20,20,20,0.35)] backdrop-blur-md'
            : 'border-b border-ink/10 bg-paper'
        }`}
      >
        <div className={`${WRAP} flex min-h-[70px] items-center justify-between gap-4`}>
          <BrandMark />

          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="relative flex min-h-11 items-center text-sm font-semibold text-graphite transition-colors hover:text-ink after:absolute after:bottom-2 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openDownload('Reactake')}
              className="press-tactile inline-flex min-h-10 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-bold text-paper hover:bg-[#2c2c29]"
            >
              <span>Download</span>
              <Icon name="down" size={15} />
            </button>
            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen(open => !open)}
              className="press-tactile grid size-10 place-items-center rounded-lg border border-ink/20 bg-paper md:hidden"
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={18} />
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="border-t border-ink/12 bg-paper md:hidden"
          >
            <div className={`${WRAP} grid divide-y divide-ink/10 py-1`}>
              {NAV_LINKS.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center justify-between text-sm font-semibold text-ink"
                >
                  <span>{label}</span>
                  <Icon name="arrowUpRight" size={15} className="text-graphite-soft" />
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* HERO — High-impact device stage cycling 3 real recording formats */}
        <section aria-labelledby="hero-title" className="relative overflow-x-clip bg-paper">
          <div
            className={`${WRAP} grid items-center gap-10 pb-10 pt-8 sm:pt-12 lg:grid-cols-[0.68fr_1.32fr] lg:gap-10 lg:pb-14 lg:pt-14 xl:gap-14`}
          >
            {/* Editorial headline column */}
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper-warm px-3 py-1.5 motion-safe:animate-[line-rise_480ms_cubic-bezier(0.22,1,0.36,1)]">
                <span className="size-2 rounded-full bg-signal motion-safe:animate-[signal-pulse_1.6s_ease-in-out_infinite]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-ink">
                  Mobile reaction studio
                </span>
              </div>

              <h1
                id="hero-title"
                className="mt-5 text-[clamp(3.35rem,6.4vw,6.75rem)] font-bold leading-[0.9] tracking-[-0.078em] text-ink motion-safe:animate-[line-rise_620ms_cubic-bezier(0.22,1,0.36,1)]"
              >
                Real
                <br />
                reactions.
                <br />
                <span className="text-graphite">One take</span>
                <span className="text-signal">.</span>
              </h1>

              <p className="mt-6 max-w-[400px] text-base leading-[1.58] text-graphite sm:text-[18px] motion-safe:animate-[line-rise_760ms_cubic-bezier(0.22,1,0.36,1)]">
                Record your screen and your facecam together. Edit each track independently, then export framed for every feed.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 motion-safe:animate-[line-rise_880ms_cubic-bezier(0.22,1,0.36,1)]">
                <button type="button" className={BTN_PRIMARY} onClick={() => openDownload('Reactake')}>
                  <Icon name="down" size={17} />
                  <span>Download Reactake</span>
                </button>
                <a href="#playground" className={BTN_SECONDARY}>
                  <Icon name="play" size={15} />
                  <span>Try the live demo</span>
                </a>
              </div>
            </div>

            {/* Larger interactive cycling hardware composition */}
            <HeroStage
              scenes={HERO_SCENES}
              playing={playing}
              onTogglePlay={() => setPlaying(p => !p)}
              time={time}
            />
          </div>

          {/* Compact honest compatibility & capability strip */}
          <div className="border-y border-ink/12 bg-paper-warm/70">
            <div
              className={`${WRAP} grid grid-cols-2 divide-y divide-ink/10 sm:divide-y-0 lg:grid-cols-4 lg:divide-x`}
            >
              {COMPATIBILITY_ITEMS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-3 py-4 ${
                    idx > 0 ? 'lg:pl-6' : ''
                  } ${idx % 2 === 1 ? 'pl-4 sm:pl-6' : ''} pr-3`}
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-md border border-ink/15 bg-paper text-ink">
                    <Icon
                      name={
                        idx === 0
                          ? 'smartphone'
                          : idx === 1
                            ? 'screen'
                            : idx === 2
                              ? 'import'
                              : 'sparkles'
                      }
                      size={15}
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                      {item.label}
                    </p>
                    <p className="truncate text-xs text-graphite">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE PLAYGROUND — Dark carbon live recording sandbox */}
        <section id="playground" className="bg-ink py-16 text-paper sm:py-22" ref={playgroundReveal.ref}>
          <div className={WRAP} data-reveal={playgroundReveal.revealState}>
            <header className="mb-9 flex flex-wrap items-end justify-between gap-6 sm:mb-11">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal-soft">
                  Interactive sandbox
                </p>
                <h2 className="mt-3 text-[clamp(2.4rem,4.9vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.068em] text-paper">
                  Find your frame.
                </h2>
              </div>
              <p className="max-w-md text-base leading-relaxed text-ink-muted">
                Switch scenarios, change layouts, drag or resize the facecam right inside the canvas—no camera permissions needed.
              </p>
            </header>

            <InteractivePlayground
              scenes={PLAYGROUND_SCENES}
              playing={playing}
              onTogglePlay={() => setPlaying(p => !p)}
              time={time}
            />
          </div>
        </section>

        {/* COMBINED WORKFLOW + SCROLL-DRIVEN STICKY PRODUCT STORYTELLING */}
        <div id="how-it-works">
          <StorySection
            playing={playing}
            onTogglePlay={() => setPlaying(p => !p)}
            time={time}
          />
        </div>

        {/* IMMERSIVE CREATOR USE CASES — Distinct footage, creators & compositions */}
        <UseCasesShowcase cases={USE_CASES} playing={playing} />

        {/* PRICING — Clear hierarchy & feature differences */}
        <section id="pricing" className="bg-paper py-16 sm:py-22" ref={pricingReveal.ref}>
          <div className={WRAP} data-reveal={pricingReveal.revealState}>
            <header className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 pb-7 sm:mb-12">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-graphite">
                  Simple pricing
                </p>
                <h2 className="mt-3 text-[clamp(2.4rem,4.9vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.068em] text-ink">
                  Start free. Go Pro once.
                </h2>
              </div>
              <p className="max-w-md text-base leading-relaxed text-graphite">
                Try the studio without a subscription. Upgrade once when Lifetime Pro launches—no monthly renewals.
              </p>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
              {PRICING_PLANS.map(plan => {
                const isFeatured = plan.featured
                return (
                  <article
                    key={plan.id}
                    className={`relative flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                      isFeatured
                        ? 'border-ink bg-ink text-paper shadow-[0_24px_60px_-28px_rgba(20,20,20,0.5)]'
                        : 'border-ink/18 bg-paper-warm/50 text-ink'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
                            isFeatured
                              ? 'bg-signal text-ink'
                              : 'border border-ink/15 bg-paper text-graphite'
                          }`}
                        >
                          {plan.tier}
                        </span>
                        <span
                          className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                            isFeatured ? 'text-ink-muted' : 'text-graphite-soft'
                          }`}
                        >
                          {plan.cadence}
                        </span>
                      </div>

                      <h3 className="mt-6 text-2xl font-bold tracking-[-0.03em]">{plan.name}</h3>
                      <p className="mt-2 text-[clamp(2.4rem,4vw,3.5rem)] font-bold leading-none tracking-[-0.06em]">
                        {plan.price}
                      </p>
                      <p
                        className={`mt-3 max-w-md text-sm leading-relaxed sm:text-[15px] ${
                          isFeatured ? 'text-ink-muted' : 'text-graphite'
                        }`}
                      >
                        {plan.summary}
                      </p>

                      <ul
                        className={`mt-7 grid gap-3 border-t pt-6 ${
                          isFeatured ? 'border-white/12' : 'border-ink/12'
                        }`}
                      >
                        {plan.features.map(feature => (
                          <li
                            key={feature.text}
                            className={`flex items-start gap-2.5 text-sm ${
                              !feature.included
                                ? 'text-graphite-soft line-through decoration-ink/25'
                                : isFeatured
                                  ? 'text-paper/95'
                                  : 'text-ink'
                            }`}
                          >
                            <span
                              className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                                !feature.included
                                  ? 'bg-ink/8 text-graphite-soft'
                                  : isFeatured
                                    ? 'bg-signal/20 text-signal-soft'
                                    : 'bg-ink/10 text-ink'
                              }`}
                            >
                              <Icon
                                name={feature.included ? 'check' : 'close'}
                                size={11}
                                strokeWidth={2.3}
                              />
                            </span>
                            <span>{feature.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => openDownload(isFeatured ? 'Lifetime Pro' : 'Reactake')}
                      className={`mt-8 self-start ${
                        isFeatured
                          ? BTN_PRIMARY
                          : 'press-tactile inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-ink/25 bg-paper px-5 text-sm font-bold text-ink hover:bg-ink hover:text-paper'
                      }`}
                    >
                      <span>{plan.cta}</span>
                      <Icon name="arrow" size={16} />
                    </button>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* FAQ — Smooth animated accordion */}
        <section className="border-t border-ink/12 bg-paper py-16 sm:py-22" ref={faqReveal.ref}>
          <div
            className={`${WRAP} grid gap-8 lg:grid-cols-[0.62fr_1.38fr] lg:gap-14`}
            data-reveal={faqReveal.revealState}
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-graphite">
                FAQ
              </p>
              <h2 className="mt-3 text-[clamp(2.2rem,4vw,3.6rem)] font-bold leading-[0.98] tracking-[-0.06em] text-ink">
                Good to know.
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-graphite">
                Honest details about capture compatibility, browser preview privacy and launch specs.
              </p>
            </div>

            <div className="divide-y divide-ink/15 border-y border-ink/15">
              {FAQ_ITEMS.map(([question, answer], idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-ink transition-colors hover:text-graphite sm:text-[17px]"
                    >
                      <span>{question}</span>
                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 border-signal bg-signal text-ink'
                            : 'border-ink/20 text-ink'
                        }`}
                      >
                        <Icon name="plus" size={15} />
                      </span>
                    </button>
                    <div
                      id={`faq-panel-${idx}`}
                      role="region"
                      className="faq-panel"
                      data-open={isOpen}
                    >
                      <div>
                        <p className="max-w-2xl pb-5 pr-6 text-sm leading-relaxed text-graphite sm:text-[15px]">
                          {answer}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* VERMILION FINALE BANNER */}
        <section className="relative overflow-hidden bg-signal text-ink" ref={ctaReveal.ref}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 dot-matrix-light opacity-35"
          />
          <div
            className={`${WRAP} relative flex flex-wrap items-end justify-between gap-8 py-16 sm:py-22`}
            data-reveal={ctaReveal.revealState}
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink/80">
                Ready when you are
              </p>
              <h2 className="mt-4 max-w-[820px] text-[clamp(3.1rem,7.2vw,6.8rem)] font-bold leading-[0.89] tracking-[-0.078em]">
                Your next take starts here.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openDownload('Reactake')}
                className="press-tactile inline-flex min-h-13 items-center gap-3 rounded-lg bg-ink px-6 text-sm font-bold text-paper shadow-xl hover:bg-[#2a2a28]"
              >
                <Icon name="down" size={17} />
                <span>Download Reactake</span>
              </button>
              <a
                href="#playground"
                className="press-tactile inline-flex min-h-13 items-center gap-2 rounded-lg border border-ink/35 bg-transparent px-5 text-sm font-bold text-ink hover:bg-ink/10"
              >
                <Icon name="play" size={15} />
                <span>Revisit sandbox</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-ink/12 bg-paper text-ink">
        <div className={`${WRAP} flex flex-wrap items-center justify-between gap-5 py-7`}>
          <div className="flex flex-wrap items-center gap-4">
            <BrandMark compact />
            <span className="hidden h-4 w-px bg-ink/15 sm:block" />
            <p className="text-sm text-graphite">
              Mobile screen recording &amp; reaction studio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            {NAV_LINKS.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="font-medium text-graphite hover:text-ink">
                {label}
              </a>
            ))}
            <a
              href="#top"
              className="inline-flex min-h-10 items-center font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:text-signal"
            >
              Top ↑
            </a>
          </div>
        </div>
      </footer>

      {/* Native Download / Availability Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => triggerRef.current?.focus()}
        onClick={e => {
          if (e.target === dialogRef.current) dialogRef.current.close()
        }}
        aria-labelledby="download-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-white/15 bg-ink p-6 text-paper shadow-2xl backdrop:bg-black/68 backdrop:backdrop-blur-[2px] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-signal">
              <span className="size-1.5 rounded-full bg-signal" />
              {downloadTopic === 'Lifetime Pro' ? 'Pro access' : 'App download'}
            </span>
            <h2 id="download-title" className="mt-2 text-2xl font-bold tracking-tight">
              {downloadTopic === 'Lifetime Pro' ? 'Lifetime Pro availability' : 'Get Reactake'}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close download modal"
            onClick={() => dialogRef.current?.close()}
            className="press-tactile grid size-10 shrink-0 place-items-center rounded-lg border border-white/18 bg-ink-surface text-paper hover:border-signal hover:text-signal"
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
          {downloadTopic === 'Lifetime Pro'
            ? 'Final pricing, included extras and purchase links will be published with the app launch. No recurring subscription is planned.'
            : 'Store download links aren’t published on this preview site yet. Meanwhile, every layout, timeline and reframing control is live right here in your browser.'}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <a
            href="#playground"
            onClick={() => dialogRef.current?.close()}
            className={BTN_PRIMARY}
          >
            <span>Open live sandbox</span>
            <Icon name="arrow" size={16} />
          </a>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="press-tactile inline-flex min-h-12 items-center justify-center rounded-lg border border-white/18 px-4 text-sm font-semibold text-paper hover:bg-white/10"
          >
            Close
          </button>
        </div>
      </dialog>
    </div>
  )
}
