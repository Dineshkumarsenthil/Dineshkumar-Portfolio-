export default function Flow({ steps }: { steps: string[] }) {
  return (
    <svg viewBox={`0 0 ${steps.length * 110 - 20} 56`} className="w-full max-w-lg" role="img" aria-label={`Flow: ${steps.join(' to ')}`}>
      {steps.map((s, i) => (
        <g key={s} transform={`translate(${i * 110} 8)`}>
          {i > 0 && <path className="flow" d="M-20 20H0" stroke="#22d3ee" strokeWidth="2" />}
          <rect width="90" height="40" rx="8" fill="#0d1018" stroke="#3b82f6" />
          <text x="45" y="25" textAnchor="middle" fill="#fff" fontSize="12">{s}</text>
        </g>
      ))}
    </svg>
  )
}
