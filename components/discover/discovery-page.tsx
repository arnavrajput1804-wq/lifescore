'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { Search, Zap, TrendingUp, Users } from 'lucide-react'

type Profile = {
  id: string
  name: string
  avatar: string
  title: string
  lifescore: number
  skills: string[]
  location: string
  mutual: number
}

const mockProfiles: Profile[] = [
  {
    id: '1',
    name: 'Jessica Lee',
    avatar: 'JL',
    title: 'Frontend Developer at WebCorp',
    lifescore: 87,
    skills: ['React', 'Vue.js', 'CSS', 'Accessibility'],
    location: 'San Francisco, CA',
    mutual: 5,
  },
  {
    id: '2',
    name: 'James Martinez',
    avatar: 'JM',
    title: 'Tech Lead at CloudServices',
    lifescore: 92,
    skills: ['System Design', 'Go', 'Kubernetes', 'AWS'],
    location: 'Seattle, WA',
    mutual: 3,
  },
  {
    id: '3',
    name: 'Nina Patel',
    avatar: 'NP',
    title: 'Developer Advocate at OpenSource Inc',
    lifescore: 84,
    skills: ['Developer Relations', 'Python', 'Open Source', 'Speaking'],
    location: 'Austin, TX',
    mutual: 4,
  },
  {
    id: '4',
    name: 'Chris Taylor',
    avatar: 'CT',
    title: 'CTO at InnovateTech',
    lifescore: 94,
    skills: ['Leadership', 'Architecture', 'Strategy', 'Innovation'],
    location: 'New York, NY',
    mutual: 2,
  },
  {
    id: '5',
    name: 'Maya Gupta',
    avatar: 'MG',
    title: 'ML Engineer at AI Labs',
    lifescore: 89,
    skills: ['Machine Learning', 'Python', 'TensorFlow', 'Data Science'],
    location: 'Boston, MA',
    mutual: 6,
  },
  {
    id: '6',
    name: 'Lucas Fernandez',
    avatar: 'LF',
    title: 'DevOps Engineer at CloudScale',
    lifescore: 86,
    skills: ['Kubernetes', 'Docker', 'Terraform', 'CI/CD'],
    location: 'Miami, FL',
    mutual: 3,
  },
]

export function DiscoveryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const [filterLifescore, setFilterLifescore] = useState<number | null>(null)

  const allSkills = Array.from(
    new Set(mockProfiles.flatMap((p) => p.skills))
  ).sort()

  let filteredProfiles = mockProfiles

  if (searchQuery) {
    filteredProfiles = filteredProfiles.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  if (selectedSkill) {
    filteredProfiles = filteredProfiles.filter((p) =>
      p.skills.includes(selectedSkill)
    )
  }

  if (filterLifescore) {
    filteredProfiles = filteredProfiles.filter((p) => p.lifescore >= filterLifescore)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Discover Talent</h1>
          <p className="text-muted-foreground">
            Find amazing professionals based on verified skills and achievements
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="card-soft p-6 space-y-4">
          <div>
            <label className="text-sm font-semibold mb-2 block">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, title, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold mb-2 block">Skills</label>
            <div className="flex flex-wrap gap-2">
              {allSkills.slice(0, 8).map((skill) => (
                <Badge
                  key={skill}
                  variant={selectedSkill === skill ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() =>
                    setSelectedSkill(selectedSkill === skill ? null : skill)
                  }
                >
                  {skill}
                </Badge>
              ))}
              <Badge variant="outline" className="cursor-pointer">
                More...
              </Badge>
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold mb-2 block">
              Minimum LifeScore
            </label>
            <div className="flex gap-2">
              {[null, 80, 85, 90].map((score) => (
                <Button
                  key={score}
                  variant={filterLifescore === score ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilterLifescore(score)}
                >
                  {score ? `${score}+` : 'All'}
                </Button>
              ))}
            </div>
          </div>
        </Card>

        {/* Results */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Found {filteredProfiles.length} professional
              {filteredProfiles.length !== 1 ? 's' : ''}
            </p>
          </div>

          {filteredProfiles.length === 0 ? (
            <Card className="card-soft p-8 text-center">
              <Search className="h-12 w-12 mx-auto text-muted-foreground mb-3 opacity-50" />
              <p className="text-muted-foreground">No profiles match your criteria</p>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredProfiles.map((profile) => (
                <Card key={profile.id} className="card-soft p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-semibold text-primary-foreground">
                        {profile.avatar}
                      </div>
                      <div>
                        <h3 className="font-semibold text-base">{profile.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {profile.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {profile.location}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">
                        {profile.lifescore}
                      </p>
                      <p className="text-xs text-muted-foreground">LifeScore</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">
                        Top Skills
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {profile.skills.slice(0, 3).map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {profile.skills.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{profile.skills.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      {profile.mutual} mutual connection
                      {profile.mutual !== 1 ? 's' : ''}
                    </p>

                    <div className="flex gap-2">
                      <Link href="/verify" className="flex-1">
                        <Button variant="outline" className="w-full h-9">
                          View Profile
                        </Button>
                      </Link>
                      <Button className="flex-1 h-9">Connect</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Trending */}
        <Card className="card-soft p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Trending Skills
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { skill: 'AI/ML', growth: '+45%', professionals: 284 },
              { skill: 'Cloud Architecture', growth: '+32%', professionals: 156 },
              { skill: 'Full-Stack Development', growth: '+28%', professionals: 412 },
            ].map((trend) => (
              <Card key={trend.skill} className="p-4 bg-muted">
                <p className="font-semibold">{trend.skill}</p>
                <p className="text-sm text-primary font-semibold mt-1">
                  {trend.growth}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {trend.professionals} professionals
                </p>
              </Card>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
