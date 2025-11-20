'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { SkillRadar } from '@/components/verify/skill-radar'
import { ArrowLeft, Download, CheckCircle, AlertCircle, Share2 } from 'lucide-react'

interface ProfileViewerProps {
  userId: string
  onBack: () => void
}

export function ProfileViewer({ userId, onBack }: ProfileViewerProps) {
  return (
    <div className="min-h-screen bg-background p-4 sm:p-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <Button variant="ghost" onClick={onBack} className="mb-6 gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        {/* Profile Header */}
        <Card className="card-soft p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <Avatar className="h-24 w-24 flex-shrink-0">
              <AvatarFallback className="bg-primary/20 text-primary text-2xl font-bold">
                JD
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="mb-4">
                <h1 className="text-3xl font-bold mb-2">John Doe</h1>
                <p className="text-muted-foreground mb-3">
                  Senior Full Stack Developer • San Francisco, CA
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="badge-primary">LifeScore Verified</span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800">
                    <CheckCircle className="h-3.5 w-3.5" />
                    Authenticity Verified
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-t border-border pt-4">
                <div>
                  <p className="text-2xl font-bold text-primary">82</p>
                  <p className="text-xs text-muted-foreground">LifeScore</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">12</p>
                  <p className="text-xs text-muted-foreground">Verified Skills</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">24</p>
                  <p className="text-xs text-muted-foreground">Assessments Passed</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">15</p>
                  <p className="text-xs text-muted-foreground">Endorsements</p>
                </div>
              </div>
            </div>

            <div className="flex gap-2 flex-col w-full md:w-auto">
              <Button className="gap-2">
                <Download className="h-4 w-4" />
                Download Passport
              </Button>
              <Button variant="outline" className="gap-2">
                <Share2 className="h-4 w-4" />
                Share Profile
              </Button>
            </div>
          </div>
        </Card>

        {/* Skill Radar */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="card-soft p-8">
            <h2 className="text-xl font-semibold mb-6">Skill Distribution</h2>
            <SkillRadar />
          </Card>

          <Card className="card-soft p-8">
            <h2 className="text-xl font-semibold mb-6">Verified Skills</h2>
            <div className="space-y-3">
              {[
                { skill: 'React Development', level: 'Expert', verified: true },
                { skill: 'Node.js Backend', level: 'Advanced', verified: true },
                { skill: 'TypeScript', level: 'Advanced', verified: true },
                { skill: 'System Design', level: 'Intermediate', verified: true },
                { skill: 'DevOps & Cloud', level: 'Intermediate', verified: false },
              ].map((item, index) => (
                <div key={index} className="flex items-start justify-between pb-3 border-b border-border/50 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-sm">{item.skill}</p>
                    <p className="text-xs text-muted-foreground">{item.level}</p>
                  </div>
                  {item.verified ? (
                    <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-1" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-yellow-600 flex-shrink-0 mt-1" />
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Portfolio & Endorsements */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="card-soft p-8">
            <h2 className="text-xl font-semibold mb-6">Recent Portfolio Items</h2>
            <div className="space-y-4">
              {[
                { title: 'E-commerce Platform', status: 'verified' },
                { title: 'Open Source Contributions', status: 'verified' },
                { title: 'AI Chat Application', status: 'verified' },
              ].map((item, index) => (
                <div key={index} className="p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <p className="font-medium text-sm">{item.title}</p>
                    <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="card-soft p-8">
            <h2 className="text-xl font-semibold mb-6">Endorsements</h2>
            <div className="space-y-4">
              {[
                { name: 'Sarah Chen', company: 'Google', skill: 'React Development' },
                { name: 'Marcus Johnson', company: 'TechCorp', skill: 'System Design' },
                { name: 'Amara Okafor', company: 'Amazon', skill: 'Backend Architecture' },
              ].map((endorsement, index) => (
                <div key={index} className="p-4 rounded-lg border border-border/50">
                  <p className="font-medium text-sm">{endorsement.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {endorsement.company} • Endorsed for {endorsement.skill}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Blockchain Verification */}
        <Card className="card-soft p-8 bg-primary/5 border-primary/20">
          <h2 className="text-xl font-semibold mb-4">Verify Authenticity</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Every credential is cryptographically secured on the blockchain. You can verify the authenticity of this profile using the transaction hash below.
          </p>
          <div className="p-4 rounded-lg bg-background/50 border border-border">
            <p className="text-xs text-muted-foreground mb-2">Transaction Hash:</p>
            <code className="text-sm font-mono text-primary break-all">
              0x4a2b9c7d1f8e3a5b6c9d2e1f4a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4
            </code>
          </div>
          <Button className="mt-4" variant="outline" className="w-full">
            View on Blockchain
          </Button>
        </Card>
      </div>
    </div>
  )
}
