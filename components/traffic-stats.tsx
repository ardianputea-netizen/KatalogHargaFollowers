'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'

export function TrafficStats() {
  const [orderCount, setOrderCount] = useState(2847)
  const [displayCount, setDisplayCount] = useState(2847)

  // Simulate real-time orders coming in
  useEffect(() => {
    const interval = setInterval(() => {
      setOrderCount(prev => {
        const newCount = prev + Math.floor(Math.random() * 3) + 1
        return newCount
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  // Animate counter display
  useEffect(() => {
    if (displayCount < orderCount) {
      const diff = Math.ceil((orderCount - displayCount) / 8)
      const timer = setTimeout(() => {
        setDisplayCount(prev => Math.min(prev + diff, orderCount))
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [orderCount, displayCount])

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold">
            <span className="text-foreground">Kepercayaan </span>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Pelanggan Kami
            </span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Ribuan pelanggan telah mempercayai layanan kami untuk meningkatkan sosial media mereka
          </p>
        </div>

        {/* Main Stats Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Active Orders Card */}
          <Card className="col-span-1 md:col-span-2 bg-gradient-to-br from-card to-card/50 border-primary/30 p-8 flex flex-col justify-center">
            <div className="space-y-4">
              <h3 className="text-foreground/80 text-lg font-semibold">Transaksi Berhasil</h3>
              <div className="flex items-end gap-2">
                <div className="text-6xl sm:text-7xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {displayCount.toLocaleString('id-ID')}
                </div>
                <span className="text-foreground/60 text-xl mb-2">+</span>
              </div>
              <p className="text-foreground/60">Orang telah memesan layanan kami dengan hasil memuaskan</p>
              
              {/* Animation indicator */}
              <div className="flex items-center gap-2 mt-6">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full bg-primary animate-pulse"
                      style={{
                        animationDelay: `${i * 0.2}s`,
                      }}
                    />
                  ))}
                </div>
                <span className="text-sm text-foreground/60">Pesanan masuk secara real-time</span>
              </div>
            </div>
          </Card>

          {/* Trust Indicators */}
          <Card className="bg-gradient-to-br from-secondary/10 to-primary/10 border-secondary/30 p-8">
            <div className="space-y-6">
              <div>
                <div className="text-3xl font-bold text-secondary mb-2">99.8%</div>
                <p className="text-foreground/60 text-sm">Kepuasan Pelanggan</p>
              </div>
              <div className="border-t border-border pt-6">
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <p className="text-foreground/60 text-sm">Dukungan Pelanggan</p>
              </div>
              <div className="border-t border-border pt-6">
                <div className="text-3xl font-bold text-accent mb-2">Instan</div>
                <p className="text-foreground/60 text-sm">Proses Pesanan</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Traffic Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {[
            {
              title: 'Traffic Organik',
              description: 'Tingkatkan visibilitas konten dengan strategi traffic organik terpercaya',
              gradient: 'from-primary/20 to-transparent',
              icon: '📈',
            },
            {
              title: 'Pembayaran Aman',
              description: 'Semua transaksi dilindungi dengan enkripsi tingkat enterprise',
              gradient: 'from-secondary/20 to-transparent',
              icon: '🔒',
            },
          ].map((item, idx) => (
            <Card
              key={idx}
              className={`bg-gradient-to-br ${item.gradient} border-foreground/10 p-6 hover:border-primary/50 transition-colors`}
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{item.icon}</div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                  <p className="text-foreground/60 text-sm">{item.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
