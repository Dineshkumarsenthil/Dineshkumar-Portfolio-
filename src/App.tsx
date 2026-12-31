import { lazy, MouseEvent, Suspense, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { profile, projects, certifications } from './data'
import Section from './components/Section'
import Flow from './components/Flow'
import Contact from './components/Contact'
import Skills from './components/skills/Skills'
import Network from './components/Network'
import Nav from './components/Nav'
import Pipeline from './components/Pipeline'
import Explorers from './components/Explorers'
import AwsMap from './components/AwsMap'
import { experience } from './data'
const Cloud3D = lazy(() => import('./components/Cloud3D'))

type Repo = { id: number; name: string; html_url: string; description: string | null; language: string | null; fork: boolean; pushed_at: string }
const rise = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: .7 } } }
const magnet = {
  onMouseMove: (e: MouseEvent<HTMLElement>) => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.transform = `translate(${(e.clientX - r.x - r.width / 2) / 8}px,${(e.clientY - r.y - r.height / 2) / 5}px)` },
  onMouseLeave: (e: MouseEvent<HTMLElement>) => { e.currentTarget.style.transform = '' },
}

export default function App() {
  const [tech, setTech] = useState('All')
  const [repos, setRepos] = useState<Repo[]>([])
  const [resume, setResume] = useState(false)
  const { scrollY } = useScroll()
  const drift = useTransform(scrollY, [0, 600], [0, 80])
  useEffect(() => {
    fetch('https://api.github.com/users/Dineshkumarsenthil/repos?sort=pushed&per_page=30')
      .then(r => (r.ok ? r.json() : []))
      .then((d: Repo[]) => setRepos(d.filter(r => !r.fork).slice(0, 6)))
      .catch(() => {})
    fetch('/resume/Dineshkumar_AWS_Resume.pdf', { method: 'HEAD' }).then(r => setResume(r.ok && !!r.headers.get('content-type')?.includes('pdf'))).catch(() => {})
  }, [])
  const tags = ['All', 'AWS', 'Docker', 'Kubernetes', 'Terraform']
  const chips = (all: string[], value: string, set: (v: string) => void) => (
    <div className="flex flex-wrap gap-2 mb-6">{all.map(t => <button key={t} aria-pressed={value === t} onClick={() => set(t)} className={`chip cursor-pointer ${value === t ? 'primary' : ''}`}>{t}</button>)}</div>
  )
  return (
    <>
      <Network /><Nav />
      <main className="max-w-6xl mx-auto px-5">
        <motion.header id="home" style={{ y: drift }} initial="hidden" animate="show" transition={{ staggerChildren: .15 }} className="min-h-svh grid lg:grid-cols-2 gap-6 items-center py-24"><div className="flex flex-col">
          <motion.p variants={rise} className="chip self-start">{profile.location}</motion.p>
          <motion.p variants={rise} className="mono text-[#55d8ff] mt-4 text-lg">{profile.name}</motion.p>
          <motion.h1 variants={rise} className="text-4xl sm:text-6xl font-bold tracking-tight my-3">{profile.title}</motion.h1>
          <motion.p variants={rise} className="text-gray-400 text-lg max-w-xl my-5">Building automated infrastructure, containerized applications and reliable cloud systems.</motion.p>
          <motion.div variants={rise} className="flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn primary" {...magnet}>View Projects</a>
            {resume && <a href="/resume/Dineshkumar_AWS_Resume.pdf" download className="btn" {...magnet}>Download Resume</a>}
            <a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a>{profile.email && <a href={`mailto:${profile.email}`}>Email</a>}
          </motion.div>
          <a href="#about" className="text-xs text-gray-500 mt-8">Scroll ↓ AWS · Terraform · Kubernetes · Docker</a></div>
          <Suspense fallback={<div className="h-[360px]" />}><Cloud3D /></Suspense>
        </motion.header>
        <Section id="about" title="Not just running systems. Understanding them.">
          <div className="grid md:grid-cols-2 gap-10">
            <p className="text-xl text-gray-300">I am an Electronics and Communication Engineering graduate from SNS College of Technology interested in cloud computing, DevOps automation, infrastructure management and modern deployment technologies. I enjoy building practical projects and learning how to automate infrastructure and application delivery.</p>
            <dl className="divide-y divide-white/10">{[['Education', 'B.E. Electronics and Communication Engineering'], ['Graduation', '2025'], ['CGPA', '7.72'], ['Interests', 'Cloud, automation, infrastructure'], ['Learning focus', 'Kubernetes, CI/CD, monitoring']].map(([k, v]) => <div key={k} className="py-3 flex justify-between gap-4"><dt className="text-gray-500">{k}</dt><dd className="text-right">{v}</dd></div>)}</dl>
          </div>
        </Section>
        <Skills />
        <Section id="projects" title="Engineering Projects">
          {chips(tags, tech, setTech)}
          {projects.filter(p => tech === 'All' || p.tech.includes(tech)).map(p => (
            <motion.article key={p.name} whileHover={{ y: -4 }} className="card !p-7 mb-6 grid md:grid-cols-2 gap-8 md:even:[&>div:first-child]:order-2">
              <div>
                <span className="text-xs text-green-400">Code on GitHub</span>
                <h3 className="text-2xl font-bold my-2">{p.name}</h3><p className="text-gray-300 mb-3">{p.problem}</p><details className="mb-4"><summary className="cursor-pointer text-[#55d8ff]">Read case study</summary><dl className="mt-3 grid gap-2">{[['Objective', p.objective], ['Architecture', p.flow.join(' → ')], ['Implementation', p.text], ['Key decision', p.decision]].map(([k, v]) => <div key={k}><dt className="mono text-xs text-gray-500">{k}</dt><dd>{v}</dd></div>)}</dl></details><div className="flex flex-wrap gap-2 mb-4">{p.tech.map(t => <span key={t} className="chip">{t}</span>)}</div>
                {p.repo && <a className="btn" href={p.repo} target="_blank" rel="noreferrer">GitHub repository <ExternalLink size={14} /></a>}
              </div>
              <div className="self-center"><Flow steps={p.flow} /></div>
            </motion.article>
          ))}
        </Section>
        <Section id="architecture" title="Infrastructure architecture"><Pipeline /><h3 className="text-xl mt-12 mb-3">AWS reference layout</h3><AwsMap /><Explorers /></Section>
        <Section id="experience" title="Experience"><div className="border-l border-cyan-400 pl-6 grid gap-8">{experience.map(e => <div key={e.org}><p className="text-cyan-400 text-sm">{e.when}</p><h3 className="text-xl">{e.role}</h3><p className="text-gray-400">{e.org}</p><p className="mono text-xs text-[#55d8ff] mt-1">{e.stack}</p><ul className="list-disc pl-5 mt-2 text-gray-300">{e.duties.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div></Section>
        <Section id="certifications" title="Certifications">
          <div className="grid md:grid-cols-2 gap-4">{certifications.map(c => <div key={c.name} className="card !p-5 hover:[transform:perspective(600px)_rotateX(5deg)] transition-transform">{c.name}<span className="block text-sm text-gray-400">{c.issuer}{c.date && ` · ${c.date}`}</span>{c.link && <a href={c.link} className="block text-sm text-blue-400">View certificate</a>}</div>)}</div>
        </Section>
        <Section id="education" title="Education">
          <div className="border-l border-cyan-400 pl-6"><p className="text-cyan-400">2021 – 2025 · SNS College of Technology, Coimbatore</p><h3 className="text-xl">Bachelor of Engineering, Electronics and Communication Engineering</h3><p className="text-gray-400">CGPA 7.72/10</p></div>
        </Section>
        <Section id="github" title="My work speaks through code.">
          <div className="grid md:grid-cols-3 gap-3">{repos.map(r => <a key={r.id} href={r.html_url} className="card break-words">{r.name}<span className="block text-sm text-gray-400">{r.description}</span><span className="block text-xs text-gray-500">{r.language} · updated {new Date(r.pushed_at).toLocaleDateString()}</span></a>)}</div>
          <a href={profile.github} className="btn mt-4">GitHub profile</a>
        </Section>
        <Section id="contact" title="Let's engineer what's next."><Contact /></Section>
      </main>
    </>
  )
}
