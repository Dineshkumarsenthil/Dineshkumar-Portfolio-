import { useEffect, useRef, useState } from 'react'
import * as T from 'three'
const nodes = [
  ['EC2', 'Virtual servers that run workloads.'], ['S3', 'Object storage.'], ['Lambda', 'Runs code in response to events.'],
  ['Docker', 'Packages apps into containers.'], ['Kubernetes', 'Orchestrates containers.'], ['Terraform', 'Defines infrastructure as code.'],
]
export default function Cloud3D() {
  const box = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(0)
  const pick = useRef(0); pick.current = on
  const [fail, setFail] = useState(false)
  useEffect(() => {
    const el = box.current!
    let gl: T.WebGLRenderer
    try { gl = new T.WebGLRenderer({ antialias: true, alpha: true }) } catch { setFail(true); return }
    gl.setPixelRatio(Math.min(devicePixelRatio, 2)); el.appendChild(gl.domElement)
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(45, 1, .1, 100), world = new T.Group()
    scene.add(world, new T.AmbientLight(0xffffff, .6))
    const light = new T.PointLight(0x5be7ff, 40); light.position.set(2, 3, 4); scene.add(light)
    const ball = new T.SphereGeometry(1, 24, 16), cube = new T.BoxGeometry(.5, .5, .5), edges = new T.EdgesGeometry(cube)
    const core = new T.MeshStandardMaterial({ color: 0x168bea, emissive: 0x0a3a66, metalness: .4, roughness: .3 })
    for (const [x, y, s] of [[0, 0, .75], [-.75, -.2, .5], [.75, -.2, .55], [.3, .4, .5]]) { const m = new T.Mesh(ball, core); m.position.set(x, y, 0); m.scale.setScalar(s); world.add(m) }
    const tilts = [[1.35, .25], [1.75, -.45], [1.1, .8]]
    const ringGeo = new T.TorusGeometry(2.4, .008, 8, 120), ringMat = new T.MeshBasicMaterial({ color: 0x168bea, transparent: true, opacity: .45 })
    tilts.forEach(([x, y]) => { const r = new T.Mesh(ringGeo, ringMat); r.rotation.set(x, y, 0); world.add(r) })
    const orbit = (a: number, i: number) => new T.Vector3(Math.cos(a) * 2.4, Math.sin(a) * 2.4, 0).applyEuler(new T.Euler(tilts[i % 3][0], tilts[i % 3][1], 0))
    const count = innerWidth < 640 ? 90 : 240
    const pGeo = new T.BufferGeometry().setFromPoints(Array.from({ length: count }, (_, i) => orbit(i * 2.4, i).multiplyScalar(.85 + Math.random() * .4)))
    const pMat = new T.PointsMaterial({ color: 0x55d8ff, size: .025 }), dust = new T.Points(pGeo, pMat); world.add(dust)
    const items = nodes.map((_, i) => {
      const a = i / nodes.length * Math.PI * 2
      const mat = new T.MeshStandardMaterial({ color: 0x101827, metalness: .6 }), lm = new T.LineBasicMaterial({ color: 0x168bea, transparent: true })
      const m = new T.Mesh(cube, mat); m.position.copy(orbit(a, i))
      m.add(new T.LineSegments(edges, lm))
      const g = new T.BufferGeometry().setFromPoints([new T.Vector3(), m.position])
      const dotMat = new T.MeshBasicMaterial({ color: 0x55d8ff }), dot = new T.Mesh(ball, dotMat); dot.scale.setScalar(.05)
      world.add(m, new T.Line(g, lm), dot)
      return { m, lm, g, mat, dotMat, dot, a }
    })
    let hover = -1
    const mouse = { x: 0, y: 0 }, ray = new T.Raycaster()
    const at = (e: PointerEvent) => { const r = el.getBoundingClientRect(); return new T.Vector2((e.clientX - r.x) / r.width * 2 - 1, -((e.clientY - r.y) / r.height * 2 - 1)) }
    const move = (e: PointerEvent) => { const p = at(e); mouse.x = p.x; mouse.y = p.y; ray.setFromCamera(p, cam); const h = ray.intersectObjects(items.map(i => i.m), false)[0]; hover = h ? items.findIndex(i => i.m === h.object) : -1; el.style.cursor = h ? 'pointer' : '' }
    const click = (e: PointerEvent) => { ray.setFromCamera(at(e), cam); const h = ray.intersectObjects(items.map(i => i.m), false)[0]; if (h) setOn(items.findIndex(i => i.m === h.object)) }
    el.addEventListener('pointermove', move); el.addEventListener('pointerdown', click)
    const size = () => { gl.setSize(el.clientWidth, el.clientHeight); cam.aspect = el.clientWidth / el.clientHeight; cam.updateProjectionMatrix() }
    const ro = new ResizeObserver(size); ro.observe(el); size()
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let id = 0, visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(el)
    const tick = (t: number) => {
      id = requestAnimationFrame(tick); if (!visible) return
      if (!still) { world.rotation.y = Math.sin(t / 9000) * .5; dust.rotation.z = t / 30000; }
      cam.position.set(mouse.x * .8, 1.6 + mouse.y * .5 + scrollY / 500, Math.max(7, 6.2 / cam.aspect)); cam.lookAt(0, 0, 0)
      items.forEach((it, i) => {
        if (!still && hover < 0) { it.m.position.copy(orbit(it.a + t / 12000, i)); it.g.setFromPoints([new T.Vector3(), it.m.position]) }
        const lit = pick.current === i || hover === i; it.lm.opacity = lit ? 1 : .25; it.mat.emissive.set(lit ? 0x0c4a80 : 0x000000); if (!still) it.dot.position.copy(it.m.position).multiplyScalar((t / 2500 + i / 6) % 1) })
      gl.render(scene, cam)
    }
    id = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', click)
      items.forEach(i => [i.g, i.mat, i.lm, i.dotMat].forEach(x => x.dispose())); [ball, cube, edges, core, ringGeo, ringMat, pGeo, pMat].forEach(x => x.dispose()); gl.dispose(); gl.domElement.remove()
    }
  }, [])
  return (
    <div className="min-w-0">
      <div ref={box} className="h-[360px] lg:h-[480px]" aria-hidden>{fail && <p className="card">3D view unavailable on this device.</p>}</div>
      <div className="flex flex-wrap gap-2">{nodes.map(([n], i) => <button key={n} onClick={() => setOn(i)} aria-pressed={on === i} className={`chip cursor-pointer ${on === i ? 'primary' : ''}`}>{n}</button>)}</div>
      <p className="text-sm text-gray-400 mt-2" aria-live="polite">{nodes[on][1]}</p>
    </div>
  )
}
