'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PortfolioForm } from './portfolio-form'
import { PortfolioList } from './portfolio-list'
import { Plus } from 'lucide-react'

export function PortfolioPage() {
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="min-h-screen bg-background p-4 sm:p-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Portfolio & Skill Verification</h1>
            <p className="text-muted-foreground mt-2">
              Upload proofs of your work to get verified skill badges
            </p>
          </div>
          <Button
            size="lg"
            className="gap-2"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus className="h-4 w-4" />
            Add Proof
          </Button>
        </div>

        {/* Form Section */}
        {showForm && (
          <div className="mb-8">
            <PortfolioForm onSubmit={() => setShowForm(false)} />
          </div>
        )}

        {/* Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all">All Items (8)</TabsTrigger>
            <TabsTrigger value="verified">Verified (5)</TabsTrigger>
            <TabsTrigger value="pending">Pending (2)</TabsTrigger>
            <TabsTrigger value="rejected">Rejected (1)</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <PortfolioList />
          </TabsContent>

          <TabsContent value="verified" className="mt-6">
            <PortfolioList filter="verified" />
          </TabsContent>

          <TabsContent value="pending" className="mt-6">
            <PortfolioList filter="pending" />
          </TabsContent>

          <TabsContent value="rejected" className="mt-6">
            <PortfolioList filter="rejected" />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
