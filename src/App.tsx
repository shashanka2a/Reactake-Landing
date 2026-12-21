import { useEffect, useRef, useState } from 'react'
import { HeroMobileStage } from './components/HeroMobileStage'
import { BrandMark, Icon } from './components/Icons'
import { MobilePlayground } from './components/MobilePlayground'
import { MobileUseCases } from './components/MobileUseCases'
import { MobileWorkflow } from './components/MobileWorkflow'
import { useInView, useReveal } from './components/MotionPrimitives'
import {
  FAQ_ITEMS,
  HERO_SCENARIOS,
  MOBILE_USE_CASES,
  PLAYGROUND_PRESETS,
  PRICING_PLANS,
} from './data/studio'

const WRAP = 'mx-auto w-full max-w-[1280px] px-5 sm:px-10 xl:px-12'
const BTN_PRIMARY =
  'press-tactile inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-signal px-6 text-sm font-bold text-ink shadow-[0_10px_28px_-12px_rgba(255,82,51,0.75)] hover:bg-signal-hover'
const BTN_SECONDARY =
  'press-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/20 bg-paper px-5 text-sm font-semibold text-ink hover:border-ink/45 hover:bg-paper-warm'

const NAV_LINKS = [
  ['Demo', 'playground'],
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
  const [modalTopic, setModalTopic] = useState<'iOS & Android' | 'iOS' | 'Android' | 'Lifetime Pro'>(
    'iOS & Android',
  )
  const [scrolled, setScrolled] = useState(false)

  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const { ref: heroRef, inView: heroInView } = useInView<HTMLElement>(0.1)
  const pricingReveal = useReveal(0.12)
  const faqReveal = useReveal(0.12)
  const ctaReveal = useReveal(0.14)

  // Live recording timer ticks smoothly when active
  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setTime(prev => (prev + 0.2 >= 48 ? 0 : +(prev + 0.2).toFixed(1)))
    }, 200)
    return () => window.clearInterval(timer)
  }, [playing])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function openDownload(topic: 'iOS & Android' | 'iOS' | 'Android' | 'Lifetime Pro' = 'iOS & Android') {
    triggerRef.current = document.activeElement as HTMLElement | null
    setMenuOpen(false)
    setModalTopic(topic)
    dialogRef.current?.showModal()
  }

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      {/* Compact translucent navigation */}
      <header
        className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled
            ? 'border-b border-ink/12 bg-paper/92 shadow-[0_6px_24px_-18px_rgba(20,20,20,0.35)] backdrop-blur-md'
            : 'border-b border-ink/8 bg-paper'
        }`}
      >
        <div className={`${WRAP} flex min-h-[68px] items-center justify-between gap-4`}>
          <BrandMark />

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="relative flex min-h-11 items-center text-sm font-semibold text-graphite transition-colors hover:text-ink after:absolute after:bottom-2.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openDownload('iOS & Android')}
              className="press-tactile inline-flex min-h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-bold text-paper hover:bg-[#2c2c29]"
            >
              <span>Get the app</span>
              <Icon name="down" size={14} />
            </button>
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen(o => !o)}
              className="press-tactile grid size-10 place-items-center rounded-full border border-ink/20 bg-paper md:hidden"
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={18} />
            </button>
          </div>
        </div>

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
                  className="flex min-h-12 items-center justify-between text-base font-semibold text-ink"
                >
                  <span>{label}</span>
                  <Icon name="arrowUpRight" size={16} className="text-graphite-soft" />
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* HERO — Mobile-first iPhone & Android showcase */}
        <section
          ref={heroRef}
          aria-labelledby="hero-title"
          className="overflow-x-clip bg-paper"
        >
          <div
            className={`${WRAP} grid items-center gap-8 pb-12 pt-8 sm:pt-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-10 lg:pb-16 lg:pt-12`}
          >
            <div>
              {/* Honest native platform eyebrow */}
              <div className="inline-flex items-center gap-2 rounded-full border border-ink/14 bg-paper-warm px-3 py-1.5 motion-safe:animate-[line-rise_420ms_cubic-bezier(0.22,1,0.36,1)]">
                <span className="size-2 rounded-full bg-signal motion-safe:animate-[signal-pulse_1.6s_ease-in-out_infinite]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                  Native app · iOS &amp; Android
                </span>
              </div>

              <h1
                id="hero-title"
                className="mt-5 text-[clamp(3rem,6vw,5.4rem)] font-bold leading-[0.94] tracking-[-0.068em] text-ink motion-safe:animate-[line-rise_580ms_cubic-bezier(0.22,1,0.36,1)]"
              >
                Real reactions.
                <br />
                Right from
                <br />
                your phone<span className="text-signal">.</span>
              </h1>

              <p className="mt-5 max-w-[420px] text-base leading-[1.6] text-graphite sm:text-[18px] motion-safe:animate-[line-rise_720ms_cubic-bezier(0.22,1,0.36,1)]">
                Record your screen and front camera together in one take. Move your facecam, balance your voice and share straight from your pocket.
              </p>

              {/* Honest platform download actions */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5 motion-safe:animate-[line-rise_840ms_cubic-bezier(0.22,1,0.36,1)]">
                <button
                  type="button"
                  onClick={() => openDownload('iOS')}
                  className={BTN_PRIMARY}
                >
                  <Icon name="smartphone" size={16} />
                  <span>App Store</span>
                </button>
                <button
                  type="button"
                  onClick={() => openDownload('Android')}
                  className="press-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-bold text-paper hover:bg-[#2c2c29]"
                >
                  <Icon name="smartphone" size={16} />
                  <span>Google Play</span>
                </button>
                <a href="#playground" className={BTN_SECONDARY}>
                  <Icon name="play" size={14} />
                  <span>Try demo</span>
                </a>
              </div>

              <p className="mt-4 font-mono text-[11px] leading-relaxed text-graphite-soft">
                Store links and supported OS versions will be published at launch. No camera permissions needed for the web demo.
              </p>
            </div>

            {/* Portrait-first multi-phone hero stage */}
            <HeroMobileStage
              scenarios={HERO_SCENARIOS}
              playing={playing}
              onTogglePlay={() => setPlaying(p => !p)}
              inView={heroInView}
              time={time}
            />
          </div>
        </section>

        {/* INTERACTIVE PHONE PLAYGROUND */}
        <MobilePlayground
          presets={PLAYGROUND_PRESETS}
          playing={playing}
          onTogglePlay={() => setPlaying(p => !p)}
          time={time}
        />

        {/* THREE CONNECTED MOBILE WORKFLOW STAGES */}
        <MobileWorkflow
          playing={playing}
          onTogglePlay={() => setPlaying(p => !p)}
          time={time}
        />

        {/* ALTERNATING EVERYDAY MOBILE CREATOR USE CASES */}
        <MobileUseCases cases={MOBILE_USE_CASES} playing={playing} />

        {/* TRANSPARENT PRICING */}
        <section id="pricing" ref={pricingReveal.ref} className="bg-paper py-16 sm:py-22">
          <div className={WRAP} data-reveal={pricingReveal.revealState}>
            <header className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-6 sm:mb-12">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-graphite">
                  Simple pricing
                </p>
                <h2 className="mt-2.5 text-[clamp(2.2rem,4.5vw,3.9rem)] font-bold leading-[0.98] tracking-[-0.06em] text-ink">
                  Start free. Unlock once.
                </h2>
              </div>
              <p className="max-w-sm text-[15px] leading-relaxed text-graphite">
                Transparent options with no surprise monthly renewals.
              </p>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
              {PRICING_PLANS.map(plan => {
                const isFeatured = plan.featured
                return (
                  <article
                    key={plan.id}
                    className={`flex flex-col justify-between rounded-3xl border p-6 sm:p-8 ${
                      isFeatured
                        ? 'border-ink bg-ink text-paper shadow-[0_24px_60px_-28px_rgba(20,20,20,0.48)]'
                        : 'border-ink/15 bg-paper-warm/55 text-ink'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
                            isFeatured
                              ? 'bg-signal text-ink'
                              : 'border border-ink/15 bg-paper text-graphite'
                          }`}
                        >
                          {plan.tag}
                        </span>
                        <span
                          className={`font-mono text-[11px] ${
                            isFeatured ? 'text-ink-muted' : 'text-graphite-soft'
                          }`}
                        >
                          {plan.note}
                        </span>
                      </div>

                      <h3 className="mt-6 text-2xl font-bold tracking-[-0.03em]">{plan.name}</h3>
                      <p className="mt-2 text-[clamp(2.2rem,3.8vw,3.25rem)] font-bold leading-none tracking-[-0.055em]">
                        {plan.price}
                      </p>
                      <p
                        className={`mt-3 text-[15px] leading-relaxed ${
                          isFeatured ? 'text-ink-muted' : 'text-graphite'
                        }`}
                      >
                        {plan.summary}
                      </p>

                      <ul
                        className={`mt-6 grid gap-3 border-t pt-5 ${
                          isFeatured ? 'border-white/12' : 'border-ink/12'
                        }`}
                      >
                        {plan.features.map(item => (
                          <li key={item} className="flex items-start gap-2.5 text-[15px]">
                            <span
                              className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                                isFeatured ? 'bg-signal/20 text-signal-soft' : 'bg-ink/10 text-ink'
                              }`}
                            >
                              <Icon name="check" size={11} strokeWidth={2.4} />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => openDownload(isFeatured ? 'Lifetime Pro' : 'iOS & Android')}
                      className={`mt-7 self-start ${
                        isFeatured
                          ? BTN_PRIMARY
                          : 'press-tactile inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/25 bg-paper px-5 text-sm font-bold text-ink hover:bg-ink hover:text-paper'
                      }`}
                    >
                      <span>{plan.cta}</span>
                      <Icon name="arrow" size={15} />
                    </button>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* COMPACT FAQ */}
        <section ref={faqReveal.ref} className="border-t border-ink/12 bg-paper py-14 sm:py-20">
          <div
            className={`${WRAP} grid gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:gap-12`}
            data-reveal={faqReveal.revealState}
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-graphite">
                FAQ
              </p>
              <h2 className="mt-2.5 text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-tight tracking-[-0.055em] text-ink">
                Good to know.
              </h2>
            </div>

            <div className="divide-y divide-ink/15 border-y border-ink/15">
              {FAQ_ITEMS.map(([question, answer], idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${idx}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex min-h-15 w-full items-center justify-between gap-4 py-3.5 text-left text-base font-semibold text-ink hover:text-graphite"
                    >
                      <span>{question}</span>
                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 border-signal bg-signal text-ink'
                            : 'border-ink/20 text-ink'
                        }`}
                      >
                        <Icon name="plus" size={14} />
                      </span>
                    </button>
                    <div id={`faq-${idx}`} role="region" className="faq-panel" data-open={isOpen}>
                      <div>
                        <p className="max-w-2xl pb-4 pr-6 text-[15px] leading-relaxed text-graphite">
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

        {/* VERMILION DOWNLOAD FINALE */}
        <section ref={ctaReveal.ref} className="relative overflow-hidden bg-signal text-ink">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 dot-matrix-light opacity-30"
          />
          <div
            className={`${WRAP} relative flex flex-wrap items-end justify-between gap-8 py-14 sm:py-20`}
            data-reveal={ctaReveal.revealState}
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink/80">
                iOS &amp; Android
              </p>
              <h2 className="mt-3 max-w-[740px] text-[clamp(2.6rem,6vw,5.4rem)] font-bold leading-[0.92] tracking-[-0.068em]">
                Ready for your next take?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => openDownload('iOS')}
                className="press-tactile inline-flex min-h-12 items-center gap-2.5 rounded-full bg-ink px-6 text-sm font-bold text-paper shadow-lg hover:bg-[#2a2a28]"
              >
                <Icon name="smartphone" size={16} />
                <span>App Store</span>
              </button>
              <button
                type="button"
                onClick={() => openDownload('Android')}
                className="press-tactile inline-flex min-h-12 items-center gap-2.5 rounded-full border border-ink/35 bg-transparent px-6 text-sm font-bold text-ink hover:bg-ink/10"
              >
                <Icon name="smartphone" size={16} />
                <span>Google Play</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Clean mobile-first footer */}
      <footer className="border-t border-ink/12 bg-paper text-ink">
        <div className={`${WRAP} flex flex-wrap items-center justify-between gap-4 py-6`}>
          <div className="flex flex-wrap items-center gap-3">
            <BrandMark compact />
            <p className="text-sm text-graphite">Mobile reaction &amp; screen recording studio.</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm">
            {NAV_LINKS.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="font-medium text-graphite hover:text-ink">
                {label}
              </a>
            ))}
            <a
              href="#top"
              className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:text-signal"
            >
              Top ↑
            </a>
          </div>
        </div>
      </footer>

      {/* Honest launch availability dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => triggerRef.current?.focus()}
        onClick={e => {
          if (e.target === dialogRef.current) dialogRef.current.close()
        }}
        aria-labelledby="download-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-white/15 bg-ink p-6 text-paper shadow-2xl backdrop:bg-black/68 backdrop:backdrop-blur-[2px] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-signal">
              <span className="size-1.5 rounded-full bg-signal" />
              {modalTopic === 'Lifetime Pro' ? 'Pricing preview' : modalTopic}
            </span>
            <h2 id="download-title" className="mt-2 text-2xl font-bold tracking-tight">
              {modalTopic === 'Lifetime Pro'
                ? 'Lifetime Pro details'
                : modalTopic === 'iOS'
                  ? 'Reactake for iOS'
                  : modalTopic === 'Android'
                    ? 'Reactake for Android'
                    : 'Get Reactake'}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={() => dialogRef.current?.close()}
            className="press-tactile grid size-10 shrink-0 place-items-center rounded-full border border-white/18 bg-ink-surface text-paper hover:border-signal hover:text-signal"
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
          {modalTopic === 'Lifetime Pro'
            ? 'Final Lifetime Pro pricing and included features will be announced when the mobile app launches. No subscription is planned.'
            : 'App Store and Google Play download links are not live on this preview site yet. Supported device specs and minimum OS versions will appear with the official listing.'}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <a
            href="#playground"
            onClick={() => dialogRef.current?.close()}
            className={BTN_PRIMARY}
          >
            <span>Try the phone demo</span>
            <Icon name="arrow" size={15} />
          </a>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="press-tactile inline-flex min-h-12 items-center rounded-full border border-white/18 px-5 text-sm font-semibold text-paper hover:bg-white/10"
          >
            Close
          </button>
        </div>
      </dialog>
    </div>
  )
}
