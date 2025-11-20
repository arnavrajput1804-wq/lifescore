'use client'

import { useState } from 'react'
import { Navbar } from '@/components/shared/navbar'
import { HeroSection } from './hero-section'
import { FeaturesSection } from './features-section'
import { TestimonialsSection } from './testimonials-section'
import { CTASection } from './cta-section'
import { Footer } from '@/components/shared/footer'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  )
}
