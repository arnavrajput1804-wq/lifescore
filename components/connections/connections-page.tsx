'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { ArrowLeft, Users, UserPlus, MessageSquare, Check, X } from 'lucide-react'

type Connection = {
  id: string
  name: string
  avatar: string
  title: string
  skills: string[]
  lifescore: number
  connectedDate: Date
}

type PendingRequest = {
  id: string
  name: string
  avatar: string
  title: string
  mutual: number
}

const mockConnections: Connection[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatar: 'SC',
    title: 'Full-Stack Engineer at TechCorp',
    skills: ['React', 'Node.js', 'TypeScript'],
    lifescore: 85,
    connectedDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
  },
  {
    id: '2',
    name: 'Mike Johnson',
    avatar: 'MJ',
    title: 'Senior Product Manager',
    skills: ['Product Strategy', 'Analytics', 'Team Leadership'],
    lifescore: 88,
    connectedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
  },
  {
    id: '3',
    name: 'Alex Rivera',
    avatar: 'AR',
    title: 'Design Lead at Startup',
    skills: ['UI/UX Design', 'Figma', 'Design Systems'],
    lifescore: 82,
    connectedDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
  },
]

const mockRequests: PendingRequest[] = [
  {
    id: '1',
    name: 'Emma Wilson',
    avatar: 'EW',
    title: 'Backend Engineer at StartupX',
    mutual: 3,
  },
  {
    id: '2',
    name: 'David Kim',
    avatar: 'DK',
    title: 'Data Scientist at AILabs',
    mutual: 2,
  },
]

export function ConnectionsPage() {
  const [connections, setConnections] = useState(mockConnections)
  const [requests, setRequests] = useState(mockRequests)
  const [activeTab, setActiveTab] = useState<'connections' | 'requests' | 'suggested'>('connections')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredConnections = connections.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAcceptRequest = (id: string) => {
    const request = requests.find((r) => r.id === id)
    if (request) {
      setConnections([
        ...connections,
        {
          id: request.id,
          name: request.name,
          avatar: request.avatar,
          title: request.title,
          skills: [],
          lifescore: 0,
          connectedDate: new Date(),
        },
      ])
      setRequests(requests.filter((r) => r.id !== id))
    }
  }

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
              <h1 className="text-3xl font-bold">Network</h1>
              <p className="text-sm text-muted-foreground">
                Manage your professional connections
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-border">
          <button
            onClick={() => setActiveTab('connections')}
            className={`px-4 py-2 border-b-2 transition-colors ${
              activeTab === 'connections'
                ? 'border-primary text-primary font-semibold'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Connections ({connections.length})
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-4 py-2 border-b-2 transition-colors relative ${
              activeTab === 'requests'
                ? 'border-primary text-primary font-semibold'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Requests
            {requests.length > 0 && (
              <Badge className="ml-2 h-5 px-1.5 text-xs">{requests.length}</Badge>
            )}
          </button>
          <button
            onClick={() => setActiveTab('suggested')}
            className={`px-4 py-2 border-b-2 transition-colors ${
              activeTab === 'suggested'
                ? 'border-primary text-primary font-semibold'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Suggested
          </button>
        </div>

        {/* Search */}
        {activeTab === 'connections' && (
          <Input
            placeholder="Search connections..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        )}

        {/* Content */}
        {activeTab === 'connections' && (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredConnections.map((connection) => (
              <Card key={connection.id} className="card-soft p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-semibold text-primary-foreground">
                      {connection.avatar}
                    </div>
                    <div>
                      <h3 className="font-semibold">{connection.name}</h3>
                      <p className="text-sm text-muted-foreground">{connection.title}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{connection.lifescore}</p>
                    <p className="text-xs text-muted-foreground">LifeScore</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {connection.skills.map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Connected {connection.connectedDate.toLocaleDateString()}
                  </p>

                  <div className="flex gap-2">
                    <Link href="/messages" className="flex-1">
                      <Button
                        variant="outline"
                        className="w-full h-9"
                        size="sm"
                      >
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Message
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      className="w-9 h-9"
                      size="sm"
                      onClick={() =>
                        setConnections(
                          connections.filter((c) => c.id !== connection.id)
                        )
                      }
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="space-y-4">
            {requests.length === 0 ? (
              <Card className="card-soft p-8 text-center">
                <Users className="h-12 w-12 mx-auto text-muted-foreground mb-3 opacity-50" />
                <p className="text-muted-foreground">No pending requests</p>
              </Card>
            ) : (
              requests.map((request) => (
                <Card key={request.id} className="card-soft p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-semibold text-primary-foreground">
                      {request.avatar}
                    </div>
                    <div>
                      <h3 className="font-semibold">{request.name}</h3>
                      <p className="text-sm text-muted-foreground">{request.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {request.mutual} mutual connections
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleAcceptRequest(request.id)}
                      className="h-9"
                      size="sm"
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Accept
                    </Button>
                    <Button
                      variant="outline"
                      className="h-9 w-9"
                      size="sm"
                      onClick={() =>
                        setRequests(requests.filter((r) => r.id !== request.id))
                      }
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}

        {activeTab === 'suggested' && (
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                id: '1',
                name: 'Jessica Lee',
                avatar: 'JL',
                title: 'Frontend Developer at WebCorp',
                mutual: 5,
              },
              {
                id: '2',
                name: 'James Martinez',
                avatar: 'JM',
                title: 'Tech Lead at CloudServices',
                mutual: 3,
              },
              {
                id: '3',
                name: 'Nina Patel',
                avatar: 'NP',
                title: 'Developer Advocate at OpenSource Inc',
                mutual: 4,
              },
              {
                id: '4',
                name: 'Chris Taylor',
                avatar: 'CT',
                title: 'CTO at InnovateTech',
                mutual: 2,
              },
            ].map((suggested) => (
              <Card key={suggested.id} className="card-soft p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-semibold text-primary-foreground">
                    {suggested.avatar}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{suggested.name}</h3>
                    <p className="text-sm text-muted-foreground">{suggested.title}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {suggested.mutual} mutual connections
                    </p>
                  </div>
                </div>
                <Button className="w-full h-9">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Connect
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
