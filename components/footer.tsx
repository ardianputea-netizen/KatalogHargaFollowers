'use client'

import Link from 'next/link'
import { MessageCircle, Mail, Phone } from 'lucide-react'

export function Footer() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6282124746940', '_blank')
  }

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-foreground">JS</span>
              </div>
              <span className="text-lg font-bold text-foreground">Jasa Sosmed Indonesia</span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed">
              Layanan sosial media terpercaya dengan proses cepat dan kualitas terbaik untuk semua platform.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Navigasi</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-foreground/60 hover:text-primary transition-colors text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-foreground/60 hover:text-primary transition-colors text-sm">
                  Services
                </a>
              </li>
              <li>
                <a href="#requirements" className="text-foreground/60 hover:text-primary transition-colors text-sm">
                  Syarat Order
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Kontak</h4>
            <div className="space-y-3">
              <button
                onClick={handleWhatsAppClick}
                className="flex items-center space-x-2 text-foreground/60 hover:text-primary transition-colors text-sm group"
              >
                <MessageCircle className="w-4 h-4 group-hover:text-secondary transition-colors" />
                <span>WhatsApp 082124746940</span>
              </button>
              <a href="mailto:info@jasasosmed.com" className="flex items-center space-x-2 text-foreground/60 hover:text-primary transition-colors text-sm group">
                <Mail className="w-4 h-4 group-hover:text-secondary transition-colors" />
                <span>info@jasasosmed.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-border my-8" />

        {/* Bottom Footer */}
        <div className="space-y-4">
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <p className="text-center text-sm text-foreground/70">
              Website ini hanya menampilkan katalog harga. Semua order diproses melalui WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-foreground/50">
            <p>&copy; 2024 Jasa Kebutuhan Sosmed Indonesia. All rights reserved.</p>
            <div className="flex items-center space-x-4">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
