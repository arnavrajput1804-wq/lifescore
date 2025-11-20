'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Zap, Shield } from 'lucide-react'

interface AssessmentTestProps {
  assessment: string
  onComplete: () => void
}

const mockQuestions = [
  {
    id: 1,
    question: 'What is the purpose of React.memo?',
    type: 'multiple-choice',
    options: [
      'To memoize component rendering and prevent unnecessary re-renders',
      'To manage component state',
      'To handle component lifecycle',
      'To optimize bundle size',
    ],
  },
  {
    id: 2,
    question: 'Explain what the useEffect hook does and how cleanup works.',
    type: 'short-answer',
  },
  {
    id: 3,
    question: 'What are the differences between let, const, and var in JavaScript?',
    type: 'multiple-choice',
    options: [
      'There is no difference',
      'They have different scoping rules and immutability properties',
      'const is faster than let',
      'var is the recommended approach in modern JavaScript',
    ],
  },
]

export function AssessmentTest({ assessment, onComplete }: AssessmentTestProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [timeLeft, setTimeLeft] = useState(45 * 60) // 45 minutes in seconds
  const [answers, setAnswers] = useState<Record<number, string>>({})

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((time) => {
        if (time <= 1) {
          clearInterval(interval)
          onComplete()
          return 0
        }
        return time - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [onComplete])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const question = mockQuestions[currentQuestion]
  const progress = ((currentQuestion + 1) / mockQuestions.length) * 100

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [question.id]: value })
  }

  const handleNext = () => {
    if (currentQuestion < mockQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      onComplete()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  return (
    <div className="min-h-screen bg-background p-4 sm:p-8">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold">Assessment in Progress</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Question {currentQuestion + 1} of {mockQuestions.length}
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-primary">
              {formatTime(timeLeft)}
            </div>
            <p className="text-xs text-muted-foreground">Time remaining</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex gap-2">
          <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium text-primary">Adaptive Mode Enabled</span>
          </div>
        </div>

        <Card className="card-soft p-8 md:p-12">
          {/* Question */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-2">{question.question}</h3>
          </div>

          {/* Answers */}
          <div className="space-y-3 mb-12">
            {question.type === 'multiple-choice' ? (
              (question.options || []).map((option, index) => (
                <label
                  key={index}
                  className="flex items-center p-4 rounded-lg border-2 border-border cursor-pointer hover:border-primary/50 transition-colors"
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option}
                    checked={answers[question.id] === option}
                    onChange={() => handleAnswer(option)}
                    className="mr-3"
                  />
                  <span className="text-sm">{option}</span>
                </label>
              ))
            ) : (
              <textarea
                className="w-full p-4 rounded-lg border border-border focus:border-primary focus:outline-none"
                rows={6}
                placeholder="Type your answer here..."
                value={answers[question.id] || ''}
                onChange={(e) => handleAnswer(e.target.value)}
              />
            )}
          </div>

          {/* Anti-cheat Notice */}
          <div className="mb-8 p-4 bg-muted/50 rounded-lg border border-border">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Assessment Integrity Notice
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  This assessment uses advanced monitoring to ensure fair evaluation. Any attempts to cheat will result in disqualification.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>
            <Button
              className="flex-1"
              onClick={handleNext}
            >
              {currentQuestion === mockQuestions.length - 1 ? 'Submit' : 'Next'}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
