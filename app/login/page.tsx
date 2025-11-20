import { LoginForm } from '@/components/auth/login-form'
import { Link } from 'lucide-react'
import NextLink from 'next/link'

export default function LoginPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Form */}
      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <NextLink href="/" className="flex items-center gap-2 mb-6">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">
                L
              </div>
              <span className="font-bold text-lg">LifeScore</span>
            </NextLink>
            <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
            <p className="text-muted-foreground">Sign in to access your LifeScore profile</p>
          </div>

          <LoginForm />

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{' '}
            <NextLink href="/signup" className="font-semibold text-primary hover:underline">
              Sign up
            </NextLink>
          </p>
        </div>
      </div>

      {/* Right Side - Gradient */}
      <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-20 h-64 w-64 rounded-full bg-primary blur-3xl opacity-20" />
          <div className="absolute bottom-20 left-20 h-64 w-64 rounded-full bg-accent blur-3xl opacity-20" />
        </div>
        <div className="relative z-10 text-center px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Identity Starts Here</h2>
          <p className="text-lg text-muted-foreground max-w-sm mx-auto">
            Unlock verified credentials and real opportunities based on proven abilities.
          </p>
        </div>
      </div>
    </div>
  )
}
