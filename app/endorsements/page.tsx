import { ProtectedRoute } from '@/components/auth/protected-route'
import { EndorsementsPage } from '@/components/endorsements/endorsements-page'

export default function Endorsements() {
  return (
    <ProtectedRoute>
      <EndorsementsPage />
    </ProtectedRoute>
  )
}
