import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { TrafficStats } from '@/components/traffic-stats'
import { Requirements } from '@/components/requirements'
import { Footer } from '@/components/footer'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Services />
      <TrafficStats />
      <Requirements />
      <Footer />
      <FloatingWhatsApp />
    </main>
  )
}
