import { ProtectedRoute } from '@/components/auth/protected-route'
import { RecruiterDashboard } from '@/components/recruiter/recruiter-dashboard'

export default function RecruiterDashboardPage() {
  return (
    <ProtectedRoute>
      <RecruiterDashboard />
    </ProtectedRoute>
  )
}
