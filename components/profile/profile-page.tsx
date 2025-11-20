'use client'

import { useAuth } from '@/lib/auth-context'
import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { Mail, MapPin, Calendar, Shield, Edit3 } from 'lucide-react'

export function ProfilePage() {
  const { user } = useAuth()

  if (!user) return null

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">My Profile</h1>
          <Link href="/settings">
            <Button variant="outline">
              <Edit3 className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          </Link>
        </div>

        {/* Profile Card */}
        <Card className="card-soft p-8">
          <div className="flex items-start gap-8">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="h-32 w-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-4xl font-bold text-primary-foreground">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 space-y-4">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold">{user.name}</h2>
                  {user.verified && (
                    <Badge className="bg-green-500/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800">
                      <Shield className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
                <p className="text-muted-foreground mt-1 capitalize">
                  {user.role === 'candidate' ? 'Professional' : 'Recruiter'}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-foreground">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Joined {user.joinedDate.toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>Location not set</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="card-soft p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">LifeScore</p>
              <p className="text-3xl font-bold">{user.lifescore}</p>
              <p className="text-xs text-muted-foreground">Updated today</p>
            </div>
          </Card>
          <Card className="card-soft p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Verified Skills</p>
              <p className="text-3xl font-bold">12</p>
              <p className="text-xs text-muted-foreground">Across 4 categories</p>
            </div>
          </Card>
          <Card className="card-soft p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Profile Strength</p>
              <p className="text-3xl font-bold">85%</p>
              <p className="text-xs text-muted-foreground">Complete</p>
            </div>
          </Card>
        </div>

        {/* About Section */}
        <Card className="card-soft p-6">
          <h3 className="text-lg font-semibold mb-4">About</h3>
          <p className="text-muted-foreground">
            Passionate developer with expertise in full-stack applications, cloud architecture, and team leadership. Constantly learning and growing through real-world projects.
          </p>
        </Card>

        {/* Quick Links */}
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/portfolio">
            <Card className="card-soft p-6 cursor-pointer hover:shadow-lg transition-shadow">
              <h3 className="font-semibold mb-2">View Portfolio</h3>
              <p className="text-sm text-muted-foreground">
                Showcase your verified projects and achievements
              </p>
            </Card>
          </Link>
          <Link href="/credentials">
            <Card className="card-soft p-6 cursor-pointer hover:shadow-lg transition-shadow">
              <h3 className="font-semibold mb-2">View Credentials</h3>
              <p className="text-sm text-muted-foreground">
                See your complete skill breakdown and analytics
              </p>
            </Card>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  )
}
