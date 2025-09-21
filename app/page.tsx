'use client'

import { useState } from 'react'
import Hero from '@/components/Hero'
import Categories from '@/components/Categories'
import FeaturedProducts from '@/components/FeaturedProducts'
import RoomStyling from '@/components/RoomStyling'
import Deals from '@/components/Deals'
import AIWallStylingModal from '@/components/AIWallStylingModal'

export default function Home() {
  const [isAIWallModalOpen, setIsAIWallModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-craft-background">
      <Hero />
      
      {/* AI Wall Styling Button */}
      <section className="py-12 bg-gradient-to-r from-craft-primary to-indian-saffron">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Transform Your Walls with AI
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Upload a photo of your wall and let our AI design it with beautiful Indian art and crafts
          </p>
          <button
            onClick={() => setIsAIWallModalOpen(true)}
            className="bg-white text-craft-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            Try AI Wall Styling
          </button>
        </div>
      </section>

      <Categories />
      <FeaturedProducts />
      <RoomStyling />
      <Deals />

      {/* AI Wall Styling Modal */}
      <AIWallStylingModal 
        isOpen={isAIWallModalOpen}
        onClose={() => setIsAIWallModalOpen(false)}
      />
    </div>
  )
}
