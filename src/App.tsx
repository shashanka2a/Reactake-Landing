import { useEffect, useRef, useState } from 'react'

const icons: Record<string, string> = {
  arrow: 'M4 12h15m-6-6 6 6-6 6', down: 'M12 3v12m-5-5 5 5 5-5M5 20h14',
  play: 'm9 5 11 7-11 7Z', pause: 'M9 5v14m6-14v14', floating: 'M3 5h18v14H3zM13 11h6v6h-6z',
  split: 'M3 5h18v14H3zM12 5v14', portrait: 'M7 2h10v20H7z', landscape: 'M2 6h20v12H2z',
  layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5', audio: 'M3 10v4m4-8v12m5-16v20m5-16v12m4-8v4',
  import: 'M4 15v5h16v-5M12 16V3m-5 5 5-5 5 5', recovery: 'M3 4v6h6M3 10a9 9 0 1 1 2 8m7-11v5l3 2',
  export: 'M12 3h8v8m0-8L10 13m-2-8H4v15h15v-5', check: 'm5 12 4 4 10-10', plus: 'M5 12h14m-7-7v14',
  menu: 'M4 6h16M4 12h16M4 18h16', close: 'm6 6 12 12M18 6 6 18', screen: 'M3 4h18v13H3zM8 21h8m-4-4v4',
  mic: 'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11v1a7 7 0 0 0 14 0v-1m-7 8v3',
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]} /></svg>
}

function Brand() {
  return <a href="#top" aria-label="Reactake home" className="inline-flex min-h-11 items-center gap-2.5 text-[24px] font-bold tracking-[-.065em]"><span className="grid size-8 place-items-center rounded bg-ink text-paper"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4.5 8V5.5H7M17 5.5h2.5V8m0 8v2.5H17m-10 0H4.5V16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><circle cx="12" cy="12" r="3.2" fill="#ff5233"/></svg></span>Reactake</a>
}

const label = 'font-mono text-xs font-semibold uppercase tracking-[.17em]'
const wrap = 'mx-auto w-full max-w-[1460px] px-5 sm:px-10 xl:px-16'
const primary = 'inline-flex min-h-13 items-center justify-center gap-3 rounded-md bg-signal px-5 text-sm font-bold text-ink transition-colors hover:bg-[#ff795f]'
const secondary = 'inline-flex min-h-13 items-center justify-center gap-2 rounded-md border border-[#c7c3ba] px-4 text-sm font-semibold text-ink transition-colors hover:bg-[#e9e6dd]'
const layouts = [
  { id: 'floating', title: 'Floating facecam', detail: 'Keep your screen in focus and move your reaction out of the way.' },
  { id: 'split', title: 'Split-screen', detail: 'Give the source and your reaction equal room in the frame.' },
] as const
type Layout = typeof layouts[number]['id']
const ratios = [{ value: '16:9', width: 16, height: 9 }, { value: '9:16', width: 9, height: 16 }, { value: '1:1', width: 1, height: 1 }] as const
type Ratio = typeof ratios[number]
type Point = { x: number; y: number }
const corners = [{ name: 'Bottom right', x: 94, y: 90 }, { name: 'Bottom left', x: 6, y: 90 }, { name: 'Top left', x: 6, y: 10 }, { name: 'Top right', x: 94, y: 10 }]
const clamp = (n: number, min = 0, max = 100) => Math.max(min, Math.min(max, n))

function Photo({ face = false, eager = false }: { face?: boolean; eager?: boolean }) {
  const [error, setError] = useState(false)
  return <div className="relative h-full w-full overflow-hidden bg-[#292929]">
    {error ? <div className="grid h-full place-items-center p-1 text-center text-xs text-white">{face ? 'Facecam' : 'Sample footage'}</div> : <img draggable={false} className={`h-full w-full object-cover saturate-[.8] ${face ? 'object-[50%_38%]' : 'object-[50%_57%]'}`} src={face ? '/reactake-facecam.webp' : '/reactake-landscape.webp'} alt={face ? 'Creator reacting in a recording studio' : 'Hiker facing a lake and dramatic mountain peaks'} loading={eager ? 'eager' : 'lazy'} onError={() => setError(true)} />}
  </div>
}

function Wave({ active = false, dense = false }: { active?: boolean; dense?: boolean }) {
  return <div aria-hidden="true" className="flex h-8 items-center gap-[3px] overflow-hidden">{Array.from({ length: dense ? 34 : 21 }, (_, i) => <i key={i} className={`w-[2px] shrink-0 rounded-full bg-current ${active ? 'motion-safe:animate-[meter_1.15s_ease-in-out_infinite_alternate]' : ''}`} style={{ height: `${5 + (i * 37 % 23)}px`, animationDelay: `${-(i % 9) * .13}s` }} />)}</div>
}

function Preview({ layout = 'floating', ratio = ratios[0], size = 28, position = corners[0], onMove, playing = false, time = 12, hero = false, clean = false }: { layout?: Layout; ratio?: Ratio; size?: number; position?: Point; onMove?: (point: Point) => void; playing?: boolean; time?: number; hero?: boolean; clean?: boolean }) {
  const canvas = useRef<HTMLDivElement>(null)
  const drag = useRef<Point | null>(null)
  const [dragging, setDragging] = useState(false)
  const height = size * ratio.width / ratio.height
  const left = position.x / 100 * (100 - size)
  const top = position.y / 100 * (100 - height)
  return <div className={`relative mx-auto w-full ${hero ? 'rotate-[-3deg] rounded-[25px] border border-[#666] bg-ink p-[7px] shadow-[0_16px_0_-8px_#383735] motion-safe:animate-[device_.9s_ease-out] sm:rounded-[38px] sm:p-[10px]' : 'transition-[width] duration-500'}`} style={!hero ? { width: ratio.value === '9:16' ? '32%' : ratio.value === '1:1' ? '56%' : '100%' } : undefined}>
    <div ref={canvas} className={`relative isolate overflow-hidden bg-[#252525] ${hero ? 'aspect-[1.95] rounded-[18px] sm:rounded-[28px]' : 'rounded-sm'}`} style={!hero ? { aspectRatio: `${ratio.width}/${ratio.height}` } : undefined}>
      <div key={layout} className={`absolute inset-0 motion-safe:animate-[appear_.35s_ease-out] ${layout === 'split' ? `grid gap-[2px] ${ratio.value === '9:16' ? 'grid-rows-2' : 'grid-cols-2'}` : ''}`}>
        <Photo eager={hero} />
        {layout === 'split' ? <Photo face /> : <div role={onMove ? 'button' : undefined} tabIndex={onMove ? 0 : undefined} aria-label={onMove ? 'Move facecam with arrow keys' : undefined}
          onKeyDown={e => { const delta: Record<string, Point> = { ArrowLeft: { x: -4, y: 0 }, ArrowRight: { x: 4, y: 0 }, ArrowUp: { x: 0, y: -4 }, ArrowDown: { x: 0, y: 4 } }; if (onMove && delta[e.key]) { e.preventDefault(); onMove({ x: clamp(position.x + delta[e.key].x), y: clamp(position.y + delta[e.key].y) }) } }}
          onPointerDown={e => { if (!onMove || e.button !== 0) return; e.currentTarget.setPointerCapture(e.pointerId); const rect = e.currentTarget.getBoundingClientRect(); drag.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }; setDragging(true) }}
          onPointerMove={e => { if (!drag.current || !canvas.current || !onMove) return; const box = canvas.current.getBoundingClientRect(); onMove({ x: clamp((e.clientX - box.left - drag.current.x) / (box.width * (1 - size / 100)) * 100), y: clamp((e.clientY - box.top - drag.current.y) / (box.height * (1 - height / 100)) * 100) }) }}
          onLostPointerCapture={() => { drag.current = null; setDragging(false) }}
          className={`absolute aspect-square select-none overflow-hidden rounded-[7px] border ${onMove ? 'touch-none cursor-grab border-signal active:cursor-grabbing focus-visible:outline-white' : 'border-paper/65'} ${dragging ? '' : 'transition-[width,left,top] duration-300'}`} style={{ width: `${size}%`, left: `${left}%`, top: `${top}%` }}><Photo face eager={hero} /></div>}
      </div>
      {!clean && <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded bg-ink px-2 py-1 font-mono text-xs text-paper sm:left-5 sm:top-5"><span className={`size-2 rounded-full ${playing ? 'bg-signal motion-safe:animate-[signal_2s_ease-in-out_infinite]' : 'bg-[#aaa]'}`} />{playing ? 'REC' : 'PAUSED'} <span>{timecode(time)}</span></div>}
    </div>
  </div>
}

function timecode(time: number) {
  return `00:${String(time).padStart(2, '0')}`
}

function SectionTitle({ title, copy, dark = false }: { title: string; copy?: string; dark?: boolean }) {
  return <header className="mb-9 max-w-[680px] md:mb-12">
    <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-.065em]">{title}</h2>
    {copy && <p className={`mt-4 max-w-xl text-base leading-relaxed sm:text-lg ${dark ? 'text-[#ccc]' : 'text-graphite'}`}>{copy}</p>}
  </header>
}

function Timeline({ compact = false }: { compact?: boolean }) {
  const [frame, setFrame] = useState(12)
  const [mic, setMic] = useState(75)
  const [source, setSource] = useState(55)
  return <div className="min-w-0 overflow-hidden rounded-lg bg-ink text-paper">
    <div className="flex items-center justify-between border-b border-white/15 px-4 py-3"><span className="text-sm font-semibold">Take 01 / Timeline</span><span className="font-mono text-xs tabular-nums">{timecode(frame)}</span></div>
    <div className="p-3 sm:p-4">
      {!compact && <div className="mb-4 max-w-[300px]"><Preview clean position={{ x: frame * 2, y: 86 }} /></div>}
      <div className="relative grid gap-2">
        {['Screen', 'Facecam', 'Audio'].map((track, i) => <div key={track} className="grid grid-cols-[62px_minmax(0,1fr)] items-center gap-2"><span className="text-sm">{track}</span><div className="relative flex h-9 overflow-hidden rounded-sm bg-[#363632]">{i === 2 ? <div className="px-2 text-[#f0a38f]"><Wave dense /></div> : Array.from({ length: 6 }, (_, j) => <div key={j} className="min-w-0 flex-1 border-r border-ink"><Photo face={i === 1} /></div>)}<span aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-signal" style={{ left: `${frame / 47 * 100}%` }} /></div></div>)}
      </div>
      {!compact && <><input aria-label="Scrub sample timeline" type="range" min="0" max="47" value={frame} onChange={e => setFrame(+e.target.value)} className="h-11 w-full accent-signal" /><div className="grid gap-2 sm:grid-cols-2">{([{ label: 'Mic level', value: mic, set: setMic }, { label: 'Source level', value: source, set: setSource }]).map(track => <label key={track.label} className="min-w-0 rounded border border-white/15 px-3 pt-2 text-sm">{track.label} <span className="float-right tabular-nums">{track.value}%</span><input type="range" min="0" max="100" value={track.value} onChange={e => track.set(+e.target.value)} className="h-11 w-full accent-signal" /><meter aria-label={`${track.label} preview meter`} min={0} max={100} value={track.value} className="mb-2 block h-2 w-full" /></label>)}</div><p className="mt-3 text-sm text-[#bcbcbc]">Sample timeline and level meters · no live audio</p></>}
    </div>
  </div>
}

function Exports({ compact = false }: { compact?: boolean }) {
  const [ratio, setRatio] = useState<Ratio>(ratios[1])
  return <div className={`grid place-items-center gap-3 rounded-lg bg-[#222] p-3 text-paper ${compact ? 'min-h-[178px]' : 'min-h-[330px] sm:min-h-[440px] sm:p-7'}`}>
    <div className={`grid w-full place-items-center ${compact ? 'max-w-[130px]' : 'max-w-[590px]'}`}><Preview clean ratio={ratio} /></div>
    <div role="group" aria-label="Export preview aspect ratio" className="flex flex-wrap justify-center gap-1">{ratios.map(item => <button key={item.value} aria-pressed={ratio.value === item.value} onClick={() => setRatio(item)} className={`min-h-11 min-w-11 rounded px-2 font-mono text-sm ${ratio === item ? 'bg-signal font-bold text-ink' : 'bg-[#393939] hover:bg-[#505050]'}`}>{item.value}</button>)}</div>
  </div>
}
const steps = [
  { icon: 'screen', title: 'Record', copy: 'Start with your screen or an imported clip, then capture your reaction.' },
  { icon: 'floating', title: 'Customise', copy: 'Set the framing, move your facecam and balance the sound.' },
  { icon: 'export', title: 'Export', copy: 'Choose the composition that suits your channel and export your take.' },
]
const cases = [
  ['Reaction creators', 'React to a clip without covering the moment you’re talking about.'],
  ['Gamers', 'Keep the play visible and put your live reaction in the corner.'],
  ['Educators', 'Walk through a screen with your face and voice there for context.'],
  ['Product reviewers', 'Show the interface as you use it and share your first impressions.'],
]
const faqs = [
  ['Which devices can I use?', 'Reactake is designed as a mobile recording studio. Supported devices and minimum OS versions will be listed with the app download.'],
  ['What can I record?', 'The studio is designed for screen recordings, facecam commentary and reactions to imported clips. Some apps and protected content may block screen capture.'],
  ['What happens to my recordings?', 'This website demo uses sample images and doesn’t access your camera, microphone or screen. Check the app’s privacy information before recording or importing sensitive material.'],
  ['Can I use Reactake offline?', 'Offline support for the app hasn’t been confirmed. You can try the layouts on this page without creating an account or granting recording permissions.'],
  ['What export quality can I choose?', 'The playground previews vertical and widescreen framing. Supported resolutions, frame rates and file types will be listed with the app download.'],
]

export default function App() {
  const [layout, setLayout] = useState<Layout>('floating')
  const [size, setSize] = useState(28)
  const [position, setPosition] = useState<Point>(corners[0])
  const [ratio, setRatio] = useState<Ratio>(ratios[0])
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [time, setTime] = useState(12)
  const [menu, setMenu] = useState(false)
  const [downloadTopic, setDownloadTopic] = useState('Reactake')
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const current = layouts.find(item => item.id === layout)!

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setTime(value => (value + 1) % 48), 1000)
    return () => clearInterval(id)
  }, [playing])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('motion-safe:animate-[rise_.55s_ease-out]')
        observer.unobserve(entry.target)
      }
    }), { threshold: .15 })
    document.querySelectorAll('[data-rise]').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  function showDownload(topic = 'Reactake') {
    trigger.current = document.activeElement as HTMLElement
    setMenu(false)
    setDownloadTopic(topic)
    dialog.current?.showModal()
  }

  return <div id="top">
    <header className="relative z-20 border-b border-ink/15 bg-paper text-ink">
      <div className={`${wrap} flex min-h-[74px] items-center justify-between gap-4`}>
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">{[['Features', 'features'], ['How It Works', 'how-it-works'], ['Pricing', 'pricing']].map(([text, id]) => <a key={id} href={`#${id}`} className="flex min-h-11 items-center text-sm font-semibold text-graphite hover:text-ink hover:underline">{text}</a>)}</nav>
        <div className="flex items-center gap-2"><button onClick={() => showDownload()} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-3.5 text-sm font-bold text-paper hover:bg-[#343434]">Download <Icon name="down" size={16} /></button><button aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)} className="grid size-11 place-items-center rounded-md border border-ink/25 md:hidden"><Icon name={menu ? 'close' : 'menu'} /></button></div>
      </div>
      {menu && <nav id="mobile-nav" aria-label="Mobile navigation" className={`${wrap} grid border-t border-ink/15 py-2 md:hidden`}>{[['Features', 'features'], ['How It Works', 'how-it-works'], ['Pricing', 'pricing']].map(([text, id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="flex min-h-11 items-center text-sm">{text}</a>)}</nav>}
    </header>

    <main>
      <section aria-labelledby="hero-title" className="overflow-hidden bg-paper">
        <div className={`${wrap} grid items-center gap-10 pb-12 pt-13 sm:gap-14 lg:min-h-[638px] lg:grid-cols-[.78fr_1.22fr] lg:gap-8 lg:py-20`}>
          <div className="relative z-10 motion-safe:animate-[rise_.65s_ease-out]">
            <p className={`${label} mb-6 text-graphite`}>The mobile reaction studio</p>
            <h1 id="hero-title" className="text-[clamp(3.75rem,7.25vw,8rem)] font-bold leading-[.88] tracking-[-.088em]">Real<br className="hidden lg:block" /> reactions.<br />One take.</h1>
            <p className="mt-6 max-w-[395px] text-base leading-relaxed text-graphite sm:text-lg">Record your screen and your reaction together. Fine-tune the take, then share it your way.</p>
            <div className="mt-8 flex flex-wrap gap-3"><button className={primary} onClick={() => showDownload()}><Icon name="down" size={18} /> Download Reactake</button><a href="#playground" className={secondary}><Icon name="play" size={16} /> Try the demo</a></div>
          </div>

          <figure className="min-w-0"><Preview playing={playing} time={time} hero /><figcaption className="mt-7 flex items-center justify-between gap-3 border-b border-ink/20 pb-2 sm:mt-9"><span className="text-sm font-medium text-graphite">Sample capture · Screen + facecam</span><button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause studio demo' : 'Play studio demo'} className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/25 hover:bg-ink hover:text-paper"><Icon name={playing ? 'pause' : 'play'} size={17} /></button></figcaption></figure>
        </div>
      </section>

      <section id="playground" className="bg-ink text-paper"><div className={`${wrap} py-14 sm:py-20`} data-rise>
        <SectionTitle dark title="Find your frame." copy="Switch the layout, drag the facecam and try a new crop. No camera access needed." />
        <div className="grid overflow-hidden rounded-lg border border-white/20 bg-[#1c1c1c] lg:grid-cols-[minmax(0,1fr)_270px]">
          <div className="min-w-0">
            <div className="flex justify-between border-b border-white/15 px-4 py-3 text-sm"><span>Preview / Take 01</span><span className="font-mono text-xs">{ratio.value}</span></div>
            <div className="grid min-h-[225px] place-items-center bg-[#252525] p-3 sm:min-h-[440px] sm:p-6"><div className="w-full max-w-[790px]"><Preview layout={layout} ratio={ratio} size={size} position={position} onMove={setPosition} playing={playing} time={time} /></div></div>
          </div>
          <div className="border-t border-white/15 p-4 lg:border-l lg:border-t-0">
            <p className="mb-2 text-sm font-semibold">Layout</p>
            <div role="group" aria-label="Preview layout" className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {layouts.map(item => <button key={item.id} aria-pressed={layout === item.id} onClick={() => setLayout(item.id)} className={`flex min-h-11 items-center gap-2 rounded px-2 text-left text-sm font-semibold ${layout === item.id ? 'bg-signal text-ink' : 'bg-[#333] hover:bg-[#444]'}`}><Icon name={item.id} size={16} />{item.title}</button>)}
            </div>
            <p aria-live="polite" className="mt-3 text-sm text-[#ccc]">{current.detail}</p>
            <p className="mb-2 mt-4 text-sm font-semibold">Aspect ratio</p>
            <div role="group" aria-label="Canvas aspect ratio" className="grid grid-cols-3 gap-2">{ratios.map(item => <button key={item.value} aria-pressed={ratio === item} onClick={() => setRatio(item)} className={`min-h-11 rounded font-mono text-sm ${ratio === item ? 'bg-signal text-ink' : 'bg-[#333] hover:bg-[#444]'}`}>{item.value}</button>)}</div>
            <fieldset disabled={layout === 'split'} className="mt-4 border-t border-white/15 pt-4 disabled:opacity-70">
              <label htmlFor="face-size" className="flex justify-between text-sm font-medium">Facecam size <span className="font-mono text-xs">{size}%</span></label>
              <input id="face-size" type="range" min="18" max="44" value={size} onChange={e => setSize(+e.target.value)} className="h-11 w-full accent-signal" />
              <label htmlFor="corner" className="block text-sm font-medium">Facecam position</label>
              <select id="corner" value={corners.findIndex(point => point.x === position.x && point.y === position.y)} onChange={e => { if (+e.target.value >= 0) setPosition(corners[+e.target.value]) }} className="mt-2 min-h-11 w-full rounded border border-white/25 bg-[#282828] px-2 text-sm"><option value={-1} disabled>Custom position</option>{corners.map((point, i) => <option key={point.name} value={i}>{point.name}</option>)}</select>
            </fieldset>
            <button onClick={() => setPlaying(!playing)} className="mt-3 flex min-h-11 items-center gap-2 text-sm font-semibold text-paper hover:underline"><Icon name={playing ? 'pause' : 'play'} size={16} />{playing ? 'Pause demo' : 'Play demo'}</button>
          </div>
        </div>
      </div></section>

      <section id="features" className={wrap} aria-label="Product features">
        {[
          { title: 'Record together.', copy: 'Capture your screen and facecam at the same time on supported devices, or import a clip and record your reaction alongside it.', note: 'If a session is interrupted, you can return to it when recovery is available.', visual: <div className="overflow-hidden rounded-lg bg-[#272727] p-3 text-paper sm:p-6"><div className="mb-3 flex items-center justify-between text-sm"><span className="flex items-center gap-2"><i className="size-2 rounded-full bg-signal" /> Capture monitor</span><span className="font-mono text-xs">{timecode(time)}</span></div><div className="grid aspect-[1.8] grid-cols-[1.65fr_1fr] gap-1"><Photo /><Photo face /></div><div className="mt-3 flex justify-between gap-3 text-sm"><span className="flex items-center gap-2"><Icon name="screen" size={16} /> Screen</span><span className="flex items-center gap-2"><Icon name="floating" size={16} /> Facecam</span></div></div> },
          { title: 'Edit independently.', copy: 'Separate tracks keep your original framing flexible. Reposition the facecam and balance your commentary against the source audio.', note: 'Drag the playhead and try the sample level controls.', visual: <Timeline /> },
          { title: 'Export everywhere.', copy: 'Frame the same take for a vertical feed, a widescreen video or a square post. Switch formats below to see what stays in view.', visual: <Exports /> },
        ].map((feature, i) => <article data-rise key={feature.title} className={`grid gap-7 border-b border-ink/20 py-14 sm:gap-10 sm:py-20 lg:items-start ${i % 2 ? 'lg:grid-cols-[1.35fr_1fr]' : 'lg:grid-cols-[1fr_1.35fr]'}`}>
          <div className={`lg:sticky lg:top-16 ${i % 2 ? 'lg:col-start-2 lg:row-start-1 lg:pl-8' : 'lg:pr-8'}`}><h2 className="text-[clamp(2.6rem,5vw,5.25rem)] font-bold leading-[.94] tracking-[-.077em]">{feature.title}</h2><p className="mt-5 max-w-sm text-base leading-relaxed text-graphite sm:text-lg">{feature.copy}</p>{feature.note && <p className="mt-4 max-w-sm text-sm leading-relaxed text-graphite">{feature.note}</p>}</div>
          <div className={`min-w-0 ${i % 2 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>{feature.visual}</div>
        </article>)}
      </section>

      <section id="how-it-works" className={`${wrap} py-14 sm:py-20`} data-rise>
        <SectionTitle title="From reaction to ready." />
        <ol className="grid gap-7 md:grid-cols-3 md:gap-4">{steps.map((step, i) => <li key={step.title} className="min-w-0"><div className="grid min-h-[190px] items-center rounded-lg bg-[#222] p-2 text-paper"><div className="min-w-0">{i === 0 ? <Preview playing={playing} time={time} /> : i === 1 ? <Timeline compact /> : <Exports compact />}</div></div><div className="mt-4 flex items-center justify-between gap-3"><h3 className="text-2xl font-bold tracking-tight">{step.title}</h3>{i < steps.length - 1 && <span className="hidden md:block"><Icon name="arrow" /></span>}</div><p className="mt-2 max-w-xs text-base leading-relaxed text-graphite">{step.copy}</p></li>)}</ol>
      </section>

      <section className="bg-[#eae7df]"><div className={`${wrap} py-14 sm:py-20`} data-rise>
        <SectionTitle title="Make it your take." />
        <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">{cases.map(([title, copy], i) => <article key={title} className="min-w-0"><div className="grid aspect-[1.55] place-items-center bg-[#242424] p-3"><Preview clean layout={i === 1 || i === 2 ? 'split' : 'floating'} ratio={i === 3 ? ratios[2] : ratios[0]} position={i === 0 ? corners[1] : corners[0]} /></div><h3 className="mt-4 text-xl font-bold tracking-tight">{title}</h3><p className="mt-2 text-sm leading-relaxed text-graphite">{copy}</p></article>)}</div>
      </div></section>

      <section id="pricing" className={`${wrap} py-14 sm:py-20`} data-rise>
        <SectionTitle title="Start free. Go Pro once." />
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { name: 'Free', price: '$0', detail: 'Start with the essentials.', bullets: ['Screen and facecam recording', 'Layout previews and framing controls'] },
            { name: 'Lifetime Pro', price: 'One payment', detail: 'Price and plan details to be announced.', bullets: ['One-time purchase', 'No recurring subscription'] },
          ].map((plan, i) => <article key={plan.name} className="flex flex-col border-t-2 border-ink pt-5"><h3 className="text-base font-bold">{plan.name}</h3><p className="mt-4 text-4xl font-semibold tracking-[-.05em]">{plan.price}</p><p className="mt-2 text-base text-graphite">{plan.detail}</p><ul className="my-6 grid gap-3">{plan.bullets.map(bullet => <li key={bullet} className="flex items-center gap-2 text-sm"><Icon name="check" size={17} />{bullet}</li>)}</ul><button className={`${i ? primary : secondary} mt-auto self-start`} onClick={() => showDownload(i ? 'Lifetime Pro' : 'Reactake')}>{i ? 'Check Pro availability' : 'Get Reactake'}<Icon name="arrow" size={18} /></button></article>)}
        </div>
      </section>

      <section className="border-t border-ink/20 bg-paper">
        <div className={`${wrap} grid gap-3 py-14 sm:py-20 lg:grid-cols-[.75fr_1.25fr]`} data-rise>
          <SectionTitle title="Good to know." />
          <div>{faqs.map(([question, answer]) => <details key={question} className="group border-b border-ink/20"><summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-3 text-base font-semibold [&::-webkit-details-marker]:hidden">{question}<span className="transition-transform group-open:rotate-45"><Icon name="plus" /></span></summary><p className="max-w-xl pb-5 pr-5 text-sm leading-relaxed text-graphite">{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="bg-signal text-ink">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-7 py-14 sm:py-20`} data-rise>
          <h2 className="max-w-[850px] text-[clamp(3.4rem,7.7vw,7.5rem)] font-bold leading-[.89] tracking-[-.085em]">Your next take starts here.</h2>
          <button className="inline-flex min-h-13 items-center gap-3 rounded-md bg-ink px-5 text-sm font-bold text-white hover:bg-[#383838]" onClick={() => showDownload()}><Icon name="down" /> Download Reactake</button>
        </div>
      </section>
    </main>

    <footer className="bg-paper text-ink"><div className={`${wrap} flex flex-wrap items-center justify-between gap-3 py-5`}><Brand /><p className="text-sm text-graphite">The mobile screen recording and reaction studio.</p><a className="flex min-h-11 items-center text-sm hover:underline" href="#top">Back to top ↑</a></div></footer>

    <dialog ref={dialog} onClose={() => trigger.current?.focus()} aria-labelledby="download-title" className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg border border-white/25 bg-ink p-6 text-paper backdrop:bg-black/65 sm:p-8">
      <div className="flex items-start justify-between gap-4"><h2 id="download-title" className="text-2xl font-semibold tracking-tight">{downloadTopic === 'Lifetime Pro' ? 'Lifetime Pro availability' : 'Download Reactake'}</h2><button aria-label="Close download information" className="grid size-11 shrink-0 place-items-center rounded-lg border border-white/25" onClick={() => dialog.current?.close()}><Icon name="close" /></button></div>
      <p className="mt-3 text-base leading-relaxed text-[#ccc]">{downloadTopic === 'Lifetime Pro' ? 'Pricing and purchase details aren’t available on this site yet.' : 'A store link isn’t available on this site yet. You can still try the recording layouts in the browser.'}</p>
      <a className={`${primary} mt-5`} href="#playground" onClick={() => dialog.current?.close()}>Try the playground <Icon name="arrow" size={17} /></a>
    </dialog>
  </div>
}
