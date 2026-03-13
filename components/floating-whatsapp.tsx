'use client'

import { MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Show button after a slight delay
    const timer = setTimeout(() => setIsVisible(true), 500)
    return () => clearTimeout(timer)
  }, [])

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6282124746940', '_blank')
  }

  if (!isVisible) return null

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-8 right-8 z-40 group"
      aria-label="Order via WhatsApp"
    >
      {/* Pulse ring effect */}
      <div className="absolute inset-0 animate-pulse">
        <div className="w-full h-full rounded-full bg-primary/30 group-hover:bg-primary/50 transition-colors duration-300" />
      </div>

      {/* Main button */}
      <div className="relative w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 transform hover:scale-110 active:scale-95">
        <MessageCircle className="w-6 h-6 md:w-7 md:h-7 text-foreground" />
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-foreground text-background px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shadow-lg">
          Order via WhatsApp
          <div className="absolute top-full right-2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-foreground" />
        </div>
      </div>
    </button>
  )
}
