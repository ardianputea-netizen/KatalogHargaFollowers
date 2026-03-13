'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MessageCircle, Check } from 'lucide-react'

interface ServiceCardProps {
  name: string
  price: number
  platform: string
  onOrder: () => void
}

export function ServiceCard({ name, price, platform, onOrder }: ServiceCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-card to-card/50 border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
      {/* Gradient background effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-transparent to-secondary/0 group-hover:from-primary/10 group-hover:to-secondary/10 transition-all duration-300" />

      <div className="relative p-6 space-y-4">
        {/* Header */}
        <div className="space-y-1">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">{platform}</p>
          <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
            {name}
          </h4>
        </div>

        {/* Price */}
        <div className="space-y-1">
          <p className="text-xs text-foreground/50 uppercase tracking-wider">Harga</p>
          <p className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {formatPrice(price)}
          </p>
        </div>

        {/* Features */}
        <div className="space-y-2 py-2">
          <div className="flex items-center space-x-2 text-sm text-foreground/70">
            <Check className="w-4 h-4 text-primary flex-shrink-0" />
            <span>Non Drop</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-foreground/70">
            <Check className="w-4 h-4 text-primary flex-shrink-0" />
            <span>Proses Cepat</span>
          </div>
        </div>

        {/* CTA Button */}
        <Button
          onClick={onOrder}
          className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-foreground font-semibold py-2 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/20"
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          Order via WhatsApp
        </Button>
      </div>
    </Card>
  )
}
