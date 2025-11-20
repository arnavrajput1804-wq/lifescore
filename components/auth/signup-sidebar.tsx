import { Check } from 'lucide-react'

const steps = [
  {
    title: 'Create Account',
    description: 'Set up your profile with basic information',
  },
  {
    title: 'Verify Identity',
    description: 'Confirm your email and secure your account',
  },
  {
    title: 'Take Assessment',
    description: 'Start your first adaptive skill test',
  },
  {
    title: 'Get Verified',
    description: 'Receive your first verified skill badges',
  },
]

export function SignUpSidebar() {
  return (
    <div className="w-full bg-gradient-to-br from-primary/10 to-accent/10 p-12 flex flex-col justify-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 h-64 w-64 rounded-full bg-primary blur-3xl opacity-20" />
        <div className="absolute bottom-20 left-20 h-64 w-64 rounded-full bg-accent blur-3xl opacity-20" />
      </div>

      <div className="relative z-10">
        <h2 className="text-2xl font-bold mb-2">Your Identity Starts Here</h2>
        <p className="text-muted-foreground mb-12">
          Follow these steps to build your verified skill profile
        </p>

        <div className="space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary/20 border-2 border-primary">
                <Check className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm">{step.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-4 rounded-lg bg-white/5 border border-border/50">
          <p className="text-xs text-muted-foreground text-center">
            🔒 Your data is encrypted and never shared without your consent
          </p>
        </div>
      </div>
    </div>
  )
}
