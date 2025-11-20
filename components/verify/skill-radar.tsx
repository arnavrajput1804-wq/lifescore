'use client'

export function SkillRadar() {
  const skills = [
    { label: 'React', score: 95 },
    { label: 'Node.js', score: 88 },
    { label: 'TypeScript', score: 90 },
    { label: 'System Design', score: 78 },
    { label: 'DevOps', score: 72 },
    { label: 'Database', score: 85 },
  ]

  const centerX = 150
  const centerY = 150
  const maxRadius = 120
  const levels = 5

  // Create points for radar
  const points = skills.map((skill, index) => {
    const angle = (index / skills.length) * Math.PI * 2 - Math.PI / 2
    const x = centerX + Math.cos(angle) * maxRadius * (skill.score / 100)
    const y = centerY + Math.sin(angle) * maxRadius * (skill.score / 100)
    return { x, y, ...skill }
  })

  const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z'

  return (
    <div className="flex justify-center">
      <svg width="300" height="300" viewBox="0 0 300 300">
        {/* Background circles */}
        {Array.from({ length: levels }).map((_, i) => {
          const radius = (maxRadius / levels) * (i + 1)
          return (
            <circle
              key={`circle-${i}`}
              cx={centerX}
              cy={centerY}
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-border/50"
            />
          )
        })}

        {/* Axes */}
        {skills.map((_, index) => {
          const angle = (index / skills.length) * Math.PI * 2 - Math.PI / 2
          const x = centerX + Math.cos(angle) * maxRadius
          const y = centerY + Math.sin(angle) * maxRadius
          return (
            <line
              key={`axis-${index}`}
              x1={centerX}
              y1={centerY}
              x2={x}
              y2={y}
              stroke="currentColor"
              strokeWidth="1"
              className="text-border/30"
            />
          )
        })}

        {/* Data polygon */}
        <path
          d={pathData}
          fill="currentColor"
          fillOpacity="0.2"
          stroke="currentColor"
          strokeWidth="2"
          className="text-primary"
        />

        {/* Points */}
        {points.map((point, index) => (
          <circle
            key={`point-${index}`}
            cx={point.x}
            cy={point.y}
            r="3"
            fill="currentColor"
            className="text-primary"
          />
        ))}

        {/* Labels */}
        {points.map((point, index) => {
          const label = point.label
          const angle = (index / skills.length) * Math.PI * 2 - Math.PI / 2
          const labelX = centerX + Math.cos(angle) * (maxRadius + 30)
          const labelY = centerY + Math.sin(angle) * (maxRadius + 30)
          return (
            <text
              key={`label-${index}`}
              x={labelX}
              y={labelY}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-xs font-medium"
              fill="currentColor"
            >
              {label}
            </text>
          )
        })}
      </svg>
    </div>
  )
}
