import { ProtectedRoute } from '@/components/auth/protected-route'
import { MessagesPage } from '@/components/messages/messages-page'

export default function Messages() {
  return (
    <ProtectedRoute>
      <MessagesPage />
    </ProtectedRoute>
  )
}
