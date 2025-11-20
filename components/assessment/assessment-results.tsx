'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, TrendingUp, Award } from 'lucide-react'
import Link from 'next/link'

interface AssessmentResultsProps {
  assessment: string
  onReturn: () => void
}

export function AssessmentResults({ assessment, onReturn }: AssessmentResultsProps) {
  return (
    <div className="min-h-screen bg-background p-4 sm:p-8">
      <div className="mx-auto max-w-2xl">
        {/* Success State */}
        <div className="text-center mb-12 pt-8">
          <div className="mb-6 flex justify-center">
            <div className="p-4 rounded-full bg-green-100 dark:bg-green-950">
              <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Assessment Complete!</h1>
          <p className="text-lg text-muted-foreground">
            Your results are being verified and analyzed
          </p>
        </div>

        {/* Results Cards */}
        <div className="space-y-4 mb-8">
          {/* Score Card */}
          <Card className="card-soft p-8">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Your Score</p>
                <div className="text-5xl font-bold text-primary">82</div>
                <p className="text-sm text-muted-foreground mt-2">Top 12% of test takers</p>
              </div>
              <div className="text-right">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400 text-sm font-medium">
                  <TrendingUp className="h-4 w-4" />
                  Verified
                </div>
              </div>
            </div>
          </Card>

          {/* Skills Breakdown */}
          <Card className="card-soft p-8">
            <h3 className="font-semibold mb-4">Skills Assessment Breakdown</h3>
            <div className="space-y-4">
              {[
                { skill: 'React Fundamentals', score: 85 },
                { skill: 'Advanced Patterns', score: 78 },
                { skill: 'State Management', score: 88 },
                { skill: 'Performance Optimization', score: 72 },
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2 text-sm">
                    <span className="font-medium">{item.skill}</span>
                    <span className="text-primary font-semibold">{item.score}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Badge Info */}
          <Card className="card-soft p-8 bg-primary/5 border-primary/20">
            <div className="flex items-start gap-4">
              <Award className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Badge Earned</h4>
                <p className="text-sm text-muted-foreground">
                  You've earned the "React Developer" badge. This credential is now visible on your profile and can be shared with employers.
                </p>
                <div className="mt-3">
                  <code className="text-xs text-primary font-mono">0x4a2b9c...7f8e</code>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button className="flex-1" asChild>
            <Link href="/credentials">View Badge</Link>
          </Button>
          <Button variant="outline" className="flex-1" onClick={onReturn}>
            Take Another Assessment
          </Button>
          <Button variant="outline" className="flex-1" asChild>
            <Link href="/dashboard">Back to Dashboard</Link>
          </Button>
        </div>

        {/* Info Card */}
        <div className="mt-8 p-6 rounded-lg border border-border/50 bg-muted/30 text-center text-sm text-muted-foreground">
          <p>
            Your assessment results are cryptographically secured and verified on our blockchain.
            <br />
            <a href="#" className="text-primary hover:underline">Verify authenticity</a>
          </p>
        </div>
      </div>
    </div>
  )
}
