import { Card } from '@/components/ui/card'
import { CheckCircle, Clock, XCircle, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PortfolioCardProps {
  title: string
  description: string
  status: 'verified' | 'pending' | 'rejected'
  hash: string
}

export function PortfolioCard({
  title,
  description,
  status,
  hash,
}: PortfolioCardProps) {
  const statusConfig = {
    verified: {
      icon: CheckCircle,
      label: 'Verified',
      color: 'text-green-600 bg-green-50 dark:bg-green-950',
    },
    pending: {
      icon: Clock,
      label: 'Pending',
      color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950',
    },
    rejected: {
      icon: XCircle,
      label: 'Rejected',
      color: 'text-red-600 bg-red-50 dark:bg-red-950',
    },
  }

  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Card className="card-soft p-6">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="font-semibold mb-1">{title}</h3>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-medium ${config.color}`}>
          <Icon className="h-4 w-4" />
          {config.label}
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-border/50">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Blockchain Hash:</span>
          <button className="flex items-center gap-1 text-primary hover:underline">
            <code className="text-xs">{hash}</code>
            <Copy className="h-3 w-3" />
          </button>
        </div>
      </div>
    </Card>
  )
}
