'use client'

import { Card } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

interface EndorsementCardProps {
  name: string
  role: string
  skill: string
  initials: string
  image?: string
}

export function EndorsementCard({ name, role, skill, initials, image }: EndorsementCardProps) {
  return (
    <Card className="card-soft p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-start gap-4">
        <Avatar>
          <AvatarImage src={image} alt={name} />
          <AvatarFallback className="bg-primary/20 text-primary">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h3 className="font-semibold text-sm mb-1">{name}</h3>
          <p className="text-xs text-muted-foreground mb-2">{role}</p>
          <p className="text-sm">
            Endorsed for <span className="font-medium text-primary">{skill}</span>
          </p>
        </div>
      </div>
    </Card>
  )
}
