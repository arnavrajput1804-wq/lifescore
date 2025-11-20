'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LifeScoreBreakdown } from './lifescore-breakdown'
import { GrowthChart } from './growth-chart'
import { SkillBreakdown } from './skill-breakdown'
import { Award, TrendingUp, Calendar } from 'lucide-react'

export function CredentialsPage() {
  return (
    <div className="min-h-screen bg-background p-4 sm:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">LifeScore Analytics</h1>
          <p className="text-muted-foreground">
            Track your skill growth, achievements, and verified credentials
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Current LifeScore', value: '82', icon: Award, trend: '+5 this month' },
            { label: 'Verified Skills', value: '12', icon: Award, trend: '+2 this month' },
            { label: 'Assessments Passed', value: '24', icon: TrendingUp, trend: '98% success rate' },
            { label: 'Member Since', value: '245 days', icon: Calendar, trend: 'Established member' },
          ].map((card, index) => {
            const Icon = card.icon
            return (
              <Card key={index} className="card-soft p-6">
                <div className="flex items-start justify-between mb-3">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <p className="text-muted-foreground text-xs font-medium mb-1">
                  {card.label}
                </p>
                <p className="text-3xl font-bold mb-2">{card.value}</p>
                <p className="text-xs text-muted-foreground">{card.trend}</p>
              </Card>
            )
          })}
        </div>

        {/* Main Charts */}
        <div className="space-y-8">
          {/* LifeScore Breakdown */}
          <Card className="card-soft p-8">
            <h2 className="text-xl font-semibold mb-6">LifeScore Breakdown</h2>
            <LifeScoreBreakdown />
          </Card>

          {/* Tabs Section */}
          <Tabs defaultValue="growth" className="w-full">
            <TabsList className="mb-6">
              <TabsTrigger value="growth">Growth Over Time</TabsTrigger>
              <TabsTrigger value="skills">Skills Breakdown</TabsTrigger>
              <TabsTrigger value="badges">Verified Badges</TabsTrigger>
            </TabsList>

            {/* Growth Chart */}
            <TabsContent value="growth">
              <Card className="card-soft p-8">
                <h2 className="text-xl font-semibold mb-6">Your Progress</h2>
                <GrowthChart />
              </Card>
            </TabsContent>

            {/* Skills Breakdown */}
            <TabsContent value="skills">
              <Card className="card-soft p-8">
                <h2 className="text-xl font-semibold mb-6">Skills by Category</h2>
                <SkillBreakdown />
              </Card>
            </TabsContent>

            {/* Badges */}
            <TabsContent value="badges">
              <div className="space-y-4">
                {[
                  { title: 'React Development', date: 'Jan 15, 2024', score: '95%', hash: '0x7f2a8c...' },
                  { title: 'Full Stack Engineering', date: 'Jan 20, 2024', score: '88%', hash: '0x4e3b9c...' },
                  { title: 'System Design', date: 'Dec 10, 2023', score: '82%', hash: '0x1a5f3e...' },
                  { title: 'Node.js Backend', date: 'Nov 22, 2023', score: '85%', hash: '0x9d2b4a...' },
                ].map((badge, index) => (
                  <Card key={index} className="card-soft p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">{badge.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          Earned on {badge.date} • Score: {badge.score}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground font-medium">Hash</p>
                        <code className="text-sm text-primary font-mono">{badge.hash}</code>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Export & Share */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              Download Report (PDF)
            </Button>
            <Button className="flex-1">
              Share Credentials
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
