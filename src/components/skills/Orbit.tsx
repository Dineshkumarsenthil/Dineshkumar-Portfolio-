import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, Line } from '@react-three/drei'
import * as T from 'three'
import { domains } from './domains'

type Props = { active: number; select: (i: number) => void; run: boolean; still: boolean }
const at = (i: number): [number, number, number] => { const a = (i / 6) * Math.PI * 2; return [Math.cos(a) * 2.7, Math.sin(a) * 1.9, Math.sin(a * 2) * .6] }
const shapes = [<icosahedronGeometry args={[.28, 0]} />, <boxGeometry args={[.4, .4, .4]} />, <dodecahedronGeometry args={[.28]} />, <torusGeometry args={[.23, .08, 8, 24]} />, <octahedronGeometry args={[.32]} />, <tetrahedronGeometry args={[.36]} />]

function Scene({ active, select, still }: Omit<Props, 'run'>) {
  const world = useRef<T.Group>(null), nodes = useRef<(T.Group | null)[]>([]), lines = useRef<any[]>([])
  useFrame(({ clock, pointer }, dt) => {
    if (still) return
    const t = clock.elapsedTime, g = world.current!
    g.rotation.y = T.MathUtils.damp(g.rotation.y, Math.sin(t / 8) * .2 + pointer.x * .2, 3, dt)
    g.rotation.x = T.MathUtils.damp(g.rotation.x, -pointer.y * .12, 3, dt)
    nodes.current.forEach((n, i) => {
      if (!n) return
      n.position.y = at(i)[1] + Math.sin(t + i) * .07
      n.scale.setScalar(T.MathUtils.damp(n.scale.x, i === active ? 1.45 : 1, 6, dt))
    })
    lines.current.forEach(l => { if (l) l.material.dashOffset -= dt * .25 })
  })
  return (
    <group ref={world}>
      <ambientLight intensity={.6} /><pointLight position={[0, 0, 3]} intensity={25} color="#55D8FF" />
      <mesh><icosahedronGeometry args={[.65, 1]} /><meshBasicMaterial color="#168BEA" wireframe /></mesh>
      {[0, .5].map(r => <mesh key={r} rotation={[1.1 + r, r, 0]}><torusGeometry args={[2.7, .006, 8, 120]} /><meshBasicMaterial color="#168BEA" transparent opacity={.3} /></mesh>)}
      {domains.map((d, i) => (
        <group key={d.name}>
          <Line ref={(l: any) => { lines.current[i] = l }} points={[[0, 0, 0], at(i)]} color={d.color} dashed dashSize={.18} gapSize={.1} transparent opacity={i === active ? 1 : .25} />
          <Line points={[at(i), at((i + 1) % 6)]} color="#8aa4c8" transparent opacity={.15} />
          <group ref={n => { nodes.current[i] = n }} position={at(i)}>
            <mesh onPointerOver={() => select(i)} onClick={() => select(i)}>{shapes[i]}<meshStandardMaterial color={d.color} emissive={d.color} emissiveIntensity={i === active ? .8 : .2} flatShading /></mesh>
            <Html center position={[0, -.55, 0]} zIndexRange={[5, 0]}><span aria-hidden className={`mono text-[10px] whitespace-nowrap pointer-events-none ${i === active ? 'text-white' : 'text-slate-400'}`}>{d.short}</span></Html>
          </group>
        </group>
      ))}
    </group>
  )
}
export default function Orbit({ run, ...props }: Props) {
  return (
    <Canvas aria-hidden dpr={[1, 1.5]} frameloop={run && !props.still ? 'always' : 'demand'} camera={{ position: [0, 0, 7], fov: 45 }} style={{ touchAction: 'pan-y' }}
      onCreated={({ camera, size }) => { camera.position.z = Math.max(7.8, 8.5 / (size.width / size.height)) }} fallback={<p>3D view unavailable. Use the domain buttons below.</p>}>
      <Scene {...props} />
    </Canvas>
  )
}
