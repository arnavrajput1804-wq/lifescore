'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, Clock, XCircle, Copy, LinkIcon, Github, FileText, Briefcase } from 'lucide-react'

interface PortfolioListProps {
  filter?: 'verified' | 'pending' | 'rejected'
}

const items = [
  {
    id: 1,
    type: 'project',
    title: 'E-commerce Platform',
    description: 'Built a full-stack e-commerce with React and Node.js',
    url: 'https://github.com/user/ecommerce',
    status: 'verified' as const,
    hash: '0x7f2a8c9d1e4b6f3a...',
    date: '2024-01-15',
    icon: Github,
  },
  {
    id: 2,
    type: 'github',
    title: 'Open Source Contribution',
    description: 'Contributed to major open-source React library',
    url: 'https://github.com/facebook/react',
    status: 'verified' as const,
    hash: '0x4e3b9c2f7a1d5e8...',
    date: '2024-01-20',
    icon: Github,
  },
  {
    id: 3,
    type: 'certification',
    title: 'AWS Solutions Architect',
    description: 'Professional certification from AWS',
    url: '#',
    status: 'verified' as const,
    hash: '0x1a5f3e9b7c2d8f4...',
    date: '2023-11-10',
    icon: FileText,
  },
  {
    id: 4,
    type: 'experience',
    title: 'Senior Developer at TechCorp',
    description: 'Worked as senior developer for 3 years',
    url: '#',
    status: 'pending' as const,
    hash: '0x9d2b4a7f1c8e3f...',
    date: '2024-01-25',
    icon: Briefcase,
  },
  {
    id: 5,
    type: 'project',
    title: 'AI Chat Application',
    description: 'Real-time chat with AI integration',
    url: 'https://example.com/ai-chat',
    status: 'pending' as const,
    hash: '0x3c7f1b9e5a2d8f...',
    date: '2024-01-28',
    icon: LinkIcon,
  },
  {
    id: 6,
    type: 'project',
    title: 'Mobile App Prototype',
    description: 'React Native mobile application',
    url: 'https://github.com/user/mobile-app',
    status: 'rejected' as const,
    hash: '0x2f8a3c1d7e9b5f...',
    date: '2024-01-12',
    icon: Github,
  },
]

const statusConfig = {
  verified: {
    icon: CheckCircle,
    label: 'Verified',
    color: 'text-green-600 bg-green-50 dark:bg-green-950',
    bgColor: 'bg-green-50 dark:bg-green-950/30',
  },
  pending: {
    icon: Clock,
    label: 'Pending Review',
    color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950',
    bgColor: 'bg-yellow-50 dark:bg-yellow-950/30',
  },
  rejected: {
    icon: XCircle,
    label: 'Rejected',
    color: 'text-red-600 bg-red-50 dark:bg-red-950',
    bgColor: 'bg-red-50 dark:bg-red-950/30',
  },
}

export function PortfolioList({ filter }: PortfolioListProps) {
  const filtered = filter
    ? items.filter((item) => item.status === filter)
    : items

  return (
    <div className="space-y-4">
      {filtered.map((item) => {
        const config = statusConfig[item.status]
        const StatusIcon = config.icon
        const ItemIcon = item.icon

        return (
          <Card key={item.id} className="card-soft p-6 hover:shadow-md transition-shadow">
            <div className="grid md:grid-cols-[1fr_auto] gap-6">
              <div>
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <ItemIcon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold">{item.title}</h3>
                      <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${config.color}`}>
                        <StatusIcon className="h-3.5 w-3.5" />
                        {config.label}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                  {item.url !== '#' && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                      <LinkIcon className="h-3 w-3" />
                      View {item.type === 'github' ? 'Repository' : 'Project'}
                    </a>
                  )}
                  <span>Added on {new Date(item.date).toLocaleDateString()}</span>
                </div>
              </div>

              <div className={`hidden md:flex flex-col items-end justify-between p-4 rounded-lg ${config.bgColor}`}>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground font-medium">Blockchain ID</p>
                  <button className="mt-2 flex items-center gap-2 text-primary hover:opacity-80 transition">
                    <code className="text-xs">{item.hash}</code>
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
                <Button size="sm" variant="outline">
                  Share
                </Button>
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
