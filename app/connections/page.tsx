import { ProtectedRoute } from '@/components/auth/protected-route'
import { ConnectionsPage } from '@/components/connections/connections-page'

export default function Connections() {
  return (
    <ProtectedRoute>
      <ConnectionsPage />
    </ProtectedRoute>
  )
}
