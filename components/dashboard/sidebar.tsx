'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { LayoutDashboard, ClipboardList, Briefcase, Award, ThumbsUp, Settings, X } from 'lucide-react'

const items = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Assessments', href: '/assessments', icon: ClipboardList },
  { label: 'Portfolio', href: '/portfolio', icon: Briefcase },
  { label: 'Credentials', href: '/credentials', icon: Award },
  { label: 'Endorsements', href: '/endorsements', icon: ThumbsUp },
  { label: 'Settings', href: '/settings', icon: Settings },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      <aside
        className={cn(
          'fixed left-0 top-16 h-[calc(100vh-64px)] w-64 border-r border-border/50 bg-background overflow-y-auto transition-transform duration-200 ease-out z-50 lg:static lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="p-4 space-y-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="lg:hidden mb-4"
          >
            <X className="h-5 w-5" />
          </Button>

          {items.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-muted'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="p-4 border-t border-border/50 mt-4">
          <p className="text-xs font-semibold text-muted-foreground mb-3">
            ACCOUNT
          </p>
          <div className="space-y-2">
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition">
              Profile
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition">
              Preferences
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition">
              Help & Support
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition">
              Logout
            </a>
          </div>
        </div>
      </aside>
    </>
  )
}
