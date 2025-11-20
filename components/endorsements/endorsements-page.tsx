'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { ArrowLeft, ThumbsUp, X } from 'lucide-react'

type Endorsement = {
  id: string
  skill: string
  endorsers: Array<{
    id: string
    name: string
    avatar: string
    title: string
  }>
  count: number
}

const mockEndorsements: Endorsement[] = [
  {
    id: '1',
    skill: 'React',
    count: 24,
    endorsers: [
      {
        id: '1',
        name: 'Sarah Chen',
        avatar: 'SC',
        title: 'Full-Stack Engineer',
      },
      {
        id: '2',
        name: 'Mike Johnson',
        avatar: 'MJ',
        title: 'Senior PM',
      },
      {
        id: '3',
        name: 'Alex Rivera',
        avatar: 'AR',
        title: 'Design Lead',
      },
    ],
  },
  {
    id: '2',
    skill: 'Node.js',
    count: 18,
    endorsers: [
      {
        id: '4',
        name: 'Emma Wilson',
        avatar: 'EW',
        title: 'Backend Engineer',
      },
      {
        id: '5',
        name: 'David Kim',
        avatar: 'DK',
        title: 'Data Scientist',
      },
    ],
  },
  {
    id: '3',
    skill: 'TypeScript',
    count: 16,
    endorsers: [
      {
        id: '1',
        name: 'Sarah Chen',
        avatar: 'SC',
        title: 'Full-Stack Engineer',
      },
      {
        id: '6',
        name: 'Jessica Lee',
        avatar: 'JL',
        title: 'Frontend Developer',
      },
    ],
  },
  {
    id: '4',
    skill: 'System Design',
    count: 12,
    endorsers: [
      {
        id: '7',
        name: 'James Martinez',
        avatar: 'JM',
        title: 'Tech Lead',
      },
    ],
  },
  {
    id: '5',
    skill: 'Cloud Architecture',
    count: 10,
    endorsers: [
      {
        id: '8',
        name: 'Chris Taylor',
        avatar: 'CT',
        title: 'CTO',
      },
      {
        id: '9',
        name: 'Nina Patel',
        avatar: 'NP',
        title: 'Developer Advocate',
      },
    ],
  },
]

export function EndorsementsPage() {
  const [endorsements, setEndorsements] = useState(mockEndorsements)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold">Skill Endorsements</h1>
              <p className="text-sm text-muted-foreground">
                See who endorsed your skills
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="card-soft p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Total Endorsements</p>
              <p className="text-3xl font-bold">
                {endorsements.reduce((sum, e) => sum + e.count, 0)}
              </p>
              <p className="text-xs text-muted-foreground">Across 5 skills</p>
            </div>
          </Card>
          <Card className="card-soft p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Top Skill</p>
              <p className="text-3xl font-bold">
                {endorsements[0]?.skill || 'N/A'}
              </p>
              <p className="text-xs text-muted-foreground">
                {endorsements[0]?.count || 0} endorsements
              </p>
            </div>
          </Card>
          <Card className="card-soft p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">This Month</p>
              <p className="text-3xl font-bold">+8</p>
              <p className="text-xs text-muted-foreground">New endorsements</p>
            </div>
          </Card>
        </div>

        {/* Endorsements List */}
        <div className="space-y-3">
          {endorsements.map((endorsement) => (
            <Card
              key={endorsement.id}
              className="card-soft p-6 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() =>
                setExpandedId(
                  expandedId === endorsement.id ? null : endorsement.id
                )
              }
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-lg font-bold text-primary-foreground">
                    👍
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{endorsement.skill}</h3>
                    <p className="text-sm text-muted-foreground">
                      {endorsement.count} endorsement
                      {endorsement.count !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                <Badge className="text-lg px-3 py-1">
                  {endorsement.count}
                </Badge>
              </div>

              {expandedId === endorsement.id && (
                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  <p className="text-sm font-semibold">Endorsed by:</p>
                  <div className="space-y-2">
                    {endorsement.endorsers.map((endorser) => (
                      <div
                        key={endorser.id}
                        className="flex items-center justify-between p-3 bg-muted rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-semibold text-primary-foreground">
                            {endorser.avatar}
                          </div>
                          <div>
                            <p className="text-sm font-semibold">{endorser.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {endorser.title}
                            </p>
                          </div>
                        </div>
                        <ThumbsUp className="h-4 w-4 text-primary" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Endorse Others */}
        <Card className="card-soft p-6 bg-accent/5">
          <h3 className="font-semibold mb-3">Give Back</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Endorse skills of people in your network and strengthen the community
          </p>
          <Link href="/connections">
            <Button variant="outline">Visit Your Network</Button>
          </Link>
        </Card>
      </div>
    </DashboardLayout>
  )
}
