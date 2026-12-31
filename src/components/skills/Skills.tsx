import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { domains, index } from './domains'
const Orbit = lazy(() => import('./Orbit'))
gsap.registerPlugin(ScrollTrigger)
const still = matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Skills() {
  const [active, setActive] = useState(0)
  const [seen, setSeen] = useState(false)
  const [run, setRun] = useState(false)
  const root = useRef<HTMLElement>(null), panel = useRef<HTMLDivElement>(null)
  const d = domains[active]
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { setRun(e.isIntersecting); if (e.isIntersecting) setSeen(true) }, { rootMargin: '100px' })
    o.observe(root.current!)
    const c = gsap.context(() => {
      if (!still) gsap.utils.toArray<HTMLElement>('.reveal').forEach(el => gsap.from(el, { y: 32, opacity: 0, duration: .7, scrollTrigger: { trigger: el, start: 'top 90%' } }))
    }, root)
    return () => { o.disconnect(); c.revert() }
  }, [])
  useEffect(() => { if (!still) gsap.fromTo(panel.current, { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: .35 }) }, [active])
  return (
    <section id="skills" ref={root} className="py-24 scroll-mt-16">
      <header className="reveal mb-12">
        <p className="mono text-xs text-[#55D8FF] mb-3">02 / TECHNOLOGY ECOSYSTEM</p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Six domains.<br /><span className="text-slate-500">One delivery system.</span></h2>
      </header>
      <div className="grid lg:grid-cols-[1.7fr_1fr] gap-10 items-center">
        <div className="min-w-0">
          <div className="h-[340px] md:h-[500px]">{seen && <Suspense fallback={<p className="mono text-xs">Loading…</p>}><Orbit active={active} select={setActive} run={run} still={still} /></Suspense>}</div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-4">
            {domains.map((x, i) => <button key={x.name} aria-pressed={i === active} onClick={() => setActive(i)} className={`mono text-xs py-2 border-b cursor-pointer ${i === active ? 'border-[#55D8FF] text-white' : 'border-transparent text-slate-400'}`}>0{i + 1} {x.short}</button>)}
          </div>
        </div>
        <div ref={panel} aria-live="polite" className="border-l pl-6 min-h-[380px]" style={{ borderColor: d.color }}>
          <d.Icon size={36} color={d.color} />
          <h3 className="text-2xl font-bold mt-4">{d.name}</h3>
          <p className="text-slate-400 mt-2">{d.text}</p>
          <ul className="grid grid-cols-2 gap-x-4 my-6">{d.tech.map(t => <li key={t} className="mono text-xs py-2 border-b border-white/10 flex items-center gap-2"><d.Icon size={12} color={d.color} />{t}</li>)}</ul>
          <p className="mono text-[11px] text-slate-500">PRACTICAL ASSOCIATION</p>
          <p className="text-sm mt-1">{d.proof}</p>
        </div>
      </div>
      <dl className="reveal mt-20 border-t border-[#168BEA]/40">
        {index.map(([k, v]) => <div key={k} className="grid md:grid-cols-[180px_1fr] gap-2 py-4 border-b border-white/10"><dt className="mono text-xs text-[#55D8FF] uppercase">{k}</dt><dd className="text-slate-300">{v}</dd></div>)}
      </dl>
    </section>
  )
}
