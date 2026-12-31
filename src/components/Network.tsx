import { useEffect, useRef } from 'react'
export default function Network() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, x = c.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let id = 0
    const nodes = Array.from({ length: innerWidth < 640 ? 30 : 65 }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) / 4000, vy: (Math.random() - .5) / 4000 }))
    const size = () => { c.width = innerWidth; c.height = innerHeight; if (still) draw() }
    function draw() {
      x.clearRect(0, 0, c.width, c.height)
      nodes.forEach((n, i) => {
        if (!still) { n.x = (n.x + n.vx + 1) % 1; n.y = (n.y + n.vy + 1) % 1 }
        const px = n.x * c.width, py = n.y * c.height
        x.fillStyle = '#22d3ee66'; x.fillRect(px, py, 2, 2)
        for (const m of nodes.slice(i + 1)) {
          const d = Math.hypot(px - m.x * c.width, py - m.y * c.height)
          if (d < 130) { x.strokeStyle = `rgba(59,130,246,${.18 * (1 - d / 130)})`; x.beginPath(); x.moveTo(px, py); x.lineTo(m.x * c.width, m.y * c.height); x.stroke() }
        }
      })
      if (!still) id = requestAnimationFrame(draw)
    }
    size(); if (!still) draw()
    addEventListener('resize', size)
    return () => { cancelAnimationFrame(id); removeEventListener('resize', size) }
  }, [])
  return <canvas ref={ref} aria-hidden className="fixed inset-0 -z-10" />
}
