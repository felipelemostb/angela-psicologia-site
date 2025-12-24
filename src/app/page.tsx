import { Hero } from '@/sections/hero'
import { WhyTherapy } from '@/sections/why-therapy'
import { ForWhom } from '@/sections/for-whom'
import { About } from '@/sections/about'
import { HowItWorks } from '@/sections/how-it-works'
import { PauseInterior } from '@/sections/pause-interior'
import { GuidesSection } from '@/sections/guides'
import { Scheduling } from '@/sections/scheduling'
import { Testimonials } from '@/sections/testimonials'
import { SiteFooter } from '@/sections/site-footer'
import { WhatsAppFloat } from '@/components/whatsapp-float'

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyTherapy />
      <PauseInterior />
      <GuidesSection />
      <ForWhom />
      <About />
      <HowItWorks />
      <Scheduling />
      <Testimonials />
      <SiteFooter />
      <WhatsAppFloat />
    </>
  )
}
