'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6282124746940', '_blank')
  }

  const handleScrollToServices = () => {
    const element = document.getElementById('services')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 text-center space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 bg-card border border-primary/30 rounded-full px-4 py-2">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span className="text-sm text-primary font-semibold">Platform Terpercaya Indonesia</span>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight">
          <span className="block text-foreground">Jasa Kebutuhan</span>
          <span className="block bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-pulse">
            Sosial Media Indonesia
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
          Tingkatkan followers, likes, dan views untuk{' '}
          <span className="text-primary font-semibold">Instagram • YouTube • TikTok • Facebook • Marketplace</span>
        </p>

        {/* Description */}
        <p className="text-base sm:text-lg text-foreground/60 max-w-2xl mx-auto">
          Layanan penambah followers, like, dan view untuk berbagai platform sosial media dengan proses cepat dan kualitas terbaik.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Button
            onClick={handleWhatsAppClick}
            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-foreground font-semibold px-8 py-6 text-lg"
          >
            Order via WhatsApp
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            onClick={handleScrollToServices}
            variant="outline"
            className="border-primary/50 text-foreground hover:bg-primary/10 font-semibold px-8 py-6 text-lg"
          >
            Lihat Layanan
          </Button>
        </div>

        {/* Trust badges */}
        <div className="flex flex-col sm:flex-row justify-center gap-6 pt-12 text-sm text-foreground/60">
          <div className="flex items-center space-x-2">
            <div className="w-1 h-1 bg-primary rounded-full" />
            <span>Proses Cepat</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-1 h-1 bg-primary rounded-full" />
            <span>Kualitas Terbaik</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-1 h-1 bg-primary rounded-full" />
            <span>Support Indonesia</span>
          </div>
        </div>
      </div>
    </section>
  )
}
