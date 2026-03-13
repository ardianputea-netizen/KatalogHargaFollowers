'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ServiceCard } from './service-card'

interface Service {
  name: string
  price: number
  quantity: string
}

interface ServiceCategory {
  title: string
  services: Service[]
}

const serviceData: Record<string, ServiceCategory[]> = {
  instagram: [
    {
      title: 'Instagram Followers Indonesia (Non Drop)',
      services: [
        { name: '100 Followers', quantity: '100', price: 15000 },
        { name: '200 Followers', quantity: '200', price: 20000 },
        { name: '500 Followers', quantity: '500', price: 75000 },
        { name: '1000 Followers', quantity: '1000', price: 140000 },
        { name: '2000 Followers', quantity: '2000', price: 200000 },
        { name: '4000 Followers', quantity: '4000', price: 350000 },
        { name: '7000 Followers', quantity: '7000', price: 650000 },
        { name: '10000 Followers', quantity: '10000', price: 750000 },
        { name: '15000 Followers', quantity: '15000', price: 1200000 },
      ],
    },
    {
      title: 'Instagram Like (Non Drop)',
      services: [
        { name: '200 Like', quantity: '200', price: 25000 },
        { name: '500 Like', quantity: '500', price: 40000 },
        { name: '1000 Like', quantity: '1000', price: 70000 },
      ],
    },
    {
      title: 'Instagram View',
      services: [
        { name: '500 View', quantity: '500', price: 25000 },
        { name: '1000 View', quantity: '1000', price: 40000 },
      ],
    },
  ],
  youtube: [
    {
      title: 'YouTube Like',
      services: [
        { name: '1000 Like', quantity: '1000', price: 55000 },
        { name: '1000 Like (Garansi)', quantity: '1000', price: 210000 },
        { name: '1000 Like SUPERFAST', quantity: '1000', price: 398000 },
      ],
    },
    {
      title: 'YouTube Subscriber',
      services: [
        { name: '100 Subscriber', quantity: '100', price: 50000 },
        { name: '200 Subscriber', quantity: '200', price: 100000 },
        { name: '500 Subscriber', quantity: '500', price: 245000 },
        { name: '1000 Subscriber', quantity: '1000', price: 480000 },
      ],
    },
    {
      title: 'Premium Subscriber',
      services: [
        { name: '500 Subscriber', quantity: '500', price: 390000 },
        { name: '1000 Subscriber', quantity: '1000', price: 750000 },
      ],
    },
  ],
  tiktok: [
    {
      title: 'Followers TikTok Indonesia (Non Drop)',
      services: [
        { name: 'TikTok Followers', quantity: 'custom', price: 180000 },
      ],
    },
  ],
  facebook: [
    {
      title: 'Facebook Page Likes + Followers',
      services: [
        { name: '100 Followers', quantity: '100', price: 25000 },
        { name: '300 Followers', quantity: '300', price: 65000 },
        { name: '500 Followers', quantity: '500', price: 95000 },
        { name: '1000 Followers', quantity: '1000', price: 150000 },
      ],
    },
  ],
}

export function Services() {
  const [activeTab, setActiveTab] = useState('instagram')

  const handleOrderClick = (platform: string, serviceName: string, quantity: string) => {
    const message = `Order ${platform}\n${serviceName}\nUsername: `
    const whatsappUrl = `https://wa.me/6282124746940?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-background to-card/20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold">
            <span className="text-foreground">Katalog </span>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Layanan Kami
            </span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Pilih platform sosial media yang ingin Anda tingkatkan
          </p>
        </div>

        {/* Platform Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 gap-2 bg-card border border-border p-2 mb-8">
            <TabsTrigger value="instagram" className="text-xs sm:text-sm">
              Instagram
            </TabsTrigger>
            <TabsTrigger value="youtube" className="text-xs sm:text-sm">
              YouTube
            </TabsTrigger>
            <TabsTrigger value="tiktok" className="text-xs sm:text-sm">
              TikTok
            </TabsTrigger>
            <TabsTrigger value="facebook" className="text-xs sm:text-sm hidden sm:inline-flex">
              Facebook
            </TabsTrigger>
          </TabsList>

          {/* Content for each platform */}
          {Object.entries(serviceData).map(([platform, categories]) => (
            <TabsContent key={platform} value={platform} className="space-y-8">
              {categories.map((category, idx) => (
                <div key={idx} className="space-y-6">
                  <h3 className="text-2xl font-bold text-foreground">{category.title}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.services.map((service, serviceIdx) => (
                      <ServiceCard
                        key={serviceIdx}
                        name={service.name}
                        price={service.price}
                        platform={platform.charAt(0).toUpperCase() + platform.slice(1)}
                        onOrder={() => handleOrderClick(platform, service.name, service.quantity)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
