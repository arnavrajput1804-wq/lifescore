import { ProtectedRoute } from '@/components/auth/protected-route'
import { DiscoveryPage } from '@/components/discover/discovery-page'

export default function Discover() {
  return (
    <ProtectedRoute>
      <DiscoveryPage />
    </ProtectedRoute>
  )
}
