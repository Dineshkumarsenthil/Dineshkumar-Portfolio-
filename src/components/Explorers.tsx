import { useState } from 'react'
const flows: Record<string, [string, string][]> = {
  'Self-healing': [['EC2', 'The instance changes to a stopped state.'], ['EventBridge', 'A rule matches the state change.'], ['Lambda', 'The function calls EC2 to start the instance.'], ['EC2 Recovery', 'The instance starts again. SNS notification is a design step, not yet in the linked code.']],
  GitOps: [['Git', 'Holds the desired state and its history.'], ['Argo CD', 'Compares the cluster with Git and synchronizes it.'], ['Kubernetes', 'Applies the Helm release.'], ['Application', 'To roll back, return to an earlier Git revision and sync.']],
  ShopEase: [['Auth API', 'Issues JWTs that other services verify.'], ['Product API', 'Manages the catalog with its own database.'], ['Inventory API', 'Tracks stock with its own database.'], ['MySQL', 'Separate databases, run in containers with Docker Compose.']],
}
export default function Explorers() {
  const [name, setName] = useState('Self-healing')
  const [i, setI] = useState(0)
  return (
    <div className="mt-12">
      <div className="flex flex-wrap gap-2 mb-4">{Object.keys(flows).map(k => <button key={k} aria-pressed={k === name} onClick={() => { setName(k); setI(0) }} className={`chip cursor-pointer ${k === name ? 'primary' : ''}`}>{k}</button>)}</div>
      <ol className="flex flex-col md:flex-row gap-2 md:items-center">
        {flows[name].map(([step], n) => <li key={step} className="flex-1 flex flex-col md:flex-row items-center gap-2">
          {n > 0 && <span aria-hidden className="text-[#55d8ff] rotate-90 md:rotate-0">→</span>}
          <button onClick={() => setI(n)} aria-pressed={i === n} className={`card w-full cursor-pointer ${i === n ? '!border-[#55d8ff]' : ''}`}>{step}</button>
        </li>)}
      </ol>
      <p className="card mt-4" aria-live="polite">{flows[name][i][1]}</p>
    </div>
  )
}
