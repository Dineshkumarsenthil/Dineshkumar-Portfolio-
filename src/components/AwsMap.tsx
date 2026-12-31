import { useState } from 'react'
const parts = {
  VPC: 'An isolated virtual network that holds the subnets.', 'Public subnet': 'Has a route to an internet gateway.', 'Private subnet': 'Has no direct inbound route from the internet.',
  EC2: 'Virtual servers placed in subnets.', IAM: 'Controls who and what can call AWS APIs.', S3: 'Regional object storage outside the VPC.',
  CloudWatch: 'Collects metrics, logs and alarms.', EventBridge: 'Routes events such as EC2 state changes to targets.', Lambda: 'Runs recovery code on demand.', SNS: 'Delivers notifications, for example by email.',
}
type K = keyof typeof parts
export default function AwsMap() {
  const [on, setOn] = useState<K>('VPC')
  const b = (k: K) => <button key={k} onClick={() => setOn(k)} onMouseEnter={() => setOn(k)} aria-pressed={on === k} className={`card !p-3 cursor-pointer ${on === k ? '!border-cyan-400' : ''}`}>{k}</button>
  return (
    <>
      <p className="text-gray-400 mb-4">An illustrative reference design. Select a component.</p>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="border border-blue-400/40 rounded-2xl p-4 grid gap-3">{b('VPC')}<div className="grid grid-cols-2 gap-3"><div className="grid gap-2">{b('Public subnet')}{b('EC2')}</div><div className="grid gap-2 content-start">{b('Private subnet')}</div></div></div>
        <div className="grid gap-2"><p className="text-sm text-cyan-400">EC2 → EventBridge → Lambda → EC2</p>{(['EventBridge', 'Lambda', 'SNS', 'CloudWatch', 'IAM', 'S3'] as K[]).map(b)}</div>
      </div>
      <p className="card mt-4" aria-live="polite"><b>{on}:</b> {parts[on]}</p>
    </>
  )
}
