'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Chrome, Github } from 'lucide-react'

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)

  const handleSocialLogin = (provider: string) => {
    setIsLoading(true)
    // Mock social login
    setTimeout(() => setIsLoading(false), 1000)
  }

  return (
    <form className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Email</label>
        <Input
          type="email"
          placeholder="you@example.com"
          className="h-10"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Password</label>
        <Input
          type="password"
          placeholder="••••••••"
          className="h-10"
        />
      </div>

      <Button className="w-full h-10">Sign In</Button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => handleSocialLogin('google')}
          disabled={isLoading}
          className="h-10"
        >
          <Chrome className="h-4 w-4 mr-2" />
          Google
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => handleSocialLogin('github')}
          disabled={isLoading}
          className="h-4"
        >
          <Github className="h-4 w-4 mr-2" />
          GitHub
        </Button>
      </div>

      <a href="#" className="text-sm text-primary hover:underline block text-center">
        Forgot password?
      </a>
    </form>
  )
}
