'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

type Notification = {
  id: string
  type: 'endorsement' | 'message' | 'achievement' | 'connection'
  title: string
  description: string
  avatar?: string
  timestamp: Date
  read: boolean
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'endorsement',
    title: 'Sarah endorsed your React skills',
    description: 'Your React skill has been endorsed by Sarah Chen',
    avatar: 'SC',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: false,
  },
  {
    id: '2',
    type: 'message',
    title: 'New message from TechCorp Recruiter',
    description: 'Hi John, we are interested in discussing opportunities...',
    avatar: 'TC',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    read: false,
  },
  {
    id: '3',
    type: 'achievement',
    title: 'Achievement Unlocked: Expert Developer',
    description: 'You have reached Expert level in the Full-Stack Development category',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    read: true,
  },
  {
    id: '4',
    type: 'connection',
    title: 'Mike requested to connect',
    description: 'Mike Johnson wants to add you to their professional network',
    avatar: 'MJ',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    read: true,
  },
  {
    id: '5',
    type: 'achievement',
    title: 'Assessment Completed',
    description: 'Your JavaScript assessment has been graded. Score: 92/100',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    read: true,
  },
]

export function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  const filteredNotifications =
    filter === 'unread'
      ? notifications.filter((n) => !n.read)
      : notifications

  const unreadCount = notifications.filter((n) => !n.read).length

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'endorsement':
        return '👍'
      case 'message':
        return '💬'
      case 'achievement':
        return '🏆'
      case 'connection':
        return '🤝'
      default:
        return '📢'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'endorsement':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-400'
      case 'message':
        return 'bg-purple-500/10 text-purple-700 dark:text-purple-400'
      case 'achievement':
        return 'bg-amber-500/10 text-amber-700 dark:text-amber-400'
      case 'connection':
        return 'bg-green-500/10 text-green-700 dark:text-green-400'
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-400'
    }
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`
    return date.toLocaleDateString()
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
              <h1 className="text-3xl font-bold">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-sm text-muted-foreground">
                  {unreadCount} new notification{unreadCount !== 1 ? 's' : ''}
                </p>
              )}
            </div>
          </div>
          {unreadCount > 0 && (
            <Button
              variant="outline"
              onClick={() =>
                setNotifications(notifications.map((n) => ({ ...n, read: true })))
              }
            >
              Mark all as read
            </Button>
          )}
        </div>

        {/* Filter */}
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button
            variant={filter === 'unread' ? 'default' : 'outline'}
            onClick={() => setFilter('unread')}
          >
            Unread {unreadCount > 0 && `(${unreadCount})`}
          </Button>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.length === 0 ? (
            <Card className="card-soft p-8 text-center">
              <p className="text-muted-foreground">No notifications yet</p>
            </Card>
          ) : (
            filteredNotifications.map((notification) => (
              <Card
                key={notification.id}
                className={`card-soft p-4 cursor-pointer transition-all ${
                  !notification.read ? 'bg-primary/5 border-primary/20' : ''
                }`}
              >
                <div className="flex gap-4">
                  {notification.avatar ? (
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 text-xs font-semibold text-primary-foreground">
                      {notification.avatar}
                    </div>
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0 text-lg">
                      {getTypeIcon(notification.type)}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <p className="font-semibold text-sm">
                          {notification.title}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {notification.description}
                        </p>
                      </div>
                      <div className="flex-shrink-0 flex items-center gap-2">
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {formatTime(notification.timestamp)}
                        </span>
                        {!notification.read && (
                          <div className="h-2 w-2 rounded-full bg-primary" />
                        )}
                      </div>
                    </div>
                    {notification.type === 'connection' && (
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" className="h-8">
                          Accept
                        </Button>
                        <Button size="sm" variant="outline" className="h-8">
                          Decline
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
