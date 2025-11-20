'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/lib/auth-context'
import Link from 'next/link'
import { ArrowLeft, Bell, Lock, Eye, Trash2 } from 'lucide-react'

export function SettingsPage() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: 'Passionate developer with expertise in full-stack applications',
    location: 'San Francisco, CA',
    website: 'johndoe.dev',
  })

  const tabs = [
    { id: 'profile', label: 'Profile Settings' },
    { id: 'privacy', label: 'Privacy & Security' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'danger', label: 'Danger Zone' },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/profile">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Settings</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            {activeTab === 'profile' && (
              <Card className="card-soft p-6 space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4">Profile Information</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) =>
                          setProfileData({ ...profileData, name: e.target.value })
                        }
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) =>
                          setProfileData({ ...profileData, email: e.target.value })
                        }
                        className="mt-2"
                        disabled
                      />
                    </div>
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <textarea
                        id="bio"
                        value={profileData.bio}
                        onChange={(e) =>
                          setProfileData({ ...profileData, bio: e.target.value })
                        }
                        className="mt-2 w-full px-3 py-2 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                        rows={4}
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={profileData.location}
                        onChange={(e) =>
                          setProfileData({ ...profileData, location: e.target.value })
                        }
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        value={profileData.website}
                        onChange={(e) =>
                          setProfileData({ ...profileData, website: e.target.value })
                        }
                        className="mt-2"
                      />
                    </div>
                    <Button className="w-full">Save Changes</Button>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'privacy' && (
              <Card className="card-soft p-6 space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Lock className="h-5 w-5" />
                    Privacy & Security
                  </h2>
                  <div className="space-y-4">
                    <div className="border-b border-border pb-4">
                      <h3 className="font-medium mb-2">Change Password</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Update your password to keep your account secure
                      </p>
                      <Button variant="outline">Change Password</Button>
                    </div>
                    <div className="border-b border-border pb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">Two-Factor Authentication</h3>
                          <p className="text-sm text-muted-foreground">
                            Add an extra layer of security
                          </p>
                        </div>
                        <Button variant="outline">Enable</Button>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-medium mb-2 flex items-center gap-2">
                        <Eye className="h-4 w-4" />
                        Profile Visibility
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Control who can view your profile
                      </p>
                      <select className="w-full px-3 py-2 border border-border rounded-lg">
                        <option>Public</option>
                        <option>Private</option>
                        <option>Verified Only</option>
                      </select>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'notifications' && (
              <Card className="card-soft p-6 space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Notification Preferences
                  </h2>
                  <div className="space-y-4">
                    {[
                      'Skill endorsements',
                      'Assessment results',
                      'Portfolio updates',
                      'Messages from recruiters',
                      'Platform updates',
                      'Weekly digest',
                    ].map((item) => (
                      <label key={item} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 rounded border-border"
                        />
                        <span className="text-sm">{item}</span>
                      </label>
                    ))}
                  </div>
                  <Button className="w-full mt-6">Save Preferences</Button>
                </div>
              </Card>
            )}

            {activeTab === 'danger' && (
              <Card className="card-soft p-6 border-destructive">
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-destructive">
                    <Trash2 className="h-5 w-5" />
                    Danger Zone
                  </h2>
                  <div className="space-y-4">
                    <div className="border-b border-border pb-4">
                      <h3 className="font-medium mb-2">Logout</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Sign out from all devices
                      </p>
                      <Button variant="outline" onClick={logout}>
                        Logout
                      </Button>
                    </div>
                    <div>
                      <h3 className="font-medium mb-2 text-destructive">Delete Account</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Permanently delete your account and all associated data
                      </p>
                      <Button variant="destructive">Delete Account</Button>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
