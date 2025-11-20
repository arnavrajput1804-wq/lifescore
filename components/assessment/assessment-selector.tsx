import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight, Zap, BookOpen } from 'lucide-react'

interface AssessmentSelectorProps {
  onSelect: (assessment: string) => void
}

const assessments = [
  {
    id: 'react-advanced',
    title: 'React & Advanced JavaScript',
    description: 'Test your expertise in React, hooks, and modern JavaScript patterns',
    difficulty: 'Advanced',
    duration: '45 mins',
    questions: 30,
    icon: Zap,
  },
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    description: 'Comprehensive assessment covering frontend, backend, and databases',
    difficulty: 'Intermediate',
    duration: '60 mins',
    questions: 40,
    icon: BookOpen,
  },
  {
    id: 'system-design',
    title: 'System Design & Architecture',
    description: 'Design scalable systems and architectural patterns',
    difficulty: 'Advanced',
    duration: '90 mins',
    questions: 5,
    icon: Zap,
  },
]

export function AssessmentSelector({ onSelect }: AssessmentSelectorProps) {
  return (
    <div className="p-4 sm:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Choose an Assessment</h1>
          <p className="text-lg text-muted-foreground">
            Select a skill area to take an adaptive assessment. The difficulty adjusts based on your answers.
          </p>
        </div>

        <div className="space-y-4">
          {assessments.map((assessment) => {
            const Icon = assessment.icon
            return (
              <Card
                key={assessment.id}
                className="card-soft p-6 hover:border-primary/50 transition-colors cursor-pointer"
                onClick={() => onSelect(assessment.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{assessment.title}</h3>
                        <div className="flex gap-4 mt-1">
                          <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                            {assessment.difficulty}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {assessment.duration} • {assessment.questions} questions
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {assessment.description}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    className="ml-4 flex-shrink-0"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="mt-12 p-6 rounded-lg border border-border bg-muted/30">
          <div className="flex gap-3">
            <div className="flex-shrink-0 text-primary font-bold">🛡️</div>
            <div>
              <h4 className="font-semibold text-sm mb-1">Anti-Cheat Monitoring</h4>
              <p className="text-xs text-muted-foreground">
                We use advanced browser monitoring to ensure assessment integrity. Switching tabs, using dev tools, or taking screenshots will end your assessment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
