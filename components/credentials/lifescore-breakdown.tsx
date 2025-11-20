'use client'

import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

export function LifeScoreBreakdown() {
  const radarData = [
    { category: 'Cognitive Reasoning', score: 78 },
    { category: 'Creativity & Innovation', score: 82 },
    { category: 'Technical Execution', score: 88 },
    { category: 'Collaboration & Leadership', score: 75 },
    { category: 'Real-world Delivery Score', score: 85 },
    { category: 'Consistency Score', score: 80 },
  ]

  const growthData = [
    { month: 'Jan', score: 65 },
    { month: 'Feb', score: 68 },
    { month: 'Mar', score: 72 },
    { month: 'Apr', score: 75 },
    { month: 'May', score: 78 },
    { month: 'Jun', score: 82 },
  ]

  return (
    <div className="space-y-8">
      {/* Radar Chart */}
      <div>
        <h3 className="text-lg font-semibold mb-4">LifeScore Breakdown</h3>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="category" tick={{ fontSize: 12 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#4A6CF7"
                fill="#4A6CF7"
                fillOpacity={0.1}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Growth Over Time */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Growth Over Time</h3>
        <div className="w-full h-64">
          <ResponsiveContainerLine width="100%" height="100%">
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#4A6CF7"
                strokeWidth={2}
                dot={{ fill: '#4A6CF7', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainerLine>
        </div>
      </div>

      <div className="mt-8 p-4 rounded-lg border border-border/50 bg-muted/30">
        <p className="text-sm font-semibold mb-2">Overall Score: 82/100</p>
        <p className="text-xs text-muted-foreground">
          You're scoring in the top 15% of all users. Your strongest areas are Technical Execution and Real-world Delivery.
        </p>
      </div>
    </div>
  )
}
