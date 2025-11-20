'use client'

import { useState } from 'react'
import { VerificationSearch } from '@/components/verify/verification-search'
import { ProfileViewer } from '@/components/verify/profile-viewer'

export function VerificationPage() {
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)

  if (selectedUserId) {
    return (
      <>
        <ProfileViewer userId={selectedUserId} onBack={() => setSelectedUserId(null)} />
      </>
    )
  }

  return <VerificationSearch onSelectUser={setSelectedUserId} />
}
