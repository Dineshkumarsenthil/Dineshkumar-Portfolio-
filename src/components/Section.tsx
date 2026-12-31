import { ReactNode, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = gsap.context(() => { gsap.from(ref.current, { y: 32, opacity: 0, duration: .7, scrollTrigger: { trigger: ref.current, start: 'top 90%' } }) })
    return () => c.revert()
  }, [])
  return <section id={id} ref={ref} className="py-16 scroll-mt-20"><h2 className="text-3xl font-bold mb-6">{title}</h2>{children}</section>
}
