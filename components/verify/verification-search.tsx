import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, QrCode } from 'lucide-react'

interface VerificationSearchProps {
  onSelectUser: (userId: string) => void
}

export function VerificationSearch({ onSelectUser }: VerificationSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      onSelectUser(searchQuery)
    }
  }

  return (
    <div className="min-h-screen bg-background p-4 sm:p-8">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-12 pt-8">
          <h1 className="text-4xl font-bold mb-3">Verify User Profile</h1>
          <p className="text-lg text-muted-foreground">
            Search for a user by ID, email, or scan their QR code to view their verified credentials
          </p>
        </div>

        {/* Search Card */}
        <Card className="card-soft p-8 mb-8">
          <form onSubmit={handleSearch} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">User ID or Email</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="john-doe-123 or john@example.com"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button type="submit">Search</Button>
              </div>
            </div>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or</span>
            </div>
          </div>

          <Button variant="outline" className="w-full" size="lg">
            <QrCode className="h-5 w-5 mr-2" />
            Scan QR Code
          </Button>
        </Card>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="card-soft p-6">
            <h3 className="font-semibold mb-2">About LifeScore Verification</h3>
            <p className="text-sm text-muted-foreground">
              Every credential is cryptographically verified and backed by blockchain technology for complete authenticity assurance.
            </p>
          </Card>
          <Card className="card-soft p-6">
            <h3 className="font-semibold mb-2">Privacy Protected</h3>
            <p className="text-sm text-muted-foreground">
              Users control what information is shared. Only verified skills and approved credentials are displayed.
            </p>
          </Card>
        </div>

        {/* Recent Searches */}
        <div className="mt-12">
          <h3 className="font-semibold mb-4">Quick Access</h3>
          <div className="grid gap-2">
            {[
              { name: 'Sarah Chen', id: 'sarah-chen-456', role: 'React Developer' },
              { name: 'Marcus Johnson', id: 'marcus-j-789', role: 'Full Stack Engineer' },
              { name: 'Alex Kumar', id: 'alex-kumar-012', role: 'DevOps Engineer' },
            ].map((user) => (
              <button
                key={user.id}
                onClick={() => onSelectUser(user.id)}
                className="p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/30 transition-colors text-left"
              >
                <p className="font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.id} • {user.role}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
