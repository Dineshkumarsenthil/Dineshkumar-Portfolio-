import { useState } from 'react'
import { Code2, GitBranch, Workflow, Container, Server, Activity } from 'lucide-react'
const steps = [
  ['Developer', Code2, 'Writes application and infrastructure code.'],
  ['GitHub', GitBranch, 'Versions changes and triggers automation.'],
  ['CI/CD', Workflow, 'Builds, tests and delivers, for example with Jenkins.'],
  ['Docker', Container, 'Packages the application as an image.'],
  ['Kubernetes', Workflow, 'Schedules and runs containers.'],
  ['Cloud', Server, 'AWS compute, networking and identity underneath.'],
  ['Monitoring', Activity, 'Prometheus collects metrics and Grafana charts them.'],
] as const
export default function Pipeline() {
  const [on, setOn] = useState(0)
  return (
    <>
      <p className="text-gray-400 mb-6">Illustrative architecture, not a deployed system. Select a stage.</p>
      <ol className="grid md:grid-cols-4 gap-6 md:gap-4">
        {steps.map(([name, Icon], i) => (
          <li key={name} className="relative">
            {i > 0 && <span className={`wire ${i <= on ? 'lit' : ''} ${i % 4 === 0 ? 'md:hidden' : ''}`} />}
            <button onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-pressed={on === i} className={`card w-full flex flex-col items-center gap-2 ${on === i ? '!border-cyan-400' : ''}`}><Icon className="text-blue-400" />{name}</button>
          </li>
        ))}
      </ol>
      <p className="card mt-6" aria-live="polite">{steps[on][2]}</p>
    </>
  )
}
