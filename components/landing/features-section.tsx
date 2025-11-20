import { Card } from '@/components/ui/card'
import { Zap, CheckCircle, Lock } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'AI-based Ability Tests',
    description: 'Adaptive assessments that scale to your level, testing real capabilities with real-world scenarios.',
  },
  {
    icon: CheckCircle,
    title: 'Verified Proof-of-Skill',
    description: 'Get verified badges for skills you\'ve proven. Share with confidence knowing your credentials are authentic.',
  },
  {
    icon: Lock,
    title: 'Blockchain-backed Authenticity',
    description: 'Every credential is cryptographically secured. Tamper-proof verification with immutable records.',
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-32 px-4 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl md:text-5xl font-bold text-white text-balance animate-fade-in">
            What Makes LifeScore Different
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Built on real ability, not paper credentials. Experience the future of professional validation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="bg-white/5 backdrop-blur-xl border-white/10 p-8 flex flex-col hover:bg-white/10 hover:scale-105 transition-all duration-500 group relative overflow-hidden shadow-2xl hover:shadow-primary/20 cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="mb-6 inline-flex w-16 h-16 rounded-2xl bg-primary/20 backdrop-blur-sm items-center justify-center group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-300 border border-white/10">
                  <Icon className="h-8 w-8 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="mb-4 text-2xl font-bold text-white group-hover:text-primary transition-colors duration-300">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">{feature.description}</p>

                {/* Animated border */}
                <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-primary/50 transition-all duration-500"></div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
