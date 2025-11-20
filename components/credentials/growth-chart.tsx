'use client'

export function GrowthChart() {
  const data = [
    { month: 'Jun', score: 65 },
    { month: 'Jul', score: 68 },
    { month: 'Aug', score: 72 },
    { month: 'Sep', score: 75 },
    { month: 'Oct', score: 76 },
    { month: 'Nov', score: 79 },
    { month: 'Dec', score: 80 },
    { month: 'Jan', score: 82 },
  ]

  const minScore = Math.min(...data.map(d => d.score))
  const maxScore = Math.max(...data.map(d => d.score))
  const range = maxScore - minScore

  const height = 300
  const padding = 40
  const chartHeight = height - padding * 2
  const chartWidth = 400

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (chartWidth - padding * 2)
    const y = height - padding - ((d.score - minScore) / range) * chartHeight
    return { x, y, score: d.score, month: d.month }
  })

  const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const areaPathData = pathData + ` L ${points[points.length - 1].x} ${height - padding} L ${padding} ${height - padding} Z`

  return (
    <div className="space-y-6">
      <svg width="100%" height={height} viewBox={`0 0 500 ${height}`} className="overflow-visible">
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((_, i) => {
          const y = padding + (i / 4) * (height - padding * 2)
          return (
            <line
              key={`gridline-${i}`}
              x1={padding}
              y1={y}
              x2={chartWidth + padding}
              y2={y}
              stroke="currentColor"
              strokeWidth="1"
              className="text-border/30"
              strokeDasharray="4"
            />
          )
        })}

        {/* Axis */}
        <line
          x1={padding}
          y1={height - padding}
          x2={chartWidth + padding}
          y2={height - padding}
          stroke="currentColor"
          strokeWidth="2"
          className="text-border"
        />
        <line
          x1={padding}
          y1={padding}
          x2={padding}
          y2={height - padding}
          stroke="currentColor"
          strokeWidth="2"
          className="text-border"
        />

        {/* Area */}
        <path
          d={areaPathData}
          fill="currentColor"
          fillOpacity="0.1"
          className="text-primary"
        />

        {/* Line */}
        <path
          d={pathData}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-primary"
        />

        {/* Points and labels */}
        {points.map((p, i) => (
          <g key={`point-${i}`}>
            <circle cx={p.x} cy={p.y} r="3" fill="currentColor" className="text-primary" />
            <text
              x={p.x}
              y={height - padding + 20}
              textAnchor="middle"
              className="text-xs fill-muted-foreground"
            >
              {p.month}
            </text>
            <text
              x={p.x}
              y={p.y - 10}
              textAnchor="middle"
              className="text-xs font-semibold fill-primary"
            >
              {p.score}
            </text>
          </g>
        ))}
      </svg>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg border border-border/50 bg-muted/30">
          <p className="text-xs text-muted-foreground mb-1">Starting Score</p>
          <p className="text-2xl font-bold">65</p>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-muted/30">
          <p className="text-xs text-muted-foreground mb-1">Current Score</p>
          <p className="text-2xl font-bold text-primary">82</p>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-muted/30">
          <p className="text-xs text-muted-foreground mb-1">Improvement</p>
          <p className="text-2xl font-bold text-green-600">+17 pts</p>
        </div>
      </div>
    </div>
  )
}
