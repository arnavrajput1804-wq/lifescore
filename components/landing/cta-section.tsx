import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-20 md:py-32 px-4">
      <div className="mx-auto max-w-4xl">
        <div className="card-soft bg-gradient-to-r from-primary/10 to-accent/10 p-12 md:p-16 text-center">
          <h2 className="mb-4 text-3xl md:text-4xl font-bold">Ready to Prove Your Ability?</h2>
          <p className="mb-8 text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of professionals who've unlocked real opportunities through verified skills.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2 px-8">
              Start Your Assessment <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="px-8">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
