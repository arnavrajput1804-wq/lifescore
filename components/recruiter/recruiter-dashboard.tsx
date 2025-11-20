'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts'
import { Settings, LogOut, Users, Eye, MessageSquare, CheckCircle, Clock, TrendingUp, Search } from 'lucide-react'
import Link from 'next/link'

const dashboardStats = [
  { label: 'Total Candidates Viewed', value: '847', change: '+12%' },
  { label: 'Profile Bookmarks', value: '124', change: '+8%' },
  { label: 'Messages Sent', value: '32', change: '+5%' },
  { label: 'Conversion Rate', value: '23%', change: '+2%' },
]

const chartData = [
  { month: 'Jan', views: 400, bookmarks: 80, messages: 12 },
  { month: 'Feb', views: 520, bookmarks: 95, messages: 18 },
  { month: 'Mar', views: 680, bookmarks: 120, messages: 25 },
  { month: 'Apr', views: 750, bookmarks: 110, messages: 22 },
  { month: 'May', views: 920, bookmarks: 135, messages: 31 },
  { month: 'Jun', views: 847, bookmarks: 124, messages: 32 },
]

const recentCandidates = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatar: 'SC',
    role: 'Full-Stack Engineer',
    lifescore: 87,
    skills: ['React', 'Node.js', 'TypeScript'],
    viewed: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: '2',
    name: 'James Martinez',
    avatar: 'JM',
    role: 'Tech Lead',
    lifescore: 92,
    skills: ['System Design', 'Go', 'AWS'],
    viewed: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
  {
    id: '3',
    name: 'Jessica Lee',
    avatar: 'JL',
    role: 'Frontend Developer',
    lifescore: 87,
    skills: ['React', 'Vue.js', 'CSS'],
    viewed: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
]

export function RecruiterDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [bookmarked, setBookmarked] = useState<string[]>([])

  const toggleBookmark = (id: string) => {
    setBookmarked((prev) =>
      prev.includes(id) ? prev.filter((bid) => bid !== id) : [...prev, id]
    )
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (hours < 1) return 'Just now'
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-screen border-r border-border bg-card p-6 overflow-y-auto hidden md:block">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">LifeScore</h1>
          <p className="text-xs text-muted-foreground mt-1">Recruiter Dashboard</p>
        </div>

        <nav className="space-y-2">
          {[
            { id: 'overview', label: 'Overview', icon: '📊' },
            { id: 'search', label: 'Find Talent', icon: '🔍' },
            { id: 'bookmarks', label: 'Bookmarks', icon: '⭐' },
            { id: 'messages', label: 'Messages', icon: '💬' },
            { id: 'analytics', label: 'Analytics', icon: '📈' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors text-sm ${
                activeTab === item.id
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted text-foreground'
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-8 pt-8 border-t border-border space-y-2">
          <Link href="/settings">
            <Button variant="ghost" className="w-full justify-start">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </Link>
          <Button
            variant="ghost"
            className="w-full justify-start text-destructive hover:text-destructive"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="md:ml-64 p-6 md:p-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold">Welcome back!</h2>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your recruiting efforts today.
          </p>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {dashboardStats.map((stat, i) => (
                <Card key={i} className="card-soft p-6">
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <p className="text-sm text-green-600">{stat.change}</p>
                  </div>
                </Card>
              ))}
            </div>

            {/* Chart */}
            <Card className="card-soft p-6">
              <h3 className="font-semibold mb-4">Activity Over Time</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius)',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="views"
                    stroke="var(--primary)"
                    name="Profile Views"
                  />
                  <Line
                    type="monotone"
                    dataKey="bookmarks"
                    stroke="var(--accent)"
                    name="Bookmarks"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            {/* Recent Candidates */}
            <Card className="card-soft p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Users className="h-5 w-5" />
                Recently Viewed Profiles
              </h3>
              <div className="space-y-3">
                {recentCandidates.map((candidate) => (
                  <div
                    key={candidate.id}
                    className="flex items-center justify-between p-4 bg-muted rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-semibold text-primary-foreground">
                        {candidate.avatar}
                      </div>
                      <div>
                        <p className="font-semibold">{candidate.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {candidate.role}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-bold text-primary">{candidate.lifescore}</p>
                        <p className="text-xs text-muted-foreground">LifeScore</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleBookmark(candidate.id)}
                      >
                        {bookmarked.includes(candidate.id) ? '⭐' : '☆'}
                      </Button>
                      <Link href="/messages">
                        <Button size="sm" className="h-9">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'search' && (
          <div className="space-y-6">
            <Card className="card-soft p-6 space-y-4">
              <h3 className="font-semibold flex items-center gap-2">
                <Search className="h-5 w-5" />
                Advanced Search
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold mb-2 block">Skills</label>
                  <Input placeholder="React, TypeScript, Node.js..." />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-2 block">
                    Min LifeScore
                  </label>
                  <Input type="number" placeholder="80" />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-2 block">
                    Location
                  </label>
                  <Input placeholder="San Francisco, CA" />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-2 block">Role</label>
                  <Input placeholder="Engineer, Designer, PM..." />
                </div>
              </div>
              <Button className="w-full">Search Talent</Button>
            </Card>
          </div>
        )}

        {activeTab === 'bookmarks' && (
          <div className="space-y-4">
            {recentCandidates
              .filter((c) => bookmarked.includes(c.id))
              .map((candidate) => (
                <Card key={candidate.id} className="card-soft p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-semibold text-primary-foreground">
                        {candidate.avatar}
                      </div>
                      <div>
                        <h4 className="font-semibold">{candidate.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {candidate.role}
                        </p>
                        <div className="flex gap-2 mt-2">
                          {candidate.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">
                        {candidate.lifescore}
                      </p>
                      <p className="text-xs text-muted-foreground">LifeScore</p>
                    </div>
                  </div>
                </Card>
              ))}
            {bookmarked.length === 0 && (
              <Card className="card-soft p-8 text-center">
                <p className="text-muted-foreground">No bookmarked candidates yet</p>
              </Card>
            )}
          </div>
        )}

        {activeTab === 'messages' && (
          <Card className="card-soft p-6 text-center">
            <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-3 opacity-50" />
            <p className="text-muted-foreground">
              <Link href="/messages">
                <Button variant="link">Go to Messages</Button>
              </Link>
            </p>
          </Card>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <Card className="card-soft p-6">
              <h3 className="font-semibold mb-4">Pipeline Overview</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius)',
                    }}
                  />
                  <Bar dataKey="views" fill="var(--primary)" name="Views" />
                  <Bar dataKey="bookmarks" fill="var(--accent)" name="Bookmarks" />
                  <Bar dataKey="messages" fill="var(--chart-3)" name="Messages" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
