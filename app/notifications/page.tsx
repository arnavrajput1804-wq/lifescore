import { ProtectedRoute } from '@/components/auth/protected-route'
import { NotificationsPage } from '@/components/notifications/notifications-page'

export default function Notifications() {
  return (
    <ProtectedRoute>
      <NotificationsPage />
    </ProtectedRoute>
  )
}
