import { TributeProvider } from '@/components/memorial/tribute-provider'
import { SiteHeader } from '@/components/memorial/site-header'
import { Hero } from '@/components/memorial/hero'
import { Collection } from '@/components/memorial/collection'
import { ProcessSteps } from '@/components/memorial/process-steps'
import { Testimonials } from '@/components/memorial/testimonials'
import { SiteFooter } from '@/components/memorial/site-footer'

export default function Home() {
  return (
    <TributeProvider>
      <SiteHeader />
      <main>
        <Hero />
        <Collection />
        <ProcessSteps />
        <Testimonials />
      </main>
      <SiteFooter />
    </TributeProvider>
  )
}
