'use client'

import { useState } from 'react'
import { AssessmentSelector } from '@/components/assessment/assessment-selector'
import { AssessmentTest } from '@/components/assessment/assessment-test'
import { AssessmentResults } from '@/components/assessment/assessment-results'

type AssessmentState = 'selector' | 'test' | 'results'

export function AssessmentPage() {
  const [state, setState] = useState<AssessmentState>('selector')
  const [selectedAssessment, setSelectedAssessment] = useState<string | null>(null)

  const handleSelectAssessment = (assessment: string) => {
    setSelectedAssessment(assessment)
    setState('test')
  }

  const handleCompleteTest = () => {
    setState('results')
  }

  const handleReturnToDashboard = () => {
    setState('selector')
    setSelectedAssessment(null)
  }

  return (
    <div className="min-h-screen bg-background">
      {state === 'selector' && (
        <AssessmentSelector onSelect={handleSelectAssessment} />
      )}
      {state === 'test' && selectedAssessment && (
        <AssessmentTest
          assessment={selectedAssessment}
          onComplete={handleCompleteTest}
        />
      )}
      {state === 'results' && selectedAssessment && (
        <AssessmentResults
          assessment={selectedAssessment}
          onReturn={handleReturnToDashboard}
        />
      )}
    </div>
  )
}
