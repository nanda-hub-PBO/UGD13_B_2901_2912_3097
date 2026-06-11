'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Hero from './Hero'
import StatsBar from './StatsBar'
import About from './About'
import VisionMission from './VisionMission'
import Features from './Features'
import Contact from './Contact'

export default function CompanyView() {
  const contactSectionRef = useRef<HTMLElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    // If there is a hash fragment in the URL (like /#hubungi-kami), scroll to it
    if (typeof window !== 'undefined' && window.location.hash === '#hubungi-kami') {
      contactSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }, [pathname])

  return (
    <div className="company-profile">
      <Hero />
      <StatsBar />
      <About />
      <VisionMission />
      <Features />
      <Contact sectionRef={contactSectionRef} />
    </div>
  )
}
