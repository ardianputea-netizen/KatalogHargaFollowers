'use client'

import { Card } from '@/components/ui/card'
import { CheckCircle2 } from 'lucide-react'

const requirements = [
  {
    title: 'Hanya Butuh Username',
    description: 'Tidak perlu informasi rumit atau data pribadi',
  },
  {
    title: 'Profil Tidak Boleh Private',
    description: 'Pastikan akun Anda dalam mode publik',
  },
  {
    title: 'Proses Cepat',
    description: 'Layanan kami diproses dengan cepat dan efisien',
  },
  {
    title: 'Support Indonesia',
    description: 'Tim support siap membantu dalam bahasa Indonesia',
  },
]

export function Requirements() {
  return (
    <section id="requirements" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold">
            <span className="text-foreground">Syarat </span>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Order
            </span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Persyaratan sederhana untuk memulai layanan kami
          </p>
        </div>

        {/* Requirements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {requirements.map((req, idx) => (
            <Card
              key={idx}
              className="group relative overflow-hidden bg-gradient-to-br from-card to-card/50 border-secondary/20 hover:border-secondary/50 transition-all duration-300"
            >
              {/* Gradient background effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/0 via-transparent to-primary/0 group-hover:from-secondary/10 group-hover:to-primary/10 transition-all duration-300" />

              <div className="relative p-8 space-y-4">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <CheckCircle2 className="w-8 h-8 text-secondary group-hover:text-primary transition-colors duration-300" />
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {req.title}
                  </h3>
                  <p className="text-foreground/60 leading-relaxed">{req.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 p-6 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 border border-primary/20 rounded-lg">
          <p className="text-center text-foreground text-lg">
            <span className="font-semibold text-primary">Catatan:</span> Semua order diproses melalui WhatsApp. Hubungi kami kapan saja untuk informasi lebih lanjut.
          </p>
        </div>
      </div>
    </section>
  )
}
