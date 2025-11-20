'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { LifeScoreRing } from '@/components/dashboard/lifescore-ring'
import { PortfolioCard } from '@/components/dashboard/portfolio-card'
import { EndorsementCard } from '@/components/dashboard/endorsement-card'
import { Zap, Plus, Award } from 'lucide-react'
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts'

export function DashboardContent() {
  return (
    <div className="space-y-8 max-w-7xl">
      {/* Welcome Section with Quick Stats */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back, John</h1>
          <p className="text-muted-foreground">You're progressing well on your skill journey</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-center p-4 rounded-lg bg-primary/5 border border-primary/20">
            <div className="text-2xl font-bold text-primary">847</div>
            <div className="text-xs text-muted-foreground">LifeScore</div>
          </div>
          <div className="text-center p-4 rounded-lg bg-green-500/5 border border-green-500/20">
            <div className="text-2xl font-bold text-green-600">+23</div>
            <div className="text-xs text-muted-foreground">This Month</div>
          </div>
          <div className="text-center p-4 rounded-lg bg-blue-500/5 border border-blue-500/20">
            <div className="text-2xl font-bold text-blue-600">Top 8%</div>
            <div className="text-xs text-muted-foreground">Global Rank</div>
          </div>
        </div>
      </div>

      {/* Activity Feed & Notifications */}
      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          {/* Top Cards Grid */}
          <div className="grid md:grid-cols-3 gap-6">
        {/* LifeScore Card */}
        <Card className="card-soft p-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Your LifeScore</h2>
            <Award className="h-5 w-5 text-primary" />
          </div>
          <LifeScoreRing />
          <p className="text-sm text-muted-foreground text-center mt-6">
            You're in the top 15% of users in your field
          </p>
        </Card>

        {/* Skill Radar Card */}
        <Card className="card-soft p-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Skill Overview</h2>
            <Award className="h-5 w-5 text-primary" />
          </div>
          <div className="w-full h-32">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={[
                { skill: 'Technical', score: 85 },
                { skill: 'Creative', score: 78 },
                { skill: 'Leadership', score: 82 },
                { skill: 'Problem Solving', score: 90 },
                { skill: 'Communication', score: 75 },
              ]}>
                <PolarGrid />
                <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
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
        </Card>

        {/* Next Action Card */}
        <Card className="card-soft p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-4">Next Action</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div className="flex items-start gap-3">
                  <Zap className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-sm">Take Adaptive Assessment</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Test your skills in React & Advanced JavaScript
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Button className="w-full mt-4">Start Assessment</Button>
        </Card>
      </div>

      {/* Portfolio Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Portfolio Proofs</h2>
          <Button variant="outline" size="sm" className="gap-1">
            <Plus className="h-4 w-4" />
            Add Proof
          </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <PortfolioCard
              key={i}
              title={i === 0 ? "E-commerce Platform" : i === 1 ? "AI Chatbot" : "Mobile App"}
              description={i === 0 ? "Built with React & Node.js" : i === 1 ? "Developed using Python & TensorFlow" : "Created with React Native"}
              status={i === 0 ? 'verified' : i === 1 ? 'pending' : 'rejected'}
              hash="0x7f2a8c..."
              image={i === 0 ? "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop" : i === 1 ? "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop" : "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop"}
            />
          ))}
        </div>
      </div>

      {/* Endorsements Section */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Endorsements</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <EndorsementCard
              key={i}
              name={i === 0 ? "Alex Kumar" : "Sarah Lee"}
              role={i === 0 ? "Senior Engineer at TechCorp" : "Product Manager at InnovateLabs"}
              skill={i === 0 ? "React Development" : "Project Management"}
              initials={i === 0 ? "AK" : "SL"}
              image={i === 0 ? "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" : "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"}
            />
          ))}
        </div>
      </div>
        </div>
      </div>
    </div>
  )
}
