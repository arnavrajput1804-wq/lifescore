import { SignUpForm } from '@/components/auth/signup-form'
import { SignUpSidebar } from '@/components/auth/signup-sidebar'
import NextLink from 'next/link'

export default function SignUpPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Form */}
      <div className="flex items-center justify-center px-4 py-12 order-2 lg:order-1">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <NextLink href="/" className="flex items-center gap-2 mb-6">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">
                L
              </div>
              <span className="font-bold text-lg">LifeScore</span>
            </NextLink>
            <h1 className="text-3xl font-bold mb-2">Get Started</h1>
            <p className="text-muted-foreground">Create your LifeScore profile in minutes</p>
          </div>

          <SignUpForm />

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{' '}
            <NextLink href="/login" className="font-semibold text-primary hover:underline">
              Sign in
            </NextLink>
          </p>
        </div>
      </div>

      {/* Right Side - Progress Sidebar */}
      <div className="hidden lg:flex order-1 lg:order-2">
        <SignUpSidebar />
      </div>
    </div>
  )
}
