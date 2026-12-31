import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
const ids = ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact']
export default function Nav() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(i => { const el = document.getElementById(i); if (el) o.observe(el) })
    return () => o.disconnect()
  }, [])
  return (
    <nav className="fixed top-0 inset-x-0 z-20 bg-[#050608]/85 backdrop-blur border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 min-h-16 md:min-h-[76px] flex flex-wrap items-center justify-between text-sm">
        <a href="#home" aria-label="Home" className="mono border border-[#55d8ff]/60 rounded-xl px-2 py-1">D<span className="text-[#168bea]">S</span></a>
        <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <ul className={`${open ? 'flex' : 'hidden'} md:flex w-full md:w-auto flex-col md:flex-row gap-1 md:gap-6`}>
          {ids.map(i => (
            <li key={i} className="relative">
              <a href={`#${i}`} onClick={() => setOpen(false)} className={`block py-2 capitalize ${active === i ? 'text-white' : 'text-gray-400'}`}>{i}</a>
              {active === i && <motion.span layoutId="nav" className="absolute bottom-0 left-0 w-full h-px bg-cyan-400" />}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
